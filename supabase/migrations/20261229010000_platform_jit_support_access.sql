-- G1-04 local candidate: platform control is not tenant data authority.
begin;

create or replace function private.is_platform_operator(actor uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.user_tenants m join public.tenants t on t.id = m.tenant_id
    where m.user_id = actor and m.status = 'active' and t.status = 'active'
      and m.role in ('super_admin','sub_admin')
  );
$$;
create or replace function private.is_support_requester(actor uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.user_tenants m join public.tenants t on t.id = m.tenant_id
    where m.user_id = actor and m.status = 'active' and t.status = 'active' and m.role = 'super_admin'
  );
$$;
create or replace function private.is_support_approver(actor uuid, target_tenant text)
returns boolean language sql stable security definer set search_path = '' as $$
  select not private.is_platform_operator(actor) and exists (
    select 1 from public.user_tenants m join public.tenants t on t.id = m.tenant_id
    where m.user_id = actor and m.tenant_id = target_tenant and m.status = 'active'
      and t.status = 'active' and m.role in ('leader','company_admin')
  );
$$;

create table private.support_access_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null,
  session_id uuid not null,
  tenant_id text not null references public.tenants(id),
  resource_kind text not null check (resource_kind in ('document','task','employee_profile')),
  resource_id uuid not null,
  fields text[] not null check (cardinality(fields) between 1 and 16 and array_position(fields, null) is null),
  reason text not null check (char_length(reason) between 10 and 500),
  ttl_seconds integer not null check (ttl_seconds between 60 and 1800),
  status text not null default 'pending' check (status in ('pending','approved','rejected','revoked')),
  created_at timestamptz not null default clock_timestamp(),
  approved_by uuid,
  approved_at timestamptz,
  expires_at timestamptz,
  check (approved_by is null or approved_by <> requester_id),
  check (status <> 'approved' or (
    approved_by is not null and approved_at is not null and expires_at > approved_at
    and expires_at <= approved_at + interval '30 minutes'
  ))
);
create index support_requester_created_idx on private.support_access_requests(requester_id, created_at desc);
create index support_tenant_created_idx on private.support_access_requests(tenant_id, created_at desc);
create table private.support_access_events (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references private.support_access_requests(id),
  actor_id uuid not null,
  event_type text not null check (event_type in ('requested','approved','rejected','revoked','read','denied')),
  trace_id uuid not null,
  created_at timestamptz not null default clock_timestamp()
);
create index support_events_request_idx on private.support_access_events(request_id, created_at);
alter table private.support_access_requests enable row level security;
alter table private.support_access_requests force row level security;
alter table private.support_access_events enable row level security;
alter table private.support_access_events force row level security;
revoke all on private.support_access_requests, private.support_access_events from public, anon, authenticated, service_role;

create or replace function private.support_request_view(r private.support_access_requests)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'id', r.id, 'requester_id', r.requester_id, 'tenant_id', r.tenant_id,
    'resource_kind', r.resource_kind, 'resource_id', r.resource_id, 'fields', r.fields,
    'reason', r.reason, 'ttl_seconds', r.ttl_seconds, 'created_at', r.created_at,
    'approved_by', r.approved_by, 'expires_at', r.expires_at,
    'status', case when (r.status = 'approved' and r.expires_at <= now()) or
      (r.status = 'pending' and r.created_at <= now() - interval '1 hour') then 'expired' else r.status end
  );
$$;
create or replace function private.support_denied(actor uuid, trace uuid, request uuid default null, code text default 'SUPPORT_ACCESS_DENIED')
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  insert into private.support_access_events(request_id,actor_id,event_type,trace_id)
    values (request,actor,'denied',trace);
  return jsonb_build_object('ok',false,'code',code);
end;
$$;

-- Only the verified server boundary may pass actor/session. Browser roles
-- cannot execute this RPC or access either private table. Read and audit occur
-- in one transaction while the grant row is locked, serialized with revoke.
create or replace function public.support_access(
  p_action text, p_actor uuid, p_session uuid, p_payload jsonb, p_trace uuid
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  r private.support_access_requests%rowtype;
  target text;
  kind text;
  resource uuid;
  requested_fields text[];
  allowed_fields text[];
  seconds integer;
  result jsonb;
  raw_data jsonb;
  grant_start timestamptz;
begin
  if p_actor is null or p_session is null or p_trace is null or jsonb_typeof(p_payload) is distinct from 'object' then
    raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023';
  end if;
  if not exists(select 1 from auth.sessions where id=p_session and user_id=p_actor) then return private.support_denied(p_actor,p_trace); end if;
  if p_action = 'request' then
    if not private.is_support_requester(p_actor) then return private.support_denied(p_actor,p_trace); end if;
    if exists (select 1 from jsonb_object_keys(p_payload) k where k not in ('tenant_id','resource_kind','resource_id','fields','reason','ttl_seconds')) then
      raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023';
    end if;
    target := p_payload->>'tenant_id'; kind := p_payload->>'resource_kind'; resource := (p_payload->>'resource_id')::uuid;
    seconds := coalesce((p_payload->>'ttl_seconds')::integer,900);
    if kind = 'document' then allowed_fields := array['title','content'];
    elsif kind = 'task' then allowed_fields := array['title','description','status','priority','due_date','assignee','department'];
    elsif kind = 'employee_profile' then allowed_fields := array['first_name','last_name','position','department','hire_date','work_type','work_schedule','salary','salary_currency','passport_number','jshshir','birth_date','address','phone','email'];
    else raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023'; end if;
    if jsonb_typeof(p_payload->'fields') is distinct from 'array' then raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023'; end if;
    if exists (select 1 from jsonb_array_elements(p_payload->'fields') f where jsonb_typeof(f) <> 'string') then raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023'; end if;
    select array_agg(f) into requested_fields from jsonb_array_elements_text(p_payload->'fields') f;
    if jsonb_typeof(p_payload->'reason') is distinct from 'string' or resource is null or requested_fields is null or cardinality(requested_fields) not between 1 and 16
      or not requested_fields <@ allowed_fields or seconds not between 60 and 1800
      or length(trim(coalesce(p_payload->>'reason',''))) not between 10 and 500 then
      raise exception 'SUPPORT_INVALID_REQUEST' using errcode = '22023';
    end if;
    if not exists(select 1 from public.tenants where id=target and status='active') then return private.support_denied(p_actor,p_trace); end if;
    if not (case kind
      when 'document' then exists(select 1 from public.documents where tenant_id=target and id=resource)
      when 'task' then exists(select 1 from public.tasks where tenant_id=target and id=resource)
      else exists(select 1 from public.employee_profiles where tenant_id=target and user_id=resource) end)
      then return private.support_denied(p_actor,p_trace); end if;
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_actor::text,0));
    if (select count(*) from private.support_access_requests where requester_id=p_actor and created_at > clock_timestamp()-interval '1 minute') >= 5 then
      return private.support_denied(p_actor,p_trace,null,'SUPPORT_RATE_LIMITED');
    end if;
    insert into private.support_access_requests(requester_id,session_id,tenant_id,resource_kind,resource_id,fields,reason,ttl_seconds)
      values(p_actor,p_session,target,kind,resource,requested_fields,trim(p_payload->>'reason'),seconds) returning * into r;
    insert into private.support_access_events(request_id,actor_id,event_type,trace_id) values(r.id,p_actor,'requested',p_trace);
    return jsonb_build_object('ok',true,'data',private.support_request_view(r));
  elsif p_action = 'list' then
    if exists(select 1 from jsonb_object_keys(p_payload) k where k <> 'tenant_id') then raise exception 'SUPPORT_INVALID_REQUEST' using errcode='22023'; end if;
    target := p_payload->>'tenant_id';
    if target is null then
      if not private.is_support_requester(p_actor) then return private.support_denied(p_actor,p_trace); end if;
      select coalesce(jsonb_agg(private.support_request_view(x) order by x.created_at desc),'[]'::jsonb) into result
        from (select * from private.support_access_requests where requester_id=p_actor order by created_at desc limit 100) x;
    else
      if not private.is_support_approver(p_actor,target) then return private.support_denied(p_actor,p_trace); end if;
      select coalesce(jsonb_agg(private.support_request_view(x) order by x.created_at desc),'[]'::jsonb) into result
        from (select * from private.support_access_requests where tenant_id=target order by created_at desc limit 100) x;
    end if;
    return jsonb_build_object('ok',true,'data',result);
  end if;

  if p_action not in ('decide','revoke','read') or exists(
    select 1 from jsonb_object_keys(p_payload) k where k not in ('id','decision')
  ) then raise exception 'SUPPORT_INVALID_REQUEST' using errcode='22023'; end if;
  select * into r from private.support_access_requests where id=(p_payload->>'id')::uuid for update;
  if not found then return private.support_denied(p_actor,p_trace); end if;
  if p_action = 'decide' then
    if p_actor = r.requester_id or not private.is_support_approver(p_actor,r.tenant_id) then return private.support_denied(p_actor,p_trace,r.id); end if;
    if r.status <> 'pending' or r.created_at <= clock_timestamp()-interval '1 hour' then return private.support_denied(p_actor,p_trace,r.id,'SUPPORT_STATE_CONFLICT'); end if;
    if p_payload->>'decision' not in ('approve','reject') or p_payload->>'decision' is null then raise exception 'SUPPORT_INVALID_REQUEST' using errcode='22023'; end if;
    if p_payload->>'decision' = 'approve' then
      grant_start := clock_timestamp();
      update private.support_access_requests set status='approved', approved_by=p_actor, approved_at=grant_start, expires_at=grant_start+make_interval(secs=>r.ttl_seconds) where id=r.id returning * into r;
    else update private.support_access_requests set status='rejected' where id=r.id returning * into r; end if;
    insert into private.support_access_events(request_id,actor_id,event_type,trace_id) values(r.id,p_actor,r.status,p_trace);
  elsif p_action = 'revoke' then
    if not private.is_support_approver(p_actor,r.tenant_id) and not (p_actor=r.requester_id and private.is_support_requester(p_actor)) then return private.support_denied(p_actor,p_trace,r.id); end if;
    if r.status not in ('pending','approved') then return private.support_denied(p_actor,p_trace,r.id,'SUPPORT_STATE_CONFLICT'); end if;
    update private.support_access_requests set status='revoked' where id=r.id returning * into r;
    insert into private.support_access_events(request_id,actor_id,event_type,trace_id) values(r.id,p_actor,'revoked',p_trace);
  else
    if p_actor<>r.requester_id or p_session<>r.session_id or not private.is_support_requester(p_actor)
      or r.status<>'approved' or r.expires_at<=clock_timestamp()
      or not private.is_support_approver(r.approved_by,r.tenant_id) then return private.support_denied(p_actor,p_trace,r.id); end if;
    if r.resource_kind='document' then select to_jsonb(d) into raw_data from public.documents d where tenant_id=r.tenant_id and id=r.resource_id;
    elsif r.resource_kind='task' then select to_jsonb(t) into raw_data from public.tasks t where tenant_id=r.tenant_id and id=r.resource_id;
    else select to_jsonb(e) into raw_data from public.employee_profiles e where tenant_id=r.tenant_id and user_id=r.resource_id; end if;
    if raw_data is null then return private.support_denied(p_actor,p_trace,r.id); end if;
    select coalesce(jsonb_object_agg(key,value),'{}'::jsonb) into result from jsonb_each(raw_data) where key=any(r.fields);
    insert into private.support_access_events(request_id,actor_id,event_type,trace_id) values(r.id,p_actor,'read',p_trace);
    return jsonb_build_object('ok',true,'data',jsonb_build_object('request_id',r.id,'resource_kind',r.resource_kind,'resource_id',r.resource_id,'fields',r.fields,'expires_at',r.expires_at,'data',result));
  end if;
  return jsonb_build_object('ok',true,'data',private.support_request_view(r));
end;
$$;

revoke all on function private.is_platform_operator(uuid), private.is_support_requester(uuid), private.is_support_approver(uuid,text), private.support_request_view(private.support_access_requests), private.support_denied(uuid,uuid,uuid,text) from public, anon, authenticated, service_role;
revoke all on function public.support_access(text,uuid,uuid,jsonb,uuid) from public, anon, authenticated;
grant execute on function public.support_access(text,uuid,uuid,jsonb,uuid) to service_role;

-- Browser data access is exclusively Auth + scoped Realtime. Closing direct
-- public-table/view grants also removes legacy platform-admin RLS bypasses.
do $$ declare item record; begin
  for item in select c.relname from pg_catalog.pg_class c join pg_catalog.pg_namespace n on n.oid=c.relnamespace
    where n.nspname='public' and c.relkind in ('r','p','v','m') and c.relname not in ('tasks','inbox_items','notifications')
  loop execute format('revoke all privileges on table public.%I from public, anon, authenticated',item.relname); end loop;
end $$;
create or replace function private.is_tenant_data_actor(target_tenant text)
returns boolean language sql stable security definer set search_path='' as $$
  select not private.is_platform_operator((select auth.uid())) and exists(
    select 1 from public.user_tenants m join public.tenants t on t.id=m.tenant_id
    where m.user_id=(select auth.uid()) and m.tenant_id=target_tenant and m.status='active' and t.status='active'
      and m.role in ('leader','company_admin','hr','accounting','accountant','manager','department_head','employee')
  );
$$;
revoke all on function private.is_tenant_data_actor(text) from public, anon, authenticated;
grant execute on function private.is_tenant_data_actor(text) to authenticated;
create policy "tasks_no_platform_data" on public.tasks as restrictive for select to authenticated using(private.is_tenant_data_actor(tenant_id));
create policy "inbox_no_platform_data" on public.inbox_items as restrictive for select to authenticated using(private.is_tenant_data_actor(tenant_id));
create policy "notifications_no_platform_data" on public.notifications as restrictive for select to authenticated using(private.is_tenant_data_actor(tenant_id));

commit;

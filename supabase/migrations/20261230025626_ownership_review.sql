begin;
-- Deliberate per-resource review; no inferred or bulk owner backfill.
create table private.ownership_review_events (
 id uuid primary key default gen_random_uuid(),
 tenant_id text not null,
 resource_kind text not null check(resource_kind in ('document','task','inbox')),
 resource_id uuid,
 actor_id uuid not null,
 owner_id uuid,
 event_type text not null check(event_type in ('listed','assigned')),
 trace_id uuid not null,
 created_at timestamptz not null default clock_timestamp()
);
alter table private.ownership_review_events enable row level security;
alter table private.ownership_review_events force row level security;
revoke all on private.ownership_review_events from public,anon,authenticated,service_role;
create trigger ownership_events_append_only before update or delete on private.ownership_review_events
 for each row execute function private.audit_append_only();

-- SECDEF is needed only to append private audit and check auth.sessions.
-- Actor/session come exclusively from the verified Edge boundary; no browser EXECUTE.
create function public.review_resource_ownership(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_payload jsonb,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 kind text; tab text; result jsonb; members jsonb; recipient uuid; item uuid; cursor_id uuid;
 current_owner uuid; locked_id uuid;
begin
 if p_actor is null or p_trace is null or jsonb_typeof(p_payload) is distinct from 'object' then
  raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023';
 end if;
 if not public.native_session_active(p_actor,p_session) or not private.is_support_approver(p_actor,p_tenant) then
  return jsonb_build_object('ok',false,'code','OWNERSHIP_DENIED');
 end if;
 -- Serialize against changes to the native authorizing membership and tenant.
 perform 1 from public.tenants where id=p_tenant and status='active' for share;
 if not found then return jsonb_build_object('ok',false,'code','OWNERSHIP_DENIED'); end if;
 perform 1 from public.user_tenants where tenant_id=p_tenant and user_id=p_actor and status='active' and role in ('leader','company_admin') for share;
 if not found then return jsonb_build_object('ok',false,'code','OWNERSHIP_DENIED'); end if;
 kind := p_payload->>'kind';
 tab := case kind when 'document' then 'documents' when 'task' then 'tasks' when 'inbox' then 'inbox_items' end;
 if tab is null then raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023'; end if;
 if p_action='list' then
  if exists(select 1 from jsonb_object_keys(p_payload) k where k not in ('kind','after')) then raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023'; end if;
  cursor_id := (p_payload->>'after')::uuid;
  execute format('select coalesce(jsonb_agg(to_jsonb(x) order by id),''[]''::jsonb) from (select id,created_at,department,left(%I,200) as label from public.%I where tenant_id=$1 and owner_id is null and deleted_at is null and ($2 is null or id>$2) order by id limit 51) x',case when kind='inbox' then 'subject' else 'title' end,tab)
   into result using p_tenant,cursor_id;
  select coalesce(jsonb_agg(jsonb_build_object('user_id',m.user_id,'department',m.department,'role',m.role) order by m.user_id),'[]'::jsonb)
   into members from public.user_tenants m where m.tenant_id=p_tenant and m.status='active'
   and m.role in ('leader','company_admin','hr','accounting','accountant','manager','department_head','employee')
   and not private.is_platform_operator(m.user_id);
  insert into private.ownership_review_events(tenant_id,resource_kind,actor_id,event_type,trace_id) values(p_tenant,kind,p_actor,'listed',p_trace);
  return jsonb_build_object('ok',true,'data',jsonb_build_object('items',result,'members',members));
 elsif p_action='assign' then
  if exists(select 1 from jsonb_object_keys(p_payload) k where k not in ('kind','id','owner_id','confirmed')) or p_payload->'confirmed' is distinct from 'true'::jsonb then
   raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023';
  end if;
  item := (p_payload->>'id')::uuid; recipient := (p_payload->>'owner_id')::uuid;
  if item is null or recipient is null then raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023'; end if;
  perform 1 from public.user_tenants where tenant_id=p_tenant and user_id=recipient and status='active'
   and role in ('leader','company_admin','hr','accounting','accountant','manager','department_head','employee') for share;
  if not found or private.is_platform_operator(recipient) then return jsonb_build_object('ok',false,'code','OWNERSHIP_DENIED'); end if;
  execute format('select id,owner_id from public.%I where tenant_id=$1 and id=$2 and deleted_at is null for update',tab)
   into locked_id,current_owner using p_tenant,item;
  if locked_id is null then return jsonb_build_object('ok',false,'code','OWNERSHIP_DENIED'); end if;
  if current_owner is not null then return jsonb_build_object('ok',false,'code','OWNERSHIP_CONFLICT'); end if;
  if kind in ('document','task') then
   execute format('update public.%I set owner_id=$1,row_version=row_version+1 where tenant_id=$2 and id=$3',tab) using recipient,p_tenant,item;
  else
   update public.inbox_items set owner_id=recipient where tenant_id=p_tenant and id=item;
  end if;
  -- Same transaction: an audit failure rolls ownership back. No content/reason/PII.
  insert into private.ownership_review_events(tenant_id,resource_kind,resource_id,actor_id,owner_id,event_type,trace_id)
   values(p_tenant,kind,item,p_actor,recipient,'assigned',p_trace);
  return jsonb_build_object('ok',true,'data',jsonb_build_object('id',item,'owner_id',recipient));
 end if;
 raise exception 'OWNERSHIP_INVALID_REQUEST' using errcode='22023';
end $$;
revoke all on function public.review_resource_ownership(text,uuid,uuid,text,jsonb,uuid) from public,anon,authenticated;
grant execute on function public.review_resource_ownership(text,uuid,uuid,text,jsonb,uuid) to service_role;
commit;

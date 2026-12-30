begin;

-- Private finance register, deliberately not a Data API/Realtime publication.
create table private.finance_accounts (
 id uuid primary key default gen_random_uuid(),
 tenant_id text not null references public.tenants(id),
 code text not null check(code ~ '^[A-Z0-9_-]{1,32}$'),
 name text not null check(length(name) between 1 and 100),
 kind text not null check(kind in ('cash','bank')),
 currency text not null check(currency in ('UZS','USD','EUR','JPY','RUB')),
 source_account_ref text not null check(source_account_ref ~ '^[A-Z0-9_-]{1,64}$'),
 bank_last4 text not null default '' check(bank_last4 ~ '^([0-9]{4})?$'),
 status text not null default 'draft' check(status in ('draft','active','frozen','archived','cancelled')),
 created_by uuid not null,
 version integer not null default 1 check(version>0),
 created_at timestamptz not null default clock_timestamp(),
 unique(tenant_id,id),unique(tenant_id,code),
 unique(tenant_id,kind,source_account_ref,currency)
);
create table private.finance_openings (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,
 account_id uuid not null,
 amount numeric(14,2) not null check(amount>=0 and amount<=999999999999.99),
 cutover_date date not null,
 source_type text not null check(source_type in ('bank_statement','cash_count')),
 source_ref text not null check(length(source_ref) between 1 and 100),
 note text not null default '' check(length(note)<=500),
 status text not null default 'draft' check(status in ('draft','submitted','posted','rejected','withdrawn','cancelled')),
 created_by uuid not null,
 rejection_reason text,
 created_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),
 unique(tenant_id,id)
);
create unique index finance_opening_live on private.finance_openings(account_id) where status in ('draft','submitted','posted');
create table private.finance_initial_balances (
 account_id uuid primary key,tenant_id text not null,opening_id uuid not null unique,
 amount numeric(14,2) not null check(amount>=0 and amount<=999999999999.99),
 currency text not null check(currency='UZS'),cutover_date date not null,
 source_type text not null,source_ref text not null,note text not null,
 prepared_by uuid not null,approved_by uuid not null check(approved_by<>prepared_by),
 policy_version text not null default 'finance-accounts-v1',
 posted_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),
 foreign key(tenant_id,opening_id) references private.finance_openings(tenant_id,id)
);
create table private.finance_cutovers (
 tenant_id text primary key references public.tenants(id),cutover_date date not null
);
create table private.finance_events (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,
 account_id uuid,actor_id uuid not null,session_id uuid not null,
 action text not null,version integer,trace_id uuid not null,
 created_at timestamptz not null default clock_timestamp()
);
-- Immutable business versions hold monetary evidence, separate from metadata audit.
create table private.finance_versions (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,account_id uuid not null,
 version integer not null,actor_id uuid not null,snapshot jsonb not null,
 created_at timestamptz not null default clock_timestamp(),unique(account_id,version)
);
create table private.finance_receipts (
 tenant_id text not null,actor_id uuid not null,key uuid not null,
 action text not null,account_id uuid,payload jsonb not null,
 result_id uuid not null,version integer not null,
 created_at timestamptz not null default clock_timestamp(),primary key(tenant_id,actor_id,key)
);
do $$ declare t text; begin
 foreach t in array array['finance_accounts','finance_openings','finance_initial_balances','finance_cutovers','finance_events','finance_versions','finance_receipts'] loop
  execute format('alter table private.%I enable row level security',t);
  execute format('alter table private.%I force row level security',t);
  execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 end loop;
 foreach t in array array['finance_events','finance_versions','finance_initial_balances','finance_cutovers','finance_receipts'] loop
  execute format('create trigger finance_immutable before update or delete on private.%I for each row execute function private.audit_append_only()',t);
 end loop;
end $$;

-- Share/exclusive transaction guard closes membership INSERT/platform-promotion
-- phantoms. BEFORE STATEMENT avoids acquiring tuple locks ahead of this guard.
-- Normal finance commands share it; IAM/tenant writes hold it exclusively.
create function private.finance_authorization_guard() returns trigger
 language plpgsql set search_path='' as $$ begin
 perform pg_catalog.pg_advisory_xact_lock(7361200501); return null;
end $$;
create trigger finance_membership_guard before insert or update or delete on public.user_tenants
 for each statement execute function private.finance_authorization_guard();
create trigger finance_tenant_guard before insert or update or delete on public.tenants
 for each statement execute function private.finance_authorization_guard();
revoke all on function private.finance_authorization_guard() from public,anon,authenticated,service_role;

create function private.finance_error(code text) returns void language plpgsql set search_path='' as $$
begin raise exception using message=code,errcode='P0001'; end $$;
revoke all on function private.finance_error(text) from public,anon,authenticated,service_role;

create function private.finance_account_view(a private.finance_accounts) returns jsonb
 language sql stable set search_path='' as $$
 select jsonb_build_object('id',a.id,'tenantId',a.tenant_id,'code',a.code,'name',a.name,
 'kind',a.kind,'currency',a.currency,'sourceAccountRef',a.source_account_ref,'bankLast4',a.bank_last4,
 'status',a.status,'createdBy',a.created_by,'version',a.version,
 'opening',(select jsonb_build_object('id',o.id,'amount',o.amount::text,'cutoverDate',o.cutover_date::text,
   'sourceType',o.source_type,'sourceRef',o.source_ref,'note',o.note,'status',o.status,
   'createdBy',o.created_by,'rejectionReason',o.rejection_reason)
   from private.finance_openings o where o.account_id=a.id order by o.created_at desc,o.id desc limit 1),
 'initialBalance',(select jsonb_build_object('amount',b.amount::text,'currency',b.currency,
   'cutoverDate',b.cutover_date::text,'approvedBy',b.approved_by,'postedAt',b.posted_at,
   'policyVersion',b.policy_version) from private.finance_initial_balances b where b.account_id=a.id))
$$;
revoke all on function private.finance_account_view(private.finance_accounts) from public,anon,authenticated,service_role;

-- Trusted Edge verifies JWT via Auth first. Expiry is from that verified token,
-- never an HTTP payload. DB independently checks session/AAL/TOTP/liveness.
create function public.finance_accounts_command(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,
 p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 a private.finance_accounts%rowtype;o private.finance_openings%rowtype;
 receipt private.finance_receipts%rowtype;
 actor_role text; result jsonb; allowed text[]; ver integer;
 amt text; day date; current_day date; locked_day date;
 session_aal text; session_factor uuid; last_mfa timestamptz;
begin
 if p_actor is null or p_session is null or p_trace is null or p_tenant is null or
  length(p_tenant)>128 or p_exp is null or p_exp<=extract(epoch from clock_timestamp()) then
  perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if jsonb_typeof(p_payload) is distinct from 'object' or octet_length(p_payload::text)>8192 then
  perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
 perform pg_catalog.pg_advisory_xact_lock_shared(7361200501);
 -- Per-tenant serialization also protects initial cutover, idempotency and
 -- account uniqueness. Different tenant finance work can run concurrently.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('finance:'||p_tenant,0));
 select s.aal::text,s.factor_id into session_aal,session_factor from auth.sessions s
  where s.id=p_session and s.user_id=p_actor and (s.not_after is null or s.not_after>clock_timestamp()) for share;
 if not found then perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if private.is_platform_operator(p_actor) then perform private.finance_error('FINANCE_DENIED'); end if;
 select m.role into actor_role from public.user_tenants m join public.tenants t on t.id=m.tenant_id
  where m.tenant_id=p_tenant and m.user_id=p_actor and m.status='active' and t.status='active';
 if actor_role is null or actor_role not in ('leader','company_admin','accounting','accountant') then
  perform private.finance_error('FINANCE_DENIED'); end if;
 if p_action in ('approve','archive') then
  if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED'); end if;
  select c.updated_at into last_mfa from auth.mfa_amr_claims c where c.session_id=p_session and c.authentication_method='totp' for share;
  perform 1 from auth.mfa_factors f where f.id=session_factor and f.user_id=p_actor
   and f.factor_type='totp' and f.status='verified' for share;
  if not found or session_aal is distinct from 'aal2' or last_mfa is null or
   last_mfa<clock_timestamp()-interval '300 seconds' or last_mfa>clock_timestamp()+interval '30 seconds' then
   perform private.finance_error('MFA_STEP_UP_REQUIRED'); end if;
 end if;
 allowed:=case p_action
  when 'list' then array['after'] when 'detail' then array[]::text[] when 'receipt' then array[]::text[]
  when 'create' then array['code','name','kind','currency','sourceAccountRef','bankLast4']
  when 'edit' then array['expectedVersion','name','code','sourceAccountRef','bankLast4']
  when 'opening' then array['expectedVersion','amount','cutoverDate','sourceType','sourceRef','note']
  when 'approve' then array['expectedVersion','sourceVerified']
  when 'reject' then array['expectedVersion','reason']
  when 'freeze' then array['expectedVersion','reason']
  when 'submit' then array['expectedVersion'] when 'withdraw' then array['expectedVersion']
  when 'cancel' then array['expectedVersion'] when 'archive' then array['expectedVersion']
  else null end;
 if allowed is null or exists(select 1 from jsonb_object_keys(p_payload) k where not k=any(allowed)) then
  perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
 if p_action='receipt' then
  select * into receipt from private.finance_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
  if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
  result:=jsonb_build_object('id',receipt.result_id,'version',receipt.version);
 elsif p_action='list' then
  select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',
   case when count(*)=50 then max(x.id::text) else null end) into result
   from (select ac.id,private.finance_account_view(ac) item from private.finance_accounts ac
    where ac.tenant_id=p_tenant and (nullif(p_payload->>'after','') is null or ac.id>(p_payload->>'after')::uuid)
    order by ac.id limit 50) x;
 elsif p_action='detail' then
  select * into a from private.finance_accounts where tenant_id=p_tenant and id=p_id;
  if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
  select jsonb_build_object('account',private.finance_account_view(a),'history',coalesce(jsonb_agg(x.item order by x.created_at),'[]'::jsonb)) into result
   from (select jsonb_build_object('action',action,'actorId',actor_id,'version',version,'at',created_at) item,created_at
    from private.finance_events where tenant_id=p_tenant and account_id=p_id order by created_at desc limit 100) x;
 else
  if p_key is null then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
  select * into receipt from private.finance_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
  if found then
   if receipt.action<>p_action or receipt.account_id is distinct from p_id or receipt.payload<>p_payload then
    perform private.finance_error('FINANCE_CONFLICT'); end if;
   -- Current identity/role/MFA already rechecked; do not disclose old payload.
   result:=jsonb_build_object('id',receipt.result_id,'version',receipt.version);
  else
   if exists(select 1 from jsonb_each(p_payload) f where f.key not in ('expectedVersion','sourceVerified') and jsonb_typeof(f.value)<>'string') then
    perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
   if p_action='create' then
    if coalesce(p_payload->>'code','')!~'^[A-Z0-9_-]{1,32}$' or
      coalesce(p_payload->>'sourceAccountRef','')!~'^[A-Z0-9_-]{1,64}$' or
      length(btrim(coalesce(p_payload->>'name',''))) not between 1 and 100 or
      coalesce(p_payload->>'kind','') not in ('cash','bank') or
      coalesce(p_payload->>'currency','') not in ('UZS','USD','EUR','JPY','RUB') or
      coalesce(p_payload->>'bankLast4','')!~'^([0-9]{4})?$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    insert into private.finance_accounts(tenant_id,code,name,kind,currency,source_account_ref,bank_last4,created_by)
     values(p_tenant,p_payload->>'code',btrim(p_payload->>'name'),p_payload->>'kind',p_payload->>'currency',p_payload->>'sourceAccountRef',coalesce(p_payload->>'bankLast4',''),p_actor) returning * into a;
   else
    select * into a from private.finance_accounts where tenant_id=p_tenant and id=p_id for update;
    if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
    if jsonb_typeof(p_payload->'expectedVersion') is distinct from 'number' or
      p_payload->>'expectedVersion'!~'^[1-9][0-9]{0,8}$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    ver:=(p_payload->>'expectedVersion')::integer;
    if a.version<>ver then perform private.finance_error('FINANCE_CONFLICT'); end if;
    select * into o from private.finance_openings where account_id=a.id and status in ('draft','submitted','posted') for update;
    if p_action in ('edit','opening','submit','withdraw','cancel') and a.created_by<>p_actor then
      perform private.finance_error('FINANCE_DENIED'); end if;
    if p_action in ('edit','opening','submit','withdraw','cancel') and a.status<>'draft' then
      perform private.finance_error('FINANCE_CONFLICT'); end if;
    if p_action='edit' then
     if o.status='submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     if coalesce(p_payload->>'code','')!~'^[A-Z0-9_-]{1,32}$' or coalesce(p_payload->>'sourceAccountRef','')!~'^[A-Z0-9_-]{1,64}$'
      or length(btrim(coalesce(p_payload->>'name',''))) not between 1 and 100 or coalesce(p_payload->>'bankLast4','')!~'^([0-9]{4})?$' then
      perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     update private.finance_accounts set code=p_payload->>'code',name=btrim(p_payload->>'name'),source_account_ref=p_payload->>'sourceAccountRef',bank_last4=coalesce(p_payload->>'bankLast4','') where id=a.id;
    elsif p_action='opening' then
     if a.currency<>'UZS' then perform private.finance_error('FINANCE_FX_DEFERRED'); end if;
     if o.status in ('submitted','posted') then perform private.finance_error('FINANCE_CONFLICT'); end if;
     amt:=p_payload->>'amount';
     if jsonb_typeof(p_payload->'amount') is distinct from 'string' or amt!~'^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$' then
      perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     if coalesce(p_payload->>'cutoverDate','')!~'^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     day:=(p_payload->>'cutoverDate')::date;
     current_day:=(clock_timestamp() at time zone 'Asia/Tashkent')::date;
     if day>current_day or coalesce(p_payload->>'sourceType','')<>(case a.kind when 'bank' then 'bank_statement' else 'cash_count' end)
      or length(btrim(coalesce(p_payload->>'sourceRef',''))) not between 1 and 100 or length(coalesce(p_payload->>'note',''))>500 then
      perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     select cutover_date into locked_day from private.finance_cutovers where tenant_id=p_tenant;
     if locked_day is not null and locked_day<>day then perform private.finance_error('FINANCE_CUTOVER_CONFLICT'); end if;
     if o.id is null then
      insert into private.finance_openings(tenant_id,account_id,amount,cutover_date,source_type,source_ref,note,created_by)
       values(p_tenant,a.id,amt::numeric,day,p_payload->>'sourceType',btrim(p_payload->>'sourceRef'),coalesce(p_payload->>'note',''),p_actor);
     else
      update private.finance_openings set amount=amt::numeric,cutover_date=day,source_type=p_payload->>'sourceType',source_ref=btrim(p_payload->>'sourceRef'),note=coalesce(p_payload->>'note','') where id=o.id;
     end if;
    elsif p_action='submit' then
     if o.id is null or o.status<>'draft' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_openings set status='submitted' where id=o.id;
    elsif p_action='withdraw' then
     if o.status is distinct from 'submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_openings set status='withdrawn' where id=o.id;
    elsif p_action in ('approve','reject') then
     if actor_role not in ('leader','company_admin') or a.created_by=p_actor or o.created_by=p_actor then
      perform private.finance_error('FINANCE_DENIED'); end if;
     if a.status<>'draft' or o.status is distinct from 'submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     if p_action='reject' then
      if length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
      update private.finance_openings set status='rejected',rejection_reason=btrim(p_payload->>'reason') where id=o.id;
     else
      if a.currency<>'UZS' then perform private.finance_error('FINANCE_FX_DEFERRED'); end if;
      if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED'); end if;
      insert into private.finance_cutovers(tenant_id,cutover_date) values(p_tenant,o.cutover_date) on conflict do nothing;
      if (select cutover_date from private.finance_cutovers where tenant_id=p_tenant)<>o.cutover_date then perform private.finance_error('FINANCE_CUTOVER_CONFLICT'); end if;
      insert into private.finance_initial_balances(account_id,tenant_id,opening_id,amount,currency,cutover_date,source_type,source_ref,note,prepared_by,approved_by)
       values(a.id,p_tenant,o.id,o.amount,a.currency,o.cutover_date,o.source_type,o.source_ref,o.note,o.created_by,p_actor);
      update private.finance_openings set status='posted' where id=o.id;
      update private.finance_accounts set status='active' where id=a.id;
     end if;
    elsif p_action='cancel' then
     if o.status='submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_openings set status='cancelled' where id=o.id and status='draft';
     update private.finance_accounts set status='cancelled' where id=a.id;
    elsif p_action in ('archive','freeze') then
     if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED'); end if;
     if a.status not in ('active','frozen') or (p_action='freeze' and a.status<>'active') then perform private.finance_error('FINANCE_CONFLICT'); end if;
     if p_action='freeze' and length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     -- Reason is private business evidence, never copied into audit metadata.
     update private.finance_accounts set status=case p_action when 'archive' then 'archived' else 'frozen' end where id=a.id;
    else perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    update private.finance_accounts set version=version+1 where id=a.id returning * into a;
   end if;
   insert into private.finance_versions(tenant_id,account_id,version,actor_id,snapshot)
    values(p_tenant,a.id,a.version,p_actor,jsonb_build_object('account',private.finance_account_view(a),'reason',case when p_action='freeze' then p_payload->>'reason' else null end));
   insert into private.finance_receipts(tenant_id,actor_id,key,action,account_id,payload,result_id,version)
    values(p_tenant,p_actor,p_key,p_action,p_id,p_payload,a.id,a.version);
   result:=jsonb_build_object('id',a.id,'version',a.version);
  end if;
 end if;
 -- All successful reads/replays/writes are audited atomically; no raw values.
 if p_exp<=extract(epoch from clock_timestamp()) then perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 insert into private.finance_events(tenant_id,account_id,actor_id,session_id,action,version,trace_id)
  values(p_tenant,coalesce(a.id,receipt.result_id,p_id),p_actor,p_session,p_action,a.version,p_trace);
 if p_exp<=extract(epoch from clock_timestamp()) or not public.native_session_active(p_actor,p_session) then
  perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if p_action in ('approve','archive') and last_mfa<clock_timestamp()-interval '300 seconds' then
  perform private.finance_error('MFA_STEP_UP_REQUIRED'); end if;
 return jsonb_build_object('data',result,'tenantId',p_tenant,'contractVersion','finance-accounts-v1');
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation then
 perform private.finance_error('FINANCE_INVALID_INPUT');
end $$;
revoke all on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
commit;

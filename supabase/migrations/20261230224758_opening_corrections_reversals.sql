begin;
-- Additive proposals and immutable effects; never rewrite the original opening.
create table private.finance_corrections (
 id uuid primary key default gen_random_uuid(), tenant_id text not null, account_id uuid not null,
 kind text not null check(kind in ('correction','reversal')),
 previous_effect_id uuid,
 amount numeric(14,2), source_ref text not null check(length(source_ref) between 1 and 100),
 reason text not null check(length(reason) between 1 and 500),
 created_by uuid not null, status text not null default 'submitted' check(status in ('submitted','posted','rejected','withdrawn')),
 rejection_reason text, created_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),
 unique(tenant_id,account_id,id),
 check((kind='correction' and amount is not null and amount>=0 and amount<=999999999999.99) or (kind='reversal' and amount is null))
);
create unique index finance_correction_pending on private.finance_corrections(account_id) where status='submitted';
create table private.finance_balance_effects (
 id uuid primary key default gen_random_uuid(), tenant_id text not null, account_id uuid not null,
 proposal_id uuid not null unique, previous_effect_id uuid,
 kind text not null check(kind in ('correction','reversal')),
 reversed_amount numeric(14,2), amount numeric(14,2),
 prepared_by uuid not null, approved_by uuid not null check(approved_by<>prepared_by),
 account_version integer not null, posted_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,account_id,proposal_id) references private.finance_corrections(tenant_id,account_id,id),
 unique(tenant_id,account_id,id), unique(account_id,account_version),
 check(reversed_amount is null or reversed_amount>=0),
 check((kind='correction' and amount is not null and amount>=0 and amount<=999999999999.99) or (kind='reversal' and amount is null)),
 foreign key(tenant_id,account_id,previous_effect_id) references private.finance_balance_effects(tenant_id,account_id,id)
);
alter table private.finance_corrections add foreign key(tenant_id,account_id,previous_effect_id) references private.finance_balance_effects(tenant_id,account_id,id);
do $$ declare t text; begin
 foreach t in array array['finance_corrections','finance_balance_effects'] loop
  execute format('alter table private.%I enable row level security',t);
  execute format('alter table private.%I force row level security',t);
  execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 end loop;
end $$;
create trigger finance_immutable before update or delete on private.finance_balance_effects for each row execute function private.audit_append_only();
create or replace function private.finance_account_view(a private.finance_accounts) returns jsonb
 language sql stable set search_path='' as $$
 select jsonb_build_object('id',a.id,'tenantId',a.tenant_id,'code',a.code,'name',a.name,
 'kind',a.kind,'currency',a.currency,'sourceAccountRef',a.source_account_ref,'bankLast4',a.bank_last4,
 'status',a.status,'createdBy',a.created_by,'version',a.version,
 'opening',(select jsonb_build_object('id',o.id,'amount',o.amount::text,'cutoverDate',o.cutover_date::text,
   'sourceType',o.source_type,'sourceRef',o.source_ref,'note',o.note,'status',o.status,
   'createdBy',o.created_by,'rejectionReason',o.rejection_reason)
   from private.finance_openings o where o.account_id=a.id order by o.created_at desc,o.id desc limit 1),
 'correction',(select jsonb_build_object('id',c.id,'kind',c.kind,'amount',c.amount::text,
  'sourceRef',c.source_ref,'reason',c.reason,'createdBy',c.created_by,'status',c.status,
  'rejectionReason',c.rejection_reason) from private.finance_corrections c where c.account_id=a.id order by c.created_at desc,c.id desc limit 1),
 'effectiveBalance',(select jsonb_build_object('amount',case when e.id is null then b.amount::text else e.amount::text end,
  'status',case when e.kind='reversal' then 'reversed' else 'posted' end,
  'effectId',e.id,'currency',b.currency,'cutoverDate',b.cutover_date::text)
  from private.finance_initial_balances b left join lateral
   (select * from private.finance_balance_effects x where x.account_id=a.id order by x.account_version desc limit 1) e on true where b.account_id=a.id),
 'initialBalance',(select jsonb_build_object('amount',b.amount::text,'currency',b.currency,
   'cutoverDate',b.cutover_date::text,'approvedBy',b.approved_by,'postedAt',b.posted_at,
   'policyVersion',b.policy_version) from private.finance_initial_balances b where b.account_id=a.id))
$$;
revoke all on function private.finance_account_view(private.finance_accounts) from public,anon,authenticated,service_role;

create or replace function public.finance_accounts_command(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,
 p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 a private.finance_accounts%rowtype;o private.finance_openings%rowtype;
 c private.finance_corrections%rowtype; e private.finance_balance_effects%rowtype;
 b private.finance_initial_balances%rowtype;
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
 if p_action in ('approve','archive','correction-approve') then
  if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED'); end if;
  select amr.updated_at into last_mfa from auth.mfa_amr_claims amr where amr.session_id=p_session and amr.authentication_method='totp' for share;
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
  when 'correction' then array['expectedVersion','kind','amount','sourceRef','reason']
  when 'correction-approve' then array['expectedVersion','sourceVerified']
  when 'correction-reject' then array['expectedVersion','reason']
  when 'correction-withdraw' then array['expectedVersion']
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
  select jsonb_build_object('account',private.finance_account_view(a),'effects',coalesce((select jsonb_agg(z.item order by z.version) from
    (select jsonb_build_object('id',ef.id,'kind',ef.kind,'amount',ef.amount::text,'reversedAmount',ef.reversed_amount::text,
     'approvedBy',ef.approved_by,'preparedBy',ef.prepared_by,'postedAt',ef.posted_at,'version',ef.account_version) item,
     ef.account_version version from private.finance_balance_effects ef where ef.account_id=a.id order by ef.account_version desc limit 100) z),'[]'::jsonb),
   'history',coalesce(jsonb_agg(x.item order by x.created_at),'[]'::jsonb)) into result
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
    elsif p_action in ('correction','correction-approve','correction-reject','correction-withdraw') then
     if a.status<>'frozen' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     select * into b from private.finance_initial_balances where account_id=a.id;
     if b.account_id is null or a.currency<>'UZS' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     select * into e from private.finance_balance_effects where account_id=a.id order by account_version desc limit 1;
     select * into c from private.finance_corrections where account_id=a.id and status='submitted' for update;
     if p_action='correction' then
      if c.id is not null then perform private.finance_error('FINANCE_CONFLICT'); end if;
      if coalesce(p_payload->>'kind','') not in ('correction','reversal') or
       length(btrim(coalesce(p_payload->>'sourceRef',''))) not between 1 and 100 or
       length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
      if p_payload->>'kind'='correction' then
       amt:=p_payload->>'amount';
       if jsonb_typeof(p_payload->'amount') is distinct from 'string' or amt!~'^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
      else
       if p_payload ? 'amount' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
       if e.kind='reversal' then perform private.finance_error('FINANCE_CONFLICT'); end if;
       amt:=null;
      end if;
      insert into private.finance_corrections(tenant_id,account_id,kind,previous_effect_id,amount,source_ref,reason,created_by)
       values(p_tenant,a.id,p_payload->>'kind',e.id,amt::numeric,btrim(p_payload->>'sourceRef'),btrim(p_payload->>'reason'),p_actor);
     else
      if c.id is null or c.previous_effect_id is distinct from e.id then perform private.finance_error('FINANCE_CONFLICT'); end if;
      if p_action='correction-withdraw' then
       if c.created_by<>p_actor then perform private.finance_error('FINANCE_DENIED'); end if;
       update private.finance_corrections set status='withdrawn' where id=c.id;
      else
       if actor_role not in ('leader','company_admin') or c.created_by=p_actor or a.created_by=p_actor then perform private.finance_error('FINANCE_DENIED'); end if;
       if p_action='correction-reject' then
        if length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
        update private.finance_corrections set status='rejected',rejection_reason=btrim(p_payload->>'reason') where id=c.id;
       else
        if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED'); end if;
        insert into private.finance_balance_effects(tenant_id,account_id,proposal_id,previous_effect_id,kind,reversed_amount,amount,prepared_by,approved_by,account_version)
         values(p_tenant,a.id,c.id,e.id,c.kind,case when e.id is null then b.amount else e.amount end,c.amount,c.created_by,p_actor,a.version+1);
        update private.finance_corrections set status='posted' where id=c.id;
        update private.finance_accounts set status=case when c.kind='correction' then 'active' else 'frozen' end where id=a.id;
       end if;
      end if;
     end if;
    elsif p_action='cancel' then
     if o.status='submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_openings set status='cancelled' where id=o.id and status='draft';
     update private.finance_accounts set status='cancelled' where id=a.id;
    elsif p_action in ('archive','freeze') then
     if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED'); end if;
     if a.status not in ('active','frozen') or (p_action='freeze' and a.status<>'active') then perform private.finance_error('FINANCE_CONFLICT'); end if;
     if p_action='freeze' and length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
     if p_action='archive' and exists(select 1 from private.finance_corrections where account_id=a.id and status='submitted') then perform private.finance_error('FINANCE_CONFLICT'); end if;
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
 if p_action in ('approve','archive','correction-approve') and last_mfa<clock_timestamp()-interval '300 seconds' then
  perform private.finance_error('MFA_STEP_UP_REQUIRED'); end if;
 return jsonb_build_object('data',result,'tenantId',p_tenant,'contractVersion','finance-accounts-v1');
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation then
 perform private.finance_error('FINANCE_INVALID_INPUT');
end $$;
revoke all on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
commit;

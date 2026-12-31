begin;
create table private.finance_transactions (
 id uuid primary key default gen_random_uuid(), tenant_id text not null references public.tenants(id),
 kind text not null check(kind in ('income','expense','transfer','reversal')),
 account_id uuid not null, to_account_id uuid, original_id uuid,
 amount numeric(14,2) not null check(amount>0 and amount<=999999999999.99),
 currency text not null default 'UZS' check(currency='UZS'), accounting_date date not null,
 source_ref text not null check(length(source_ref) between 1 and 100),
 category text not null check(length(category) between 1 and 100),
 counterparty text not null check(length(counterparty) between 1 and 100),
 department text not null default '' check(length(department)<=100),
 cost_center text not null default '' check(length(cost_center)<=100),
 note text not null default '' check(length(note)<=500),
 created_by uuid not null, submitted_by uuid, approved_by uuid,
 status text not null default 'draft' check(status in ('draft','submitted','rejected','withdrawn','posted')),
 rejection_reason text, version integer not null default 1,
 created_at timestamptz not null default clock_timestamp(), posted_at timestamptz,
 policy_version text not null default 'TX-D01-08-v1',
 unique(tenant_id,id),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),
 foreign key(tenant_id,to_account_id) references private.finance_accounts(tenant_id,id),
 foreign key(tenant_id,original_id) references private.finance_transactions(tenant_id,id),
 check(to_account_id is null or to_account_id<>account_id),
 check((kind='reversal')=(original_id is not null)),
 check(kind in ('transfer','reversal') or to_account_id is null),
 check(kind<>'transfer' or to_account_id is not null),
 check(status<>'posted' or (approved_by is not null and posted_at is not null and approved_by<>created_by and approved_by<>submitted_by))
);
create unique index finance_transaction_reversal_once on private.finance_transactions(original_id) where kind='reversal' and status in ('submitted','posted');
create unique index finance_transaction_source_once on private.finance_transactions(tenant_id,source_ref) where status='posted';
create index finance_transaction_tenant_page on private.finance_transactions(tenant_id,id);
create table private.finance_transaction_effects (
 id uuid primary key default gen_random_uuid(), tenant_id text not null, transaction_id uuid not null,
 account_id uuid not null, delta numeric(14,2) not null check(delta<>0),
 accounting_date date not null, posted_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,transaction_id) references private.finance_transactions(tenant_id,id),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),
 unique(transaction_id,account_id)
);
create index finance_transaction_effect_account on private.finance_transaction_effects(tenant_id,account_id);
create table private.finance_transaction_receipts (
 tenant_id text not null, actor_id uuid not null, key uuid not null, action text not null,
 target_id uuid, payload jsonb not null, result_id uuid not null, version integer not null,
 primary key(tenant_id,actor_id,key)
);
create table private.finance_transaction_events (
 id uuid primary key default gen_random_uuid(), tenant_id text not null, transaction_id uuid,
 actor_id uuid not null, session_id uuid not null, action text not null, version integer,
 trace_id uuid not null, at timestamptz not null default clock_timestamp()
);
create index finance_transaction_history on private.finance_transaction_events(tenant_id,transaction_id,at);
create table private.finance_transaction_versions (
 transaction_id uuid not null, version integer not null, snapshot jsonb not null,
 primary key(transaction_id,version)
);
-- Private guard only. No user-facing close/reopen action is authorized in FA-06.
create table private.finance_locked_periods (
 tenant_id text not null references public.tenants(id), month date not null check(extract(day from month)=1),
 primary key(tenant_id,month)
);
do $$ declare t text; begin
 foreach t in array array['finance_transactions','finance_transaction_effects','finance_transaction_receipts','finance_transaction_events','finance_transaction_versions','finance_locked_periods'] loop
  execute format('alter table private.%I enable row level security',t);
  execute format('alter table private.%I force row level security',t);
  execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 end loop;
 foreach t in array array['finance_transaction_effects','finance_transaction_receipts','finance_transaction_events','finance_transaction_versions'] loop
  execute format('create trigger finance_immutable before update or delete on private.%I for each row execute function private.audit_append_only()',t);
 end loop;
end $$;
create function private.finance_posted_transaction_immutable() returns trigger language plpgsql set search_path='' as $$
begin
 if old.status='posted' or tg_op='DELETE' then raise exception 'Finance transaction is immutable'; end if;
 return new;
end $$;
create trigger finance_posted_immutable before update or delete on private.finance_transactions for each row execute function private.finance_posted_transaction_immutable();

create function private.finance_register_balance(p_account uuid) returns jsonb language sql stable set search_path='' as $$
 with opening as (
 select b.cutover_date,case when e.id is null then b.amount else e.amount end amount
 from private.finance_initial_balances b left join lateral
 (select id,amount from private.finance_balance_effects where account_id=b.account_id order by account_version desc limit 1) e on true
 where b.account_id=p_account), sums as (
 select coalesce(sum(delta) filter(where delta>0),0) incoming,
 coalesce(-sum(delta) filter(where delta<0),0) outgoing from private.finance_transaction_effects where account_id=p_account)
 select jsonb_build_object('opening',o.amount::text,'incoming',s.incoming::text,'outgoing',s.outgoing::text,
 'balance',case when o.amount is not null then (o.amount+s.incoming-s.outgoing)::text else null end,
 'currency','UZS','asOf',clock_timestamp(),'cutoverDate',o.cutover_date::text)
 from (select 1) seed left join opening o on true cross join sums s
$$;
create function private.finance_transaction_view(t private.finance_transactions) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('id',t.id,'tenantId',t.tenant_id,'kind',t.kind,'accountId',t.account_id,
 'toAccountId',t.to_account_id,'originalId',t.original_id,'amount',t.amount::text,'currency',t.currency,
 'accountingDate',t.accounting_date::text,'sourceRef',t.source_ref,'category',t.category,'counterparty',t.counterparty,
 'department',t.department,'costCenter',t.cost_center,'note',t.note,'createdBy',t.created_by,'submittedBy',t.submitted_by,
 'approvedBy',t.approved_by,'status',t.status,'version',t.version,'rejectionReason',t.rejection_reason,
 'postedAt',t.posted_at,'policyVersion',t.policy_version,
 'reversed',exists(select 1 from private.finance_transactions r where r.original_id=t.id and r.status='posted'))
$$;
create function public.finance_transactions_command(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,
 p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 t private.finance_transactions%rowtype; orig private.finance_transactions%rowtype;
 receipt private.finance_transaction_receipts%rowtype; a private.finance_accounts%rowtype;
 actor_role text; session_aal text; session_factor uuid; last_mfa timestamptz;
 result jsonb; allowed text[]; today date; day date; amt text; bal numeric; delta numeric;
 aid uuid; target uuid; ver integer; record_effect record;
begin
 if p_actor is null or p_session is null or p_tenant is null or length(p_tenant)>128 or p_trace is null or p_exp is null or p_exp<=extract(epoch from clock_timestamp()) then
  perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if jsonb_typeof(p_payload) is distinct from 'object' or octet_length(p_payload::text)>8192 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
 perform pg_catalog.pg_advisory_xact_lock_shared(7361200501);
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('finance:'||p_tenant,0));
 select s.aal::text,s.factor_id into session_aal,session_factor from auth.sessions s where s.id=p_session and s.user_id=p_actor and (s.not_after is null or s.not_after>clock_timestamp()) for share;
 if not found or not public.native_session_active(p_actor,p_session) then perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if private.is_platform_operator(p_actor) then perform private.finance_error('FINANCE_DENIED'); end if;
 select m.role into actor_role from public.user_tenants m join public.tenants x on x.id=m.tenant_id
 where m.tenant_id=p_tenant and m.user_id=p_actor and m.status='active' and x.status='active';
 if actor_role is null or actor_role not in ('leader','company_admin','accounting','accountant') then perform private.finance_error('FINANCE_DENIED'); end if;
 if p_action='approve' then
  if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED'); end if;
  select updated_at into last_mfa from auth.mfa_amr_claims where session_id=p_session and authentication_method='totp' for share;
  perform 1 from auth.mfa_factors where id=session_factor and user_id=p_actor and factor_type='totp' and status='verified' for share;
  if not found or session_aal is distinct from 'aal2' or last_mfa is null or last_mfa<clock_timestamp()-interval '300 seconds' or last_mfa>clock_timestamp()+interval '30 seconds' then perform private.finance_error('MFA_STEP_UP_REQUIRED'); end if;
 end if;
 allowed:=case p_action
 when 'list' then array['after','kind','status','accountId','date'] when 'detail' then array[]::text[]
 when 'receipt' then array[]::text[]
 when 'create' then array['kind','accountId','toAccountId','amount','accountingDate','sourceRef','category','counterparty','department','costCenter','note']
 when 'edit' then array['expectedVersion','kind','accountId','toAccountId','amount','accountingDate','sourceRef','category','counterparty','department','costCenter','note']
 when 'reverse' then array['expectedVersion','sourceRef','reason']
 when 'submit' then array['expectedVersion'] when 'withdraw' then array['expectedVersion']
 when 'reject' then array['expectedVersion','reason'] when 'approve' then array['expectedVersion','sourceVerified'] else null end;
 if allowed is null or exists(select 1 from jsonb_object_keys(p_payload) k where not k=any(allowed)) then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
 if exists(select 1 from jsonb_each(p_payload) f where f.key not in ('expectedVersion','sourceVerified') and jsonb_typeof(f.value)<>'string') then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
 today:=(clock_timestamp() at time zone 'Asia/Tashkent')::date;
 if p_action='list' then
  if (p_payload ? 'kind' and p_payload->>'kind' not in ('income','expense','transfer','reversal')) or
   (p_payload ? 'status' and p_payload->>'status' not in ('draft','submitted','rejected','withdrawn','posted')) then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
  select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end) into result
  from (select tx.id,private.finance_transaction_view(tx) item from private.finance_transactions tx where tx.tenant_id=p_tenant
  and (not p_payload ? 'after' or tx.id>(p_payload->>'after')::uuid)
  and (not p_payload ? 'kind' or tx.kind=p_payload->>'kind')
  and (not p_payload ? 'status' or tx.status=p_payload->>'status')
  and (not p_payload ? 'date' or tx.accounting_date=(p_payload->>'date')::date)
  and (not p_payload ? 'accountId' or (p_payload->>'accountId')::uuid in (tx.account_id,tx.to_account_id)) order by tx.id limit 50) x;
 elsif p_action='detail' then
  select * into t from private.finance_transactions where tenant_id=p_tenant and id=p_id;
  if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
  select jsonb_build_object('transaction',private.finance_transaction_view(t),'history',coalesce((select jsonb_agg(z.item order by z.at,z.id) from
   (select id,at,jsonb_build_object('action',action,'actorId',actor_id,'at',at,'version',version) item from private.finance_transaction_events where tenant_id=p_tenant and transaction_id=t.id order by at desc,id desc limit 100) z),'[]'::jsonb),
   'actorNames',coalesce((select jsonb_object_agg(m.user_id::text,left(btrim(m.full_name),200)) from public.user_tenants m where m.tenant_id=p_tenant and nullif(btrim(m.full_name),'') is not null and
    (m.user_id in (t.created_by,t.submitted_by,t.approved_by) or m.user_id in (select actor_id from (select actor_id from private.finance_transaction_events where tenant_id=p_tenant and transaction_id=t.id order by at desc,id desc limit 100) recent))),'{}'::jsonb)) into result;
 elsif p_action='receipt' then
  select * into receipt from private.finance_transaction_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
  if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
  result:=jsonb_build_object('id',receipt.result_id,'version',receipt.version);
 else
  if p_key is null then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
  select * into receipt from private.finance_transaction_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
  if found then
   if receipt.action<>p_action or receipt.target_id is distinct from p_id or receipt.payload<>p_payload then perform private.finance_error('FINANCE_CONFLICT'); end if;
   result:=jsonb_build_object('id',receipt.result_id,'version',receipt.version);
  else
   if p_action<>'create' then
    select * into t from private.finance_transactions where tenant_id=p_tenant and id=p_id for update;
    if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
    if jsonb_typeof(p_payload->'expectedVersion') is distinct from 'number' or p_payload->>'expectedVersion'!~'^[1-9][0-9]{0,8}$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    if t.version<>(p_payload->>'expectedVersion')::integer then perform private.finance_error('FINANCE_CONFLICT'); end if;
   end if;
   if p_action in ('create','edit') then
    if p_action='edit' and (t.created_by<>p_actor or t.status not in ('draft','rejected','withdrawn') or t.kind='reversal') then perform private.finance_error('FINANCE_DENIED'); end if;
    amt:=p_payload->>'amount';
    if jsonb_typeof(p_payload->'amount') is distinct from 'string' or amt!~'^[1-9][0-9]{0,11}(\.[0-9]{1,2})?$' and amt!~'^0\.[0-9]{1,2}$' or amt::numeric<=0 or
      coalesce(p_payload->>'kind','') not in ('income','expense','transfer') then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    if coalesce(p_payload->>'accountingDate','')!~'^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    day:=(p_payload->>'accountingDate')::date;
    if day<>today then perform private.finance_error('FINANCE_DATE_LOCKED'); end if;
    if exists(select 1 from jsonb_each(p_payload) f where f.key<>'expectedVersion' and jsonb_typeof(f.value)<>'string') then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    if length(btrim(coalesce(p_payload->>'sourceRef',''))) not between 1 and 100 or length(btrim(coalesce(p_payload->>'category',''))) not between 1 and 100 or
      length(btrim(coalesce(p_payload->>'counterparty',''))) not between 1 and 100 or length(coalesce(p_payload->>'note',''))>500 or length(coalesce(p_payload->>'department',''))>100 or length(coalesce(p_payload->>'costCenter',''))>100 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    aid:=(p_payload->>'accountId')::uuid; target:=(p_payload->>'toAccountId')::uuid;
    if aid is null or (p_payload->>'kind'='transfer' and (target is null or target=aid)) or (p_payload->>'kind'<>'transfer' and target is not null) then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    perform 1 from private.finance_accounts where tenant_id=p_tenant and id=aid;
    if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if;
    if target is not null then perform 1 from private.finance_accounts where tenant_id=p_tenant and id=target;
     if not found then perform private.finance_error('FINANCE_NOT_FOUND'); end if; end if;
    if p_action='create' then
     insert into private.finance_transactions(tenant_id,kind,account_id,to_account_id,amount,accounting_date,source_ref,category,counterparty,department,cost_center,note,created_by)
     values(p_tenant,p_payload->>'kind',aid,target,amt::numeric,day,btrim(p_payload->>'sourceRef'),btrim(p_payload->>'category'),btrim(p_payload->>'counterparty'),coalesce(p_payload->>'department',''),coalesce(p_payload->>'costCenter',''),coalesce(p_payload->>'note',''),p_actor) returning * into t;
    else
     update private.finance_transactions set kind=p_payload->>'kind',account_id=aid,to_account_id=target,amount=amt::numeric,accounting_date=day,source_ref=btrim(p_payload->>'sourceRef'),category=btrim(p_payload->>'category'),counterparty=btrim(p_payload->>'counterparty'),department=coalesce(p_payload->>'department',''),cost_center=coalesce(p_payload->>'costCenter',''),note=coalesce(p_payload->>'note',''),status='draft',submitted_by=null,rejection_reason=null,version=version+1 where id=t.id returning * into t;
    end if;
   elsif p_action='reverse' then
    if t.status<>'posted' or t.kind='reversal' then perform private.finance_error('FINANCE_CONFLICT'); end if;
    if exists(select 1 from private.finance_transactions where original_id=t.id and status in ('submitted','posted')) then perform private.finance_error('FINANCE_CONFLICT'); end if;
    if length(btrim(coalesce(p_payload->>'sourceRef',''))) not between 1 and 100 or length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
    insert into private.finance_transactions(tenant_id,kind,account_id,to_account_id,original_id,amount,accounting_date,source_ref,category,counterparty,note,created_by,submitted_by,status)
    values(p_tenant,'reversal',t.account_id,t.to_account_id,t.id,t.amount,today,btrim(p_payload->>'sourceRef'),t.category,t.counterparty,btrim(p_payload->>'reason'),p_actor,p_actor,'submitted') returning * into t;
   else
    if p_action in ('submit','withdraw') and t.created_by<>p_actor then perform private.finance_error('FINANCE_DENIED'); end if;
    if p_action='submit' then
     if t.status not in ('draft','rejected','withdrawn') or t.kind='reversal' and t.status='rejected' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_transactions set status='submitted',submitted_by=p_actor,version=version+1 where id=t.id returning * into t;
    elsif p_action='withdraw' then
     if t.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     update private.finance_transactions set status='withdrawn',version=version+1 where id=t.id returning * into t;
    elsif p_action in ('reject','approve') then
     if actor_role not in ('leader','company_admin') or p_actor in (t.created_by,t.submitted_by) then perform private.finance_error('FINANCE_DENIED'); end if;
     if t.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT'); end if;
     if p_action='reject' then
      if length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
      update private.finance_transactions set status='rejected',rejection_reason=btrim(p_payload->>'reason'),version=version+1 where id=t.id returning * into t;
     else
      if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED'); end if;
      if t.accounting_date<>today or exists(select 1 from private.finance_locked_periods where tenant_id=p_tenant and month=date_trunc('month',t.accounting_date)::date) then perform private.finance_error('FINANCE_DATE_LOCKED'); end if;
      for a in select * from private.finance_accounts where tenant_id=p_tenant and id in(t.account_id,t.to_account_id) order by id for update loop
       if a.status<>'active' or a.currency<>'UZS' or (private.finance_register_balance(a.id)->>'balance') is null then perform private.finance_error('FINANCE_ACCOUNT_BLOCKED'); end if;
      end loop;
      if t.kind='reversal' then
       select * into orig from private.finance_transactions where id=t.original_id and tenant_id=p_tenant for update;
       if orig.status<>'posted' or exists(select 1 from private.finance_transactions where original_id=orig.id and status='posted') then perform private.finance_error('FINANCE_CONFLICT'); end if;
       -- Reversal uses today's accounting date; a closed original period needs a separately authorized adjustment.
       if exists(select 1 from private.finance_locked_periods where tenant_id=p_tenant and month=date_trunc('month',orig.accounting_date)::date) then perform private.finance_error('FINANCE_DATE_LOCKED'); end if;
       for record_effect in select * from private.finance_transaction_effects where transaction_id=orig.id order by account_id loop
        bal:=(private.finance_register_balance(record_effect.account_id)->>'balance')::numeric;
        if bal-record_effect.delta<0 then perform private.finance_error('FINANCE_INSUFFICIENT_FUNDS'); end if;
        insert into private.finance_transaction_effects(tenant_id,transaction_id,account_id,delta,accounting_date) values(p_tenant,t.id,record_effect.account_id,-record_effect.delta,today);
       end loop;
      else
       delta:=case when t.kind='income' then t.amount else -t.amount end;
       bal:=(private.finance_register_balance(t.account_id)->>'balance')::numeric;
       if bal+delta<0 then perform private.finance_error('FINANCE_INSUFFICIENT_FUNDS'); end if;
       insert into private.finance_transaction_effects(tenant_id,transaction_id,account_id,delta,accounting_date) values(p_tenant,t.id,t.account_id,delta,today);
       if t.kind='transfer' then insert into private.finance_transaction_effects(tenant_id,transaction_id,account_id,delta,accounting_date) values(p_tenant,t.id,t.to_account_id,t.amount,today); end if;
      end if;
      update private.finance_transactions set status='posted',approved_by=p_actor,posted_at=clock_timestamp(),version=version+1 where id=t.id returning * into t;
     end if;
    else perform private.finance_error('FINANCE_INVALID_INPUT'); end if;
   end if;
   -- Keep the cutover guard common to drafts, submits and reversals too.
   for a in select * from private.finance_accounts where p_action in ('create','edit','submit','reverse','approve') and tenant_id=p_tenant and id in(t.account_id,t.to_account_id) loop
    if a.status<>'active' or a.currency<>'UZS' or (private.finance_register_balance(a.id)->>'balance') is null then perform private.finance_error('FINANCE_ACCOUNT_BLOCKED'); end if;
    if t.accounting_date<(private.finance_register_balance(a.id)->>'cutoverDate')::date then perform private.finance_error('FINANCE_DATE_LOCKED'); end if;
   end loop;
   if p_action in ('create','edit','submit','reverse') and (t.accounting_date<>today or exists(select 1 from private.finance_locked_periods where tenant_id=p_tenant and month=date_trunc('month',t.accounting_date)::date)) then perform private.finance_error('FINANCE_DATE_LOCKED'); end if;
   insert into private.finance_transaction_versions values(t.id,t.version,private.finance_transaction_view(t));
   insert into private.finance_transaction_receipts values(p_tenant,p_actor,p_key,p_action,p_id,p_payload,t.id,t.version);
   result:=jsonb_build_object('id',t.id,'version',t.version);
  end if;
 end if;
 if p_exp<=extract(epoch from clock_timestamp()) or not public.native_session_active(p_actor,p_session) then perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 if p_action='approve' and last_mfa<clock_timestamp()-interval '300 seconds' then perform private.finance_error('MFA_STEP_UP_REQUIRED'); end if;
 if p_action='approve' and receipt.key is null then
  insert into private.finance_transaction_events(tenant_id,transaction_id,actor_id,session_id,action,version,trace_id) values(p_tenant,t.id,p_actor,p_session,'post',t.version,p_trace);
 end if;
 insert into private.finance_transaction_events(tenant_id,transaction_id,actor_id,session_id,action,version,trace_id) values(p_tenant,coalesce(t.id,receipt.result_id,p_id),p_actor,p_session,p_action,t.version,p_trace);
 return jsonb_build_object('tenantId',p_tenant,'contractVersion','finance-transactions-v1','data',result);
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation or numeric_value_out_of_range then perform private.finance_error('FINANCE_INVALID_INPUT');
end $$;
revoke all on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
revoke all on function private.finance_register_balance(uuid),private.finance_transaction_view(private.finance_transactions),private.finance_posted_transaction_immutable() from public,anon,authenticated,service_role;

create or replace function public.finance_accounts_command(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,
 p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb; names jsonb;
begin
 result:=private.finance_accounts_command_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 if p_action in ('correction','correction-approve') and exists(select 1 from private.finance_transaction_effects where tenant_id=p_tenant and account_id=p_id) then
  perform private.finance_error('FINANCE_TRANSACTION_EXISTS'); end if;
 if p_action='detail' then
  result:=jsonb_set(result,'{data,account,registerBalance}',case when result#>>'{data,account,currency}'='UZS' then private.finance_register_balance(p_id) else 'null'::jsonb end);
 elsif p_action='list' then
  result:=jsonb_set(result,'{data,items}',coalesce((select jsonb_agg(x || jsonb_build_object('registerBalance',case when x->>'currency'='UZS' then private.finance_register_balance((x->>'id')::uuid) else 'null'::jsonb end)) from jsonb_array_elements(result#>'{data,items}') x),'[]'::jsonb));
 end if;
 if p_action='detail' then
  with participants(id) as (
   select unnest(array[
    result#>>'{data,account,createdBy}',result#>>'{data,account,opening,createdBy}',
    result#>>'{data,account,initialBalance,approvedBy}',result#>>'{data,account,correction,createdBy}'])
   union select x->>'actorId' from jsonb_array_elements(result#>'{data,history}') x
   union select x->>'approvedBy' from jsonb_array_elements(result#>'{data,effects}') x
   union select x->>'preparedBy' from jsonb_array_elements(result#>'{data,effects}') x
  )
  select coalesce(jsonb_object_agg(m.user_id::text,left(btrim(m.full_name),200)),'{}'::jsonb)
   into names from public.user_tenants m
   where m.tenant_id=p_tenant and m.user_id::text in (select id from participants)
    and nullif(btrim(m.full_name),'') is not null;
  result:=jsonb_set(result,'{data,actorNames}',names);
 end if;
 if p_exp<=extract(epoch from clock_timestamp()) or not public.native_session_active(p_actor,p_session) then
  perform private.finance_error('FINANCE_UNAUTHORIZED'); end if;
 return result;
end $$;
revoke all on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;

notify pgrst,'reload schema';
commit;

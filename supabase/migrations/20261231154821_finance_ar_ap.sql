begin;
create table private.finance_arap_proposals (
 id uuid primary key default gen_random_uuid(),tenant_id text not null references public.tenants(id),
 kind text not null check(kind in ('party','party-update','party-archive','invoice','void','binding','allocation','unlink')),
 data jsonb not null check(jsonb_typeof(data)='object'),
 status text not null default 'draft' check(status in ('draft','submitted','rejected','withdrawn','approved')),
 created_by uuid not null,submitted_by uuid,approved_by uuid,
 rejection_reason text,version integer not null default 1,
 created_at timestamptz not null default clock_timestamp(),approved_at timestamptz,
 unique(tenant_id,id),
 check(status<>'approved' or (approved_by is not null and submitted_by is not null and approved_by<>created_by and approved_by<>submitted_by and approved_at is not null))
);
create table private.finance_counterparties (
 id uuid primary key,tenant_id text not null,name text not null,party_type text not null check(party_type in ('customer','supplier','both')),
 reference text not null,approved_by uuid not null,effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),unique(tenant_id,id),unique(tenant_id,reference)
);
create table private.finance_party_changes (
 id uuid primary key,tenant_id text not null,party_id uuid not null,kind text not null check(kind in ('party-update','party-archive')),
 name text,seq bigint generated always as identity,effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,party_id) references private.finance_counterparties(tenant_id,id)
);
create table private.finance_obligations (
 id uuid primary key,tenant_id text not null,side text not null check(side in ('ar','ap')),party_id uuid not null,
 reference text not null,document_date date not null,due_date date not null check(due_date>=document_date),
 amount numeric(14,2) not null check(amount>0),currency text not null default 'UZS' check(currency='UZS'),
 source_ref text not null,description text not null,department text not null default '',cost_center text not null default '',
 effective_date date not null,approved_by uuid not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,party_id) references private.finance_counterparties(tenant_id,id),
 unique(tenant_id,id),unique(tenant_id,side,party_id,reference)
);
create table private.finance_obligation_voids (
 id uuid primary key,tenant_id text not null,invoice_id uuid not null unique,effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,invoice_id) references private.finance_obligations(tenant_id,id)
);
create table private.finance_payment_bindings (
 id uuid primary key,tenant_id text not null,payment_id uuid not null,party_id uuid not null,
 classification text not null check(classification in ('trade_receipt','trade_payment')),
 seq bigint generated always as identity,effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,payment_id) references private.finance_transactions(tenant_id,id),
 foreign key(tenant_id,party_id) references private.finance_counterparties(tenant_id,id),unique(tenant_id,id)
);
create index finance_payment_binding_latest on private.finance_payment_bindings(tenant_id,payment_id,seq desc);
create table private.finance_allocations (
 id uuid primary key,tenant_id text not null,invoice_id uuid not null,payment_id uuid not null,binding_id uuid not null,
 amount numeric(14,2) not null check(amount>0),effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,invoice_id) references private.finance_obligations(tenant_id,id),
 foreign key(tenant_id,payment_id) references private.finance_transactions(tenant_id,id),foreign key(tenant_id,binding_id) references private.finance_payment_bindings(tenant_id,id),unique(tenant_id,id)
);
create index finance_allocation_invoice on private.finance_allocations(tenant_id,invoice_id);
create index finance_allocation_payment on private.finance_allocations(tenant_id,payment_id);
create table private.finance_allocation_unlinks (
 id uuid primary key,tenant_id text not null,allocation_id uuid not null unique,effective_date date not null,
 foreign key(tenant_id,id) references private.finance_arap_proposals(tenant_id,id),foreign key(tenant_id,allocation_id) references private.finance_allocations(tenant_id,id)
);
create table private.finance_arap_receipts (
 tenant_id text not null,actor_id uuid not null,key uuid not null,action text not null,target_id uuid,payload jsonb not null,
 result_id uuid not null,version integer not null,primary key(tenant_id,actor_id,key)
);
create table private.finance_arap_events (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,proposal_id uuid,actor_id uuid not null,session_id uuid not null,
 action text not null,version integer,trace_id uuid not null,at timestamptz not null default clock_timestamp()
);
create index finance_arap_history on private.finance_arap_events(tenant_id,proposal_id,at desc);
create table private.finance_arap_versions (
 proposal_id uuid not null,version integer not null,snapshot jsonb not null,primary key(proposal_id,version)
);
do $$ declare t text; begin
 foreach t in array array['finance_arap_proposals','finance_counterparties','finance_party_changes','finance_obligations','finance_obligation_voids','finance_payment_bindings','finance_allocations','finance_allocation_unlinks','finance_arap_receipts','finance_arap_events','finance_arap_versions'] loop
  execute format('alter table private.%I enable row level security',t);execute format('alter table private.%I force row level security',t);
  execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
  if t<>'finance_arap_proposals' then execute format('create trigger finance_immutable before update or delete on private.%I for each row execute function private.audit_append_only()',t);end if;
 end loop;
end $$;
create function private.finance_arap_immutable() returns trigger language plpgsql set search_path='' as $$begin
 if old.status='approved' or tg_op='DELETE' then raise exception 'Approved finance proposal is immutable';end if;return new;
end;$$;
create trigger finance_arap_immutable before update or delete on private.finance_arap_proposals for each row execute function private.finance_arap_immutable();

create function private.finance_arap_auth(p_actor uuid,p_session uuid,p_tenant text,p_exp bigint,p_trace uuid,privileged boolean) returns void language plpgsql set search_path='' as $$
declare actor_role text;aal text;factor uuid;last_mfa timestamptz;
begin
 if p_actor is null or p_session is null or p_tenant is null or length(p_tenant)>128 or p_trace is null or p_exp is null or p_exp<=extract(epoch from clock_timestamp()) then perform private.finance_error('FINANCE_UNAUTHORIZED');end if;
 perform pg_catalog.pg_advisory_xact_lock_shared(7361200501);
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('finance:'||p_tenant,0));
 select s.aal::text,s.factor_id into aal,factor from auth.sessions s where s.id=p_session and s.user_id=p_actor and (s.not_after is null or s.not_after>clock_timestamp()) for share;
 if not found or not public.native_session_active(p_actor,p_session) then perform private.finance_error('FINANCE_UNAUTHORIZED');end if;
 if private.is_platform_operator(p_actor) then perform private.finance_error('FINANCE_DENIED');end if;
 select m.role into actor_role from public.user_tenants m join public.tenants t on t.id=m.tenant_id where m.tenant_id=p_tenant and m.user_id=p_actor and m.status='active' and t.status='active';
 if actor_role is null or actor_role not in ('accounting','accountant','leader','company_admin') then perform private.finance_error('FINANCE_DENIED');end if;
 if privileged then
  if actor_role not in ('leader','company_admin') then perform private.finance_error('FINANCE_DENIED');end if;
  select updated_at into last_mfa from auth.mfa_amr_claims where session_id=p_session and authentication_method='totp' for share;
  perform 1 from auth.mfa_factors where id=factor and user_id=p_actor and factor_type='totp' and status='verified' for share;
  if not found or aal is distinct from 'aal2' or last_mfa is null or last_mfa<clock_timestamp()-interval '300 seconds' or last_mfa>clock_timestamp()+interval '30 seconds' then perform private.finance_error('MFA_STEP_UP_REQUIRED');end if;
 end if;
end;$$;
create function private.finance_arap_day() returns date language sql stable set search_path='' as $$select (clock_timestamp() at time zone 'Asia/Tashkent')::date$$;
create function private.finance_party_view(p_id uuid,p_asof date) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('id',p.id,'tenantId',p.tenant_id,'name',coalesce((select name from private.finance_party_changes where party_id=p.id and kind='party-update' and effective_date<=p_asof order by seq desc limit 1),p.name),'partyType',p.party_type,'reference',p.reference,
 'active',not exists(select 1 from private.finance_party_changes where party_id=p.id and kind='party-archive' and effective_date<=p_asof)) from private.finance_counterparties p where p.id=p_id and p.effective_date<=p_asof
$$;
create function private.finance_allocated(p_invoice uuid,p_payment uuid,p_asof date) returns numeric language sql stable set search_path='' as $$
 select coalesce(sum(a.amount),0) from private.finance_allocations a where (p_invoice is null or a.invoice_id=p_invoice) and (p_payment is null or a.payment_id=p_payment) and a.effective_date<=p_asof
 and not exists(select 1 from private.finance_allocation_unlinks u where u.allocation_id=a.id and u.effective_date<=p_asof)
$$;
create function private.finance_obligation_view(p_id uuid,p_asof date) returns jsonb language sql stable set search_path='' as $$
 with x as (select i.*,private.finance_allocated(i.id,null,p_asof) allocated,exists(select 1 from private.finance_obligation_voids v where v.invoice_id=i.id and v.effective_date<=p_asof) voided from private.finance_obligations i where i.id=p_id and i.effective_date<=p_asof)
 select jsonb_build_object('id',x.id,'tenantId',x.tenant_id,'side',x.side,'partyId',x.party_id,'partyName',private.finance_party_view(x.party_id,p_asof)->>'name','reference',x.reference,'amount',x.amount::text,'allocated',x.allocated::text,'open',case when x.voided then '0.00' else (x.amount-x.allocated)::text end,'currency','UZS','documentDate',x.document_date::text,'dueDate',x.due_date::text,'recordDate',x.effective_date::text,'asOf',p_asof::text,'sourceRef',x.source_ref,'description',x.description,'department',x.department,'costCenter',x.cost_center,'approvedBy',x.approved_by,
 'status',case when x.voided then 'voided' when x.allocated=0 then 'unpaid' when x.allocated=x.amount then 'paid' else 'partially_paid' end,
 'overdue',not x.voided and x.amount>x.allocated and x.due_date<p_asof,
 'aging',case when x.voided or x.amount=x.allocated then 'settled' when x.due_date>=p_asof then 'not_due' when p_asof-x.due_date<=30 then '1-30' when p_asof-x.due_date<=60 then '31-60' when p_asof-x.due_date<=90 then '61-90' else '91+' end) from x
$$;
create function private.finance_payment_view(p_id uuid,p_asof date) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('id',t.id,'tenantId',t.tenant_id,'kind',t.kind,'amount',t.amount::text,'allocated',private.finance_allocated(null,t.id,p_asof)::text,'available',(t.amount-private.finance_allocated(null,t.id,p_asof))::text,'sourceRef',t.source_ref,'accountingDate',t.accounting_date::text,'counterpartyLabel',t.counterparty,'bindingId',b.id,'partyId',b.party_id,'partyName',private.finance_party_view(b.party_id,p_asof)->>'name','classification',b.classification,'currency','UZS','asOf',p_asof::text)
 from private.finance_transactions t left join lateral(select * from private.finance_payment_bindings where payment_id=t.id and effective_date<=p_asof order by seq desc limit 1) b on true
 where t.id=p_id and t.status='posted' and t.kind in ('income','expense') and t.accounting_date<=p_asof
 and not exists(select 1 from private.finance_transactions rev where rev.original_id=t.id and rev.status='posted' and rev.accounting_date<=p_asof)
$$;
create function private.finance_arap_validate(p_kind text,p_data jsonb) returns jsonb language plpgsql set search_path='' as $$
declare fields text[];required text[];k text;d jsonb;txt text;
begin
 if jsonb_typeof(p_data) is distinct from 'object' or octet_length(p_data::text)>6000 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 fields:=case p_kind when 'party' then array['name','partyType','reference','sourceRef']
 when 'party-update' then array['partyId','name','sourceRef','reason'] when 'party-archive' then array['partyId','sourceRef','reason']
 when 'invoice' then array['side','partyId','reference','documentDate','dueDate','amount','sourceRef','description','department','costCenter']
 when 'void' then array['invoiceId','sourceRef','reason']
 when 'binding' then array['paymentId','partyId','previousBindingId','classification','sourceRef','reason']
 when 'allocation' then array['invoiceId','paymentId','bindingId','amount','sourceRef']
 when 'unlink' then array['allocationId','sourceRef','reason'] else null end;
 if fields is null or exists(select 1 from jsonb_each(p_data) f where not f.key=any(fields) or jsonb_typeof(f.value)<>'string') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 required:=array(select x from unnest(fields) x where x not in ('department','costCenter','previousBindingId'));
 foreach k in array required loop if nullif(btrim(p_data->>k),'') is null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;end loop;
 select coalesce(jsonb_object_agg(key,to_jsonb(btrim(value#>>'{}'))),'{}'::jsonb) into d from jsonb_each(p_data);
 for k,txt in select key,value#>>'{}' from jsonb_each(d) loop
  if length(txt)>(case when k in ('reason','description') then 500 else 100 end) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
  if k in ('partyId','paymentId','invoiceId','allocationId','bindingId','previousBindingId') and txt<>'' then d:=jsonb_set(d,array[k],to_jsonb((txt::uuid)::text));end if;
 end loop;
 if p_kind='party' and d->>'partyType' not in ('customer','supplier','both') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_kind='invoice' and d->>'side' not in ('ar','ap') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_kind in ('invoice','allocation') then
  txt:=d->>'amount';if txt!~'^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$' or txt::numeric<=0 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 end if;
 if p_kind='invoice' then
  foreach k in array array['documentDate','dueDate'] loop if d->>k!~'^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;perform (d->>k)::date;end loop;
  if (d->>'dueDate')::date<(d->>'documentDate')::date or (d->>'documentDate')::date>private.finance_arap_day() then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 end if;
 if p_kind='binding' and (d->>'classification' not in ('trade_receipt','trade_payment') or not d?'previousBindingId') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 return d;
end;$$;
create function private.finance_arap_refs(p_kind text,d jsonb,p_tenant text) returns void language plpgsql set search_path='' as $$
declare k text;tab text;ok boolean;
begin
 for k,tab in select * from (values('partyId','finance_counterparties'),('invoiceId','finance_obligations'),('paymentId','finance_transactions'),('bindingId','finance_payment_bindings'),('previousBindingId','finance_payment_bindings'),('allocationId','finance_allocations')) v(k,t) loop
  if nullif(d->>k,'') is not null then
   execute format('select exists(select 1 from private.%I where tenant_id=$1 and id=$2)',tab) into ok using p_tenant,(d->>k)::uuid;
   if not ok then perform private.finance_error('FINANCE_NOT_FOUND');end if;
  end if;
 end loop;
end;$$;
create function private.finance_arap_apply(p private.finance_arap_proposals,p_actor uuid) returns void language plpgsql set search_path='' as $$
declare d jsonb:=p.data;today date:=private.finance_arap_day();party jsonb;inv private.finance_obligations%rowtype;
 cash private.finance_transactions%rowtype;binding private.finance_payment_bindings%rowtype;allocation_row private.finance_allocations%rowtype;
 amt numeric;latest uuid;cutover date;blocked boolean;
begin
 perform private.finance_arap_refs(p.kind,d,p.tenant_id);
 if exists(select 1 from private.finance_locked_periods where tenant_id=p.tenant_id and month=date_trunc('month',today)::date) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 if d?'partyId' then
  party:=private.finance_party_view((d->>'partyId')::uuid,today);
  if party is null or party->'active' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_PARTY_BLOCKED');end if;
 end if;
 case p.kind
 when 'party' then
  insert into private.finance_counterparties values(p.id,p.tenant_id,d->>'name',d->>'partyType',d->>'reference',p_actor,today);
 when 'party-update' then
  insert into private.finance_party_changes(id,tenant_id,party_id,kind,name,effective_date) values(p.id,p.tenant_id,(d->>'partyId')::uuid,p.kind,d->>'name',today);
 when 'party-archive' then
  if exists(select 1 from private.finance_obligations i where i.party_id=(d->>'partyId')::uuid and (private.finance_obligation_view(i.id,today)->>'open')::numeric>0) or
   exists(select 1 from private.finance_allocations a join private.finance_obligations i on i.id=a.invoice_id where i.party_id=(d->>'partyId')::uuid and not exists(select 1 from private.finance_allocation_unlinks u where u.allocation_id=a.id)) or
   exists(select 1 from private.finance_arap_proposals q where q.tenant_id=p.tenant_id and q.id<>p.id and q.status in ('draft','submitted') and
    ((q.kind in ('invoice','binding','party-update') and q.data->>'partyId'=d->>'partyId') or
     (q.kind='allocation' and exists(select 1 from private.finance_obligations i where i.id=(q.data->>'invoiceId')::uuid and i.party_id=(d->>'partyId')::uuid)))) then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  insert into private.finance_party_changes(id,tenant_id,party_id,kind,effective_date) values(p.id,p.tenant_id,(d->>'partyId')::uuid,p.kind,today);
 when 'invoice' then
  if (d->>'side'='ar' and party->>'partyType' not in ('customer','both')) or (d->>'side'='ap' and party->>'partyType' not in ('supplier','both')) then perform private.finance_error('FINANCE_PARTY_BLOCKED');end if;
  select cutover_date into cutover from private.finance_cutovers where tenant_id=p.tenant_id;
  if cutover is null or (d->>'documentDate')::date<cutover or (d->>'documentDate')::date>today then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
  insert into private.finance_obligations values(p.id,p.tenant_id,d->>'side',(d->>'partyId')::uuid,d->>'reference',(d->>'documentDate')::date,(d->>'dueDate')::date,(d->>'amount')::numeric,'UZS',d->>'sourceRef',d->>'description',coalesce(d->>'department',''),coalesce(d->>'costCenter',''),today,p_actor);
 when 'binding' then
  select * into cash from private.finance_transactions where tenant_id=p.tenant_id and id=(d->>'paymentId')::uuid for update;
  if cash.status<>'posted' or cash.kind not in ('income','expense') or exists(select 1 from private.finance_transactions r where r.original_id=cash.id and r.status='posted') then perform private.finance_error('FINANCE_PAYMENT_BLOCKED');end if;
  if (cash.kind='income' and (d->>'classification'<>'trade_receipt' or party->>'partyType' not in ('customer','both'))) or
   (cash.kind='expense' and (d->>'classification'<>'trade_payment' or party->>'partyType' not in ('supplier','both'))) or
   lower(btrim(cash.category)) in ('loan','capital','advance','internal','loan_proceeds','owner_capital','internal_transfer') then perform private.finance_error('FINANCE_PAYMENT_BLOCKED');end if;
  select id into latest from private.finance_payment_bindings where payment_id=cash.id order by seq desc limit 1;
  if coalesce(latest::text,'')<>d->>'previousBindingId' or private.finance_allocated(null,cash.id,today)>0 then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  insert into private.finance_payment_bindings(id,tenant_id,payment_id,party_id,classification,effective_date) values(p.id,p.tenant_id,cash.id,(d->>'partyId')::uuid,d->>'classification',today);
 when 'allocation' then
  select * into inv from private.finance_obligations where tenant_id=p.tenant_id and id=(d->>'invoiceId')::uuid for update;
  select * into cash from private.finance_transactions where tenant_id=p.tenant_id and id=(d->>'paymentId')::uuid for update;
  select * into binding from private.finance_payment_bindings where payment_id=cash.id order by seq desc limit 1;
  if binding.id is null or binding.id<>(d->>'bindingId')::uuid or binding.party_id<>inv.party_id or (private.finance_party_view(inv.party_id,today)->'active') is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  if cash.status<>'posted' or cash.kind<>(case inv.side when 'ar' then 'income' else 'expense' end) or exists(select 1 from private.finance_transactions r where r.original_id=cash.id and r.status='posted') or exists(select 1 from private.finance_obligation_voids v where v.invoice_id=inv.id) then perform private.finance_error('FINANCE_PAYMENT_BLOCKED');end if;
  amt:=(d->>'amount')::numeric;
  if amt>inv.amount-private.finance_allocated(inv.id,null,today) or amt>cash.amount-private.finance_allocated(null,cash.id,today) then perform private.finance_error('FINANCE_ALLOCATION_EXCEEDED');end if;
  if exists(select 1 from private.finance_allocations x where x.invoice_id=inv.id and x.payment_id=cash.id and not exists(select 1 from private.finance_allocation_unlinks u where u.allocation_id=x.id)) then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  insert into private.finance_allocations values(p.id,p.tenant_id,inv.id,cash.id,binding.id,amt,today);
 when 'unlink' then
  select * into allocation_row from private.finance_allocations where tenant_id=p.tenant_id and id=(d->>'allocationId')::uuid for update;
  if exists(select 1 from private.finance_allocation_unlinks where allocation_id=allocation_row.id) then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  if exists(select 1 from private.finance_locked_periods where tenant_id=p.tenant_id and month=date_trunc('month',allocation_row.effective_date)::date) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
  insert into private.finance_allocation_unlinks values(p.id,p.tenant_id,allocation_row.id,today);
 when 'void' then
  select * into inv from private.finance_obligations where tenant_id=p.tenant_id and id=(d->>'invoiceId')::uuid for update;
  if exists(select 1 from private.finance_obligation_voids where invoice_id=inv.id) or private.finance_allocated(inv.id,null,today)>0 or
   exists(select 1 from private.finance_arap_proposals q where q.tenant_id=p.tenant_id and q.kind='allocation' and q.status in ('draft','submitted') and q.data->>'invoiceId'=inv.id::text) then perform private.finance_error('FINANCE_LINK_CONFLICT');end if;
  if exists(select 1 from private.finance_locked_periods where tenant_id=p.tenant_id and month=date_trunc('month',inv.effective_date)::date) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
  insert into private.finance_obligation_voids values(p.id,p.tenant_id,inv.id,today);
 else perform private.finance_error('FINANCE_INVALID_INPUT');
 end case;
end;$$;

create function private.finance_arap_proposal_view(p private.finance_arap_proposals) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('id',p.id,'tenantId',p.tenant_id,'kind',p.kind,'data',p.data,'status',p.status,'createdBy',p.created_by,'submittedBy',p.submitted_by,'approvedBy',p.approved_by,'version',p.version,'rejectionReason',p.rejection_reason,'approvedAt',p.approved_at,'policyVersion','AP-D01-08-v1','unlinked',p.kind='allocation' and exists(select 1 from private.finance_allocation_unlinks u where u.allocation_id=p.id))
$$;
create function public.finance_arap_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p private.finance_arap_proposals%rowtype;r private.finance_arap_receipts%rowtype;result jsonb;allowed text[];d jsonb;asof date;today date:=private.finance_arap_day();
begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 if jsonb_typeof(p_payload) is distinct from 'object' or octet_length(p_payload::text)>8192 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 allowed:=case p_action when 'list' then array['after','kind','status'] when 'detail' then array[]::text[] when 'receipt' then array[]::text[]
 when 'parties' then array['after','asOf'] when 'obligations' then array['after','asOf','side','partyId'] when 'payments' then array['after','asOf','partyId']
 when 'create' then array['kind','data'] when 'edit' then array['expectedVersion','data'] when 'submit' then array['expectedVersion'] when 'withdraw' then array['expectedVersion'] when 'reject' then array['expectedVersion','reason'] when 'approve' then array['expectedVersion','sourceVerified'] else null end;
 if allowed is null or exists(select 1 from jsonb_object_keys(p_payload) k where not k=any(allowed)) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_payload?'after' then perform (p_payload->>'after')::uuid;end if;
 if p_payload?'asOf' and (jsonb_typeof(p_payload->'asOf')<>'string' or p_payload->>'asOf'!~'^[0-9]{4}-[0-9]{2}-[0-9]{2}$') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 asof:=coalesce((p_payload->>'asOf')::date,today);if asof>today then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 if p_action='parties' then
  select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end,'asOf',asof::text) into result
  from(select c.id,private.finance_party_view(c.id,asof) item from private.finance_counterparties c where c.tenant_id=p_tenant and c.effective_date<=asof and (not p_payload?'after' or c.id>(p_payload->>'after')::uuid) order by c.id limit 50) x;
 elsif p_action='obligations' then
  if coalesce(p_payload->>'side','') not in ('ar','ap') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
  if p_payload?'partyId' then perform (p_payload->>'partyId')::uuid;end if;
  with rows as(select i.id,private.finance_obligation_view(i.id,asof) item from private.finance_obligations i where i.tenant_id=p_tenant and i.side=p_payload->>'side' and i.effective_date<=asof and (not p_payload?'partyId' or i.party_id=(p_payload->>'partyId')::uuid)),
  page as(select * from rows where not p_payload?'after' or id>(p_payload->>'after')::uuid order by id limit 50)
  select jsonb_build_object('items',(select coalesce(jsonb_agg(item order by id),'[]'::jsonb) from page),'next',(select case when count(*)=50 then max(id::text) else null end from page),'asOf',asof::text,
   'summary',jsonb_build_object('count',count(*),'total',coalesce(sum((item->>'amount')::numeric) filter(where item->>'status'<>'voided'),0)::text,'allocated',coalesce(sum((item->>'allocated')::numeric),0)::text,'open',coalesce(sum((item->>'open')::numeric),0)::text,'overdue',coalesce(sum((item->>'open')::numeric) filter(where item->'overdue'='true'::jsonb),0)::text,
   'aging',jsonb_build_object('not_due',coalesce(sum((item->>'open')::numeric) filter(where item->>'aging'='not_due'),0)::text,'1-30',coalesce(sum((item->>'open')::numeric) filter(where item->>'aging'='1-30'),0)::text,'31-60',coalesce(sum((item->>'open')::numeric) filter(where item->>'aging'='31-60'),0)::text,'61-90',coalesce(sum((item->>'open')::numeric) filter(where item->>'aging'='61-90'),0)::text,'91+',coalesce(sum((item->>'open')::numeric) filter(where item->>'aging'='91+'),0)::text))) into result from rows;
 elsif p_action='payments' then
  select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end,'asOf',asof::text) into result
  from(select t.id,private.finance_payment_view(t.id,asof) item from private.finance_transactions t where t.tenant_id=p_tenant and private.finance_payment_view(t.id,asof) is not null and (not p_payload?'after' or t.id>(p_payload->>'after')::uuid) and (not p_payload?'partyId' or private.finance_payment_view(t.id,asof)->>'partyId'=p_payload->>'partyId') order by t.id limit 50) x;
 elsif p_action='list' then
  if p_payload?'status' and p_payload->>'status' not in ('draft','submitted','rejected','withdrawn','approved') or p_payload?'kind' and p_payload->>'kind' not in ('party','party-update','party-archive','invoice','void','binding','allocation','unlink') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
  select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end) into result
  from(select q.id,private.finance_arap_proposal_view(q) item from private.finance_arap_proposals q where q.tenant_id=p_tenant and (not p_payload?'after' or q.id>(p_payload->>'after')::uuid) and (not p_payload?'kind' or q.kind=p_payload->>'kind') and (not p_payload?'status' or q.status=p_payload->>'status') order by q.id limit 50) x;
 elsif p_action='detail' then
  select * into p from private.finance_arap_proposals where tenant_id=p_tenant and id=p_id;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
  with recent as(select * from private.finance_arap_events where tenant_id=p_tenant and proposal_id=p.id order by at desc,id desc limit 100)
  select jsonb_build_object('proposal',private.finance_arap_proposal_view(p),
   'history',(select coalesce(jsonb_agg(jsonb_build_object('action',action,'actorId',actor_id,'at',at,'version',version) order by at,id),'[]'::jsonb) from recent),
   'actorNames',coalesce((select jsonb_object_agg(m.user_id::text,left(btrim(m.full_name),200)) from public.user_tenants m where m.tenant_id=p_tenant and nullif(btrim(m.full_name),'') is not null and (m.user_id in(p.created_by,p.submitted_by,p.approved_by) or m.user_id in(select actor_id from recent))),'{}'::jsonb),
   'links',coalesce((select jsonb_agg(z.item order by z.effective_date desc,z.id) from (
    select a.id,a.effective_date,jsonb_build_object('id',a.id,'paymentId',a.payment_id,'paymentRef',t.source_ref,'amount',a.amount::text,'effectiveDate',a.effective_date::text,'unlinked',exists(select 1 from private.finance_allocation_unlinks u where u.allocation_id=a.id)) item
    from private.finance_allocations a join private.finance_transactions t on t.id=a.payment_id and t.tenant_id=a.tenant_id where a.tenant_id=p_tenant and a.invoice_id=p.id order by a.effective_date desc,a.id limit 100) z),'[]'::jsonb),
   'linksMore',(select count(*)>100 from private.finance_allocations where tenant_id=p_tenant and invoice_id=p.id),
   'allocation',case when p.kind='allocation' and p.status='approved' then jsonb_build_object('id',p.id,'unlinked',exists(select 1 from private.finance_allocation_unlinks where allocation_id=p.id)) else null end) into result;
 elsif p_action='receipt' then
  select * into r from private.finance_arap_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
  result:=jsonb_build_object('id',r.result_id,'version',r.version);
 else
  if p_key is null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
  select * into r from private.finance_arap_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
  if found then
   if r.action<>p_action or r.target_id is distinct from p_id or r.payload<>p_payload then perform private.finance_error('FINANCE_CONFLICT');end if;
   result:=jsonb_build_object('id',r.result_id,'version',r.version);
  else
   if p_action='create' then
    d:=private.finance_arap_validate(p_payload->>'kind',p_payload->'data');perform private.finance_arap_refs(p_payload->>'kind',d,p_tenant);
    insert into private.finance_arap_proposals(tenant_id,kind,data,created_by) values(p_tenant,p_payload->>'kind',d,p_actor) returning * into p;
   else
    select * into p from private.finance_arap_proposals where tenant_id=p_tenant and id=p_id for update;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
    if jsonb_typeof(p_payload->'expectedVersion') is distinct from 'number' or p_payload->>'expectedVersion'!~'^[1-9][0-9]{0,8}$' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
    if p.version<>(p_payload->>'expectedVersion')::integer then perform private.finance_error('FINANCE_CONFLICT');end if;
    if p_action in ('edit','submit','withdraw') and p.created_by<>p_actor then perform private.finance_error('FINANCE_DENIED');end if;
    if p_action='edit' then
     if p.status not in ('draft','rejected','withdrawn') then perform private.finance_error('FINANCE_CONFLICT');end if;
     d:=private.finance_arap_validate(p.kind,p_payload->'data');perform private.finance_arap_refs(p.kind,d,p_tenant);
     update private.finance_arap_proposals set data=d,status='draft',submitted_by=null,rejection_reason=null,version=version+1 where id=p.id returning * into p;
    elsif p_action='submit' then
     if p.status not in ('draft','rejected','withdrawn') then perform private.finance_error('FINANCE_CONFLICT');end if;
     d:=private.finance_arap_validate(p.kind,p.data);perform private.finance_arap_refs(p.kind,d,p_tenant);
     update private.finance_arap_proposals set status='submitted',submitted_by=p_actor,version=version+1 where id=p.id returning * into p;
    elsif p_action='withdraw' then
     if p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
     update private.finance_arap_proposals set status='withdrawn',version=version+1 where id=p.id returning * into p;
    elsif p_action in ('approve','reject') then
     if p_actor in (p.created_by,p.submitted_by) then perform private.finance_error('FINANCE_DENIED');end if;
     if p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
     if p_action='reject' then
      -- Rejection is non-posting, but remains an independent checker action.
      if not exists(select 1 from public.user_tenants where tenant_id=p_tenant and user_id=p_actor and role in ('leader','company_admin') and status='active') then perform private.finance_error('FINANCE_DENIED');end if;
      if jsonb_typeof(p_payload->'reason') is distinct from 'string' or length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
      update private.finance_arap_proposals set status='rejected',rejection_reason=btrim(p_payload->>'reason'),version=version+1 where id=p.id returning * into p;
     else
      if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED');end if;
      d:=private.finance_arap_validate(p.kind,p.data);perform private.finance_arap_apply(p,p_actor);
      update private.finance_arap_proposals set status='approved',approved_by=p_actor,approved_at=clock_timestamp(),version=version+1 where id=p.id returning * into p;
     end if;
    else perform private.finance_error('FINANCE_INVALID_INPUT');end if;
   end if;
   insert into private.finance_arap_versions values(p.id,p.version,private.finance_arap_proposal_view(p));
   insert into private.finance_arap_receipts values(p_tenant,p_actor,p_key,p_action,p_id,p_payload,p.id,p.version);
   result:=jsonb_build_object('id',p.id,'version',p.version);
  end if;
 end if;
 insert into private.finance_arap_events(tenant_id,proposal_id,actor_id,session_id,action,version,trace_id) values(p_tenant,coalesce(p.id,r.result_id,p_id),p_actor,p_session,p_action,p.version,p_trace);
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 if p_action='approve' and today<>private.finance_arap_day() then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 return jsonb_build_object('tenantId',p_tenant,'contractVersion','finance-arap-v1','data',result);
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation or numeric_value_out_of_range then perform private.finance_error('FINANCE_INVALID_INPUT');
end;$$;
revoke all on function public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
-- The existing command takes the same IAM+tenant lock before any financial write.
-- Check after invoking it, so failures roll back its proposal/effects/audit too.
alter function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_transactions_command_v1;
revoke all on function private.finance_transactions_command_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_transactions_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;
begin
 result:=private.finance_transactions_command_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 if p_action='reverse' then target:=p_id;
 elsif p_action='approve' then select original_id into target from private.finance_transactions where tenant_id=p_tenant and id=p_id and kind='reversal';end if;
 if target is not null and private.finance_allocated(null,target,private.finance_arap_day())>0 then perform private.finance_error('FINANCE_ACTIVE_ALLOCATIONS');end if;
 if p_exp<=extract(epoch from clock_timestamp()) or not public.native_session_active(p_actor,p_session) then perform private.finance_error('FINANCE_UNAUTHORIZED');end if;
 return result;
end;$$;
revoke all on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
do $$ declare f regprocedure;begin
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='private' and (p.proname like 'finance_arap_%' or p.proname in ('finance_allocated','finance_party_view','finance_obligation_view','finance_payment_view')) loop
  execute format('revoke all on function %s from public,anon,authenticated,service_role',f);
 end loop;
end;$$;
revoke all on sequence private.finance_party_changes_seq_seq, private.finance_payment_bindings_seq_seq from public,anon,authenticated,service_role;
notify pgrst,'reload schema';
commit;

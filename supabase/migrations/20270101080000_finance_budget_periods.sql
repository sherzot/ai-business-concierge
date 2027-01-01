begin;
-- Finance A operational payment budgets. Never a statutory/accrual ledger close.
create table private.finance_bp_proposals (
 id uuid primary key default gen_random_uuid(),tenant_id text not null references public.tenants(id),
 kind text not null check(kind in ('setup','department','category','mapping','budget','close','reopen')),
 month date not null check(extract(day from month)=1),data jsonb not null,
 status text not null default 'draft' check(status in ('draft','submitted','approved','rejected','withdrawn')),
 created_by uuid not null,submitted_by uuid,approved_by uuid,version integer not null default 1,
 created_at timestamptz not null default clock_timestamp(),approved_at timestamptz,
 unique(tenant_id,id),check(status<>'approved' or (approved_by<>created_by and approved_by<>submitted_by and approved_at is not null))
);
create index finance_bp_page on private.finance_bp_proposals(tenant_id,month,id);
create table private.finance_bp_periods (
 tenant_id text not null references public.tenants(id),month date not null,
 state text not null check(state in ('close_requested','closed','reopened')),
 request_id uuid not null,deadline timestamptz,generation integer not null default 1,
 primary key(tenant_id,month),foreign key(tenant_id,request_id) references private.finance_bp_proposals(tenant_id,id)
);
create table private.finance_bp_snapshots (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,month date not null,version integer not null,
 previous_id uuid references private.finance_bp_snapshots(id),proposal_id uuid not null unique,
 snapshot jsonb not null,digest text not null,approved_by uuid not null,closed_at timestamptz not null default clock_timestamp(),
 unique(tenant_id,month,version),foreign key(tenant_id,proposal_id) references private.finance_bp_proposals(tenant_id,id)
);
create table private.finance_bp_receipts (
 tenant_id text not null,actor_id uuid not null,key uuid not null,action text not null,target_id uuid,payload jsonb not null,
 result jsonb not null,primary key(tenant_id,actor_id,key)
);
create table private.finance_bp_events (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,proposal_id uuid,actor_id uuid not null,
 session_id uuid not null,action text not null,trace_id uuid not null,at timestamptz not null default clock_timestamp()
);
do $$declare t text;begin
 foreach t in array array['finance_bp_proposals','finance_bp_periods','finance_bp_snapshots','finance_bp_receipts','finance_bp_events'] loop
 execute format('alter table private.%I enable row level security',t);
 execute format('alter table private.%I force row level security',t);
 execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 if t in ('finance_bp_snapshots','finance_bp_receipts','finance_bp_events') then execute format('create trigger immutable before update or delete on private.%I for each row execute function private.audit_append_only()',t);end if;
 end loop;
end;$$;
create trigger immutable before update or delete on private.finance_bp_proposals for each row execute function private.finance_arap_immutable();

create function private.finance_bp_locked(t text,d date) returns boolean language sql stable set search_path='' as $$
 select exists(select 1 from private.finance_locked_periods where tenant_id=t and month=date_trunc('month',d)::date)
 or exists(select 1 from private.finance_bp_periods where tenant_id=t and month=date_trunc('month',d)::date and
 (state in ('closed','close_requested') or state='reopened' and deadline<=clock_timestamp()))
$$;
create function private.finance_bp_check(t text,d date) returns void language plpgsql set search_path='' as $$begin
 if private.finance_bp_locked(t,d) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
end;$$;
-- A reopened period grants only the actions named in its independently approved request.
create function private.finance_bp_scope(t text,d date,scope text) returns void language plpgsql set search_path='' as $$begin
 if exists(select 1 from private.finance_bp_periods x join private.finance_bp_proposals p on p.id=x.request_id and p.tenant_id=x.tenant_id where x.tenant_id=t and x.month=date_trunc('month',d)::date and x.state='reopened' and x.deadline>clock_timestamp() and not coalesce(p.data->'actions' @> jsonb_build_array(scope),false)) then perform private.finance_error('FINANCE_DENIED');end if;
end;$$;
create function private.finance_bp_view(p private.finance_bp_proposals) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('id',p.id,'tenantId',p.tenant_id,'kind',p.kind,'month',p.month,'data',p.data,'status',p.status,'version',p.version,
 'createdBy',p.created_by,'submittedBy',p.submitted_by,'approvedBy',p.approved_by,'approvedAt',p.approved_at,
 'rejectionReason',(select payload->>'reason' from private.finance_bp_receipts r where r.tenant_id=p.tenant_id and r.target_id=p.id and r.action='reject' limit 1),'makerName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p.tenant_id and user_id=p.created_by),
 'checkerName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p.tenant_id and user_id=p.approved_by))
$$;
-- Reviewed mapping revisions are immutable; projection uses the latest approved revision. Reversal keeps its effect month.
create function private.finance_bp_actual(t text,m date) returns jsonb language sql stable set search_path='' as $$
 with effects as (
 select e.id,e.delta,x.id original_id from private.finance_transaction_effects e
 join private.finance_transactions tx on tx.id=e.transaction_id and tx.tenant_id=e.tenant_id
 join private.finance_transactions x on x.id=coalesce(tx.original_id,tx.id) and x.tenant_id=tx.tenant_id
 where e.tenant_id=t and e.accounting_date>=m and e.accounting_date<m+interval '1 month' and tx.status='posted' and x.kind='expense'
 ), mapped as (
 select e.*,p.id mapping_id,p.data from effects e left join lateral(select q.id,q.data from private.finance_bp_proposals q where q.tenant_id=t and q.kind='mapping' and q.status='approved' and q.data->>'transactionId'=e.original_id::text order by q.approved_at desc,q.id desc limit 1)p on true
 ), groups as (
 select data->>'departmentId' department,data->>'categoryId' category,sum(-delta) amount from mapped where data->>'classification'='operating' group by 1,2
 ) select jsonb_build_object('basis','operating-payment-v1','currency','UZS','timeZone','Asia/Tashkent','month',m,'asOf',clock_timestamp(),'periodEnd',(m+interval '1 month')::date,'calculationVersion','BP-v1',
 'included',(select coalesce(sum(-delta),0)::text from mapped where data->>'classification'='operating'),
 'unclassified',(select count(*) from mapped where mapping_id is null),
 'excluded',(select count(*) from mapped where data->>'classification'='excluded'),
 'complete',not exists(select 1 from mapped where mapping_id is null),
 'lines',coalesce((select jsonb_agg(jsonb_build_object('departmentId',department,'categoryId',category,'actual',amount::text) order by department,category) from groups),'[]'::jsonb))
$$;
create function private.finance_bp_budget(t text,m date) returns jsonb language sql stable set search_path='' as $$
 select private.finance_bp_view(p) from private.finance_bp_proposals p where tenant_id=t and month=m and kind='budget' and status='approved' order by approved_at desc,id desc limit 1
$$;
-- Stable evidence fingerprint excludes live display names, audit reads, period requests and wall-clock fields.
create function private.finance_bp_sources(t text) returns jsonb language plpgsql stable set search_path='' as $$
declare n text;rows jsonb;r jsonb:='{}';begin
 foreach n in array array['finance_accounts','finance_openings','finance_initial_balances','finance_balance_effects','finance_corrections','finance_transactions','finance_transaction_effects','finance_arap_proposals','finance_obligations','finance_allocations','finance_allocation_unlinks','finance_bank_batches','finance_bank_proposals','finance_bank_matches','finance_bank_unmatches'] loop
 if n='finance_bank_unmatches' then
 select coalesce(jsonb_agg(to_jsonb(u) order by u.id),'[]') into rows from private.finance_bank_unmatches u join private.finance_bank_proposals p on p.id=u.id where p.tenant_id=t;
 else execute format('select coalesce(jsonb_agg(to_jsonb(x) order by to_jsonb(x)::text),''[]'') from private.%I x where tenant_id=$1',n) into rows using t;end if;
 -- Keep hashes rather than private raw CSV/source bodies in the public projection.
 r:=r||jsonb_build_object(n,encode(sha256(convert_to(rows::text,'UTF8')),'hex'));
 end loop;
 select coalesce(jsonb_agg(to_jsonb(p) order by id),'[]') into rows from private.finance_bp_proposals p where tenant_id=t and kind not in ('close','reopen');
 return r||jsonb_build_object('budgetPolicy',encode(sha256(convert_to(rows::text,'UTF8')),'hex'));
end;$$;
create function private.finance_bp_preflight(t text,m date) returns jsonb language plpgsql stable set search_path='' as $$
declare blockers jsonb:='[]';setup jsonb;act jsonb;acc private.finance_accounts%rowtype;bank_row private.finance_bank_batches%rowtype;ok boolean;cut date;begin
 select data into setup from private.finance_bp_proposals where tenant_id=t and kind='setup' and status='approved' limit 1;
 select cutover_date into cut from private.finance_cutovers where tenant_id=t;
 if setup is null or cut is null or m<date_trunc('month',cut)::date or m<(setup->>'firstMonth')::date then blockers:=blockers||'"source_readiness"'::jsonb;end if;
 if m>=date_trunc('month',private.finance_arap_day())::date then blockers:=blockers||'"month_not_finished"'::jsonb;end if;
 if setup is not null and m>(setup->>'firstMonth')::date and not exists(select 1 from private.finance_bp_periods where tenant_id=t and month=(m-interval '1 month')::date and state='closed') then blockers:=blockers||'"previous_month_open"'::jsonb;end if;
 if exists(select 1 from private.finance_openings where tenant_id=t and cutover_date<m+interval '1 month' and status in ('draft','submitted')) or exists(select 1 from private.finance_corrections where tenant_id=t and status='submitted') or exists(select 1 from private.finance_transactions where tenant_id=t and (accounting_date>=m and accounting_date<m+interval '1 month' or original_id in (select id from private.finance_transactions where tenant_id=t and accounting_date<m+interval '1 month')) and status in ('draft','submitted')) or exists(select 1 from private.finance_arap_proposals q where tenant_id=t and status in ('draft','submitted') and (created_at<(m+interval '1 month')::timestamp at time zone 'Asia/Tashkent' or exists(select 1 from private.finance_obligations o where o.tenant_id=t and o.id=(q.data->>'invoiceId')::uuid and o.effective_date<m+interval '1 month') or exists(select 1 from private.finance_allocations a where a.tenant_id=t and a.id=(q.data->>'allocationId')::uuid and a.effective_date<m+interval '1 month') or exists(select 1 from private.finance_transactions x where x.tenant_id=t and x.id=(q.data->>'paymentId')::uuid and x.accounting_date<m+interval '1 month'))) or exists(select 1 from private.finance_bank_proposals p join private.finance_bank_batches b on b.id=p.batch_id where p.tenant_id=t and p.status in ('draft','submitted') and b.date_from<m+interval '1 month' and b.date_to>=m) or exists(select 1 from private.finance_bp_proposals where tenant_id=t and month=m and kind not in ('close','reopen') and status in ('draft','submitted')) then blockers:=blockers||'"pending_work"'::jsonb;end if;
 act:=private.finance_bp_actual(t,m);
 if act->'complete'<>'true'::jsonb then blockers:=blockers||'"classification_incomplete"'::jsonb;end if;
 if private.finance_bp_budget(t,m) is null then blockers:=blockers||'"budget_missing"'::jsonb;end if;
 for acc in select * from private.finance_accounts a where tenant_id=t and (exists(select 1 from private.finance_initial_balances i where i.account_id=a.id and i.cutover_date<m+interval '1 month') or exists(select 1 from private.finance_transaction_effects e where e.account_id=a.id and e.accounting_date<m+interval '1 month')) loop
 if acc.currency<>'UZS' or not exists(select 1 from private.finance_initial_balances i where i.account_id=acc.id) or private.finance_register_balance(acc.id)->>'balance' is null then blockers:=blockers||'"opening_incomplete"'::jsonb;end if;
 if acc.kind='bank' then
 -- Only the synthetic adapter exists. Real bank closing remains blocked pending a verified adapter.
 if setup->>'mode' is distinct from 'synthetic' then blockers:=blockers||'"real_bank_format_unverified"'::jsonb;
 else
 ok:=false;
 for bank_row in select * from private.finance_bank_batches where account_id=acc.id and date_from=greatest(m,cut) and date_to=(m+interval '1 month'-interval '1 day')::date loop
 if private.finance_bank_batch_view(bank_row)->>'status'='reconciled' then ok:=true;end if;
 end loop;
 if not ok then blockers:=blockers||'"bank_coverage_or_difference"'::jsonb;end if;
 end if;
 end if;
 end loop;
 return jsonb_build_object('blockers',blockers,'actual',act,'budget',private.finance_bp_budget(t,m),'sources',private.finance_bp_sources(t),'bankEvidence',(select coalesce(jsonb_agg((private.finance_bank_batch_view(b)-array['statementRef','distinctRows','duplicateReason','asOf']) order by b.id),'[]') from private.finance_bank_batches b where b.tenant_id=t and b.date_from<m+interval '1 month' and b.date_to>=m),'mode',setup->>'mode','month',m,'periodEnd',(m+interval '1 month')::date,'timeZone','Asia/Tashkent');
end;$$;
create function private.finance_bp_validate(t text,k text,m date,d jsonb) returns void language plpgsql set search_path='' as $$
declare fields text[];line jsonb;seen text[]:=array[]::text[];key text;tx private.finance_transactions%rowtype;begin
 if jsonb_typeof(d) is distinct from 'object' or octet_length(d::text)>65536 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 fields:=case k when 'setup' then array['firstMonth','mode','sourceRef','reason'] when 'department' then array['name','sourceRef'] when 'category' then array['name','sourceRef'] when 'mapping' then array['previousId','transactionId','classification','departmentId','categoryId','sourceRef','reason'] when 'budget' then array['previousId','lines','sourceRef','reason'] when 'close' then array['sourceRef','reason'] when 'reopen' then array['snapshotId','sourceRef','reason','actions'] else null end;
 if fields is null or exists(select 1 from jsonb_object_keys(d) x where not x=any(fields)) or exists(select 1 from unnest(fields) x where not d?x) or jsonb_typeof(d->'sourceRef')<>'string' or length(btrim(d->>'sourceRef')) not between 1 and 100 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if k in ('department','category') then
 if jsonb_typeof(d->'name')<>'string' or length(btrim(d->>'name')) not between 1 and 100 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 elsif jsonb_typeof(d->'reason')<>'string' or length(btrim(d->>'reason')) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if k='setup' then
 if d->>'mode' not in ('synthetic','real') or d->>'firstMonth'!~'^[0-9]{4}-[0-9]{2}-01$' or (d->>'firstMonth')::date<>m or exists(select 1 from private.finance_cutovers where tenant_id=t and date_trunc('month',cutover_date)::date<>m) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 elsif k='mapping' then
 if d->>'previousId' is not null then perform (d->>'previousId')::uuid;end if;
 select * into tx from private.finance_transactions where tenant_id=t and id=(d->>'transactionId')::uuid and kind='expense' and status='posted';
 if not found or date_trunc('month',tx.accounting_date)::date<>m then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if d->>'classification' not in ('operating','excluded') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if d->>'classification'='operating' then
 if not exists(select 1 from private.finance_bp_proposals where tenant_id=t and id=(d->>'categoryId')::uuid and kind='category' and status='approved') or d->>'departmentId' is not null and not exists(select 1 from private.finance_bp_proposals where tenant_id=t and id=(d->>'departmentId')::uuid and kind='department' and status='approved') then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 elsif d->>'categoryId' is not null or d->>'departmentId' is not null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 elsif k='budget' then
 if jsonb_typeof(d->'lines') is distinct from 'array' or jsonb_array_length(d->'lines') not between 1 and 200 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if d->>'previousId' is not null then perform (d->>'previousId')::uuid;end if;
 for line in select value from jsonb_array_elements(d->'lines') loop
 if jsonb_typeof(line)<>'object' or (select count(*) from jsonb_object_keys(line))<>3 or not line?&array['departmentId','categoryId','amount'] or jsonb_typeof(line->'amount')<>'string' or line->>'amount'!~'^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if not exists(select 1 from private.finance_bp_proposals where tenant_id=t and id=(line->>'categoryId')::uuid and kind='category' and status='approved') or line->>'departmentId' is not null and not exists(select 1 from private.finance_bp_proposals where tenant_id=t and id=(line->>'departmentId')::uuid and kind='department' and status='approved') then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 key:=coalesce(line->>'departmentId','unassigned')||':'||(line->>'categoryId');
 if key=any(seen) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;seen:=array_append(seen,key);
 end loop;
 elsif k='reopen' then
 if jsonb_typeof(d->'actions') is distinct from 'array' or jsonb_array_length(d->'actions') not between 1 and 6 or exists(select 1 from jsonb_array_elements_text(d->'actions') a where a not in ('budget','mapping','transactions','arap','reconciliation','opening')) or (select count(distinct a) from jsonb_array_elements_text(d->'actions') a)<>jsonb_array_length(d->'actions') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if not exists(select 1 from private.finance_bp_snapshots where tenant_id=t and month=m and id=(d->>'snapshotId')::uuid) then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 end if;
end;$$;
create function public.finance_budget_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p private.finance_bp_proposals%rowtype;r private.finance_bp_receipts%rowtype;per private.finance_bp_periods%rowtype;
 m date;d jsonb;result jsonb;flight jsonb;current_budget jsonb;prior private.finance_bp_snapshots%rowtype;snap jsonb;sid uuid;allowed text[];begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 if jsonb_typeof(p_payload) is distinct from 'object' or octet_length(p_payload::text)>70000 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 allowed:=case p_action when 'list' then array['month','after'] when 'preview' then array['month'] when 'detail' then array[]::text[] when 'receipt' then array[]::text[] when 'create' then array['kind','month','data'] when 'edit' then array['expectedVersion','data'] when 'submit' then array['expectedVersion'] when 'withdraw' then array['expectedVersion'] when 'reject' then array['expectedVersion','reason'] when 'approve' then array['expectedVersion','sourceVerified'] else null end;
 if allowed is null or exists(select 1 from jsonb_object_keys(p_payload) x where not x=any(allowed)) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_action in ('create','preview','list') then
 if p_payload->>'month'!~'^[0-9]{4}-[0-9]{2}-01$' or p_payload->>'month' is null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;m:=(p_payload->>'month')::date;end if;
 if p_action='list' then
 select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'),'next',case when count(*)=50 then max(x.id::text) else null end) into result from(select q.id,private.finance_bp_view(q) item from private.finance_bp_proposals q where tenant_id=p_tenant and (month=m or kind in ('setup','department','category')) and (not p_payload?'after' or q.id>(p_payload->>'after')::uuid) order by q.id limit 50)x;
 result:=result||jsonb_build_object('mode',(select data->>'mode' from private.finance_bp_proposals where tenant_id=p_tenant and kind='setup' and status='approved' limit 1),'actual',private.finance_bp_actual(p_tenant,m),'budget',private.finance_bp_budget(p_tenant,m),'baseline',(select private.finance_bp_view(x) from private.finance_bp_proposals x where tenant_id=p_tenant and month=m and kind='budget' and status='approved' order by approved_at,id limit 1),
 'period',(select to_jsonb(x)-'tenant_id'||jsonb_build_object('state',case when state='reopened' and deadline<=clock_timestamp() then 'reopen_expired_locked' else state end) from private.finance_bp_periods x where tenant_id=p_tenant and month=m),
 'snapshots',(select coalesce(jsonb_agg(jsonb_build_object('id',x.id,'version',x.version,'digest',x.digest,'closedAt',x.closed_at,'previousId',x.previous_id) order by version),'[]') from private.finance_bp_snapshots x where tenant_id=p_tenant and month=m));
 elsif p_action='preview' then result:=private.finance_bp_preflight(p_tenant,m);
 elsif p_action='detail' then
 select * into p from private.finance_bp_proposals where tenant_id=p_tenant and id=p_id;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 result:=jsonb_build_object('proposal',private.finance_bp_view(p),'review',case when p.kind='mapping' then (select jsonb_build_object('sourceRef',x.source_ref,'date',x.accounting_date,'amount',x.amount::text,'counterparty',x.counterparty,'classification',p.data->>'classification') from private.finance_transactions x where x.tenant_id=p_tenant and x.id=(p.data->>'transactionId')::uuid) when p.kind='close' then case when p.status='approved' then (select snapshot from private.finance_bp_snapshots where tenant_id=p_tenant and proposal_id=p.id) else private.finance_bp_preflight(p_tenant,p.month) end else null end,'snapshots',(select coalesce(jsonb_agg(to_jsonb(s)-'tenant_id' order by version),'[]') from private.finance_bp_snapshots s where s.tenant_id=p_tenant and s.month=p.month),'history',(select coalesce(jsonb_agg(x.item order by x.at),'[]') from(select e.at,jsonb_build_object('action',e.action,'at',e.at,'actorName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p_tenant and user_id=e.actor_id)) item from private.finance_bp_events e where e.tenant_id=p_tenant and proposal_id=p_id order by e.at desc limit 100)x));
 elsif p_action='receipt' then
 select x.result into result from private.finance_bp_receipts x where tenant_id=p_tenant and actor_id=p_actor and key=p_key;if result is null then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 else
 if p_key is null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 select * into r from private.finance_bp_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
 if found then
 if r.action<>p_action or r.target_id is distinct from p_id or r.payload<>p_payload then perform private.finance_error('FINANCE_CONFLICT');end if;result:=r.result;
 else
 if p_action='create' then
 d:=p_payload->'data';perform private.finance_bp_validate(p_tenant,p_payload->>'kind',m,d);
 if p_payload->>'kind' not in ('close','reopen') then perform private.finance_bp_check(p_tenant,m);perform private.finance_bp_scope(p_tenant,m,case when p_payload->>'kind'='mapping' then 'mapping' else 'budget' end);end if;
 insert into private.finance_bp_proposals(tenant_id,kind,month,data,created_by) values(p_tenant,p_payload->>'kind',m,d,p_actor) returning * into p;
 else
 select * into p from private.finance_bp_proposals where tenant_id=p_tenant and id=p_id for update;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if jsonb_typeof(p_payload->'expectedVersion') is distinct from 'number' or p.version<>(p_payload->>'expectedVersion')::integer then perform private.finance_error('FINANCE_CONFLICT');end if;
 m:=p.month;
 if p_action in ('edit','submit','withdraw') and p.created_by<>p_actor then perform private.finance_error('FINANCE_DENIED');end if;
 if p_action in ('approve','reject') and (p.created_by=p_actor or p.submitted_by=p_actor or not exists(select 1 from public.user_tenants where tenant_id=p_tenant and user_id=p_actor and status='active' and role in ('leader','company_admin'))) then perform private.finance_error('FINANCE_DENIED');end if;
 if p_action='edit' then
 if p.status<>'draft' then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p.kind not in ('close','reopen') then perform private.finance_bp_check(p_tenant,m);
 perform private.finance_bp_scope(p_tenant,m,case when p.kind='mapping' then 'mapping' else 'budget' end);end if;
 perform private.finance_bp_validate(p_tenant,p.kind,m,p_payload->'data');
 update private.finance_bp_proposals set data=p_payload->'data',version=version+1 where id=p.id returning * into p;
 elsif p_action='submit' then
 if p.status<>'draft' then perform private.finance_error('FINANCE_CONFLICT');end if;
 perform private.finance_bp_validate(p_tenant,p.kind,m,p.data);
 if p.kind='close' then
 select * into per from private.finance_bp_periods where tenant_id=p_tenant and month=m;
 if per.state in ('closed','close_requested') then perform private.finance_error('FINANCE_CONFLICT');end if;
 flight:=private.finance_bp_preflight(p_tenant,m);if jsonb_array_length(flight->'blockers')>0 then perform private.finance_error('FINANCE_CLOSE_BLOCKED');end if;
 p.data:=p.data||jsonb_build_object('sources',flight->'sources');
 insert into private.finance_bp_periods(tenant_id,month,state,request_id) values(p_tenant,m,'close_requested',p.id) on conflict(tenant_id,month) do update set state='close_requested',request_id=p.id,deadline=null,generation=finance_bp_periods.generation+1;
 insert into private.finance_locked_periods values(p_tenant,m) on conflict do nothing;
 elsif p.kind='reopen' then
 if not exists(select 1 from private.finance_bp_periods where tenant_id=p_tenant and month=m and (state='closed' or state='reopened' and deadline<=clock_timestamp())) then perform private.finance_error('FINANCE_CONFLICT');end if;
 else perform private.finance_bp_check(p_tenant,m);perform private.finance_bp_scope(p_tenant,m,case when p.kind='mapping' then 'mapping' else 'budget' end);end if;
 update private.finance_bp_proposals set status='submitted',submitted_by=p_actor,data=p.data,version=version+1 where id=p.id returning * into p;
 elsif p_action in ('withdraw','reject') then
 if p.status not in ('draft','submitted') or p_action='reject' and p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p_action='reject' and length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p.kind='close' and p.status='submitted' then
 -- Returning an interrupted reclose to an expired locked window must never unlock it.
 delete from private.finance_bp_periods where tenant_id=p_tenant and month=m and request_id=p.id;
 delete from private.finance_locked_periods where tenant_id=p_tenant and month=m;
 if exists(select 1 from private.finance_bp_snapshots where tenant_id=p_tenant and month=m) then
 insert into private.finance_bp_periods(tenant_id,month,state,request_id,deadline) values(p_tenant,m,'reopened',p.id,clock_timestamp());
 end if;
 end if;
 update private.finance_bp_proposals set status=case p_action when 'withdraw' then 'withdrawn' else 'rejected' end,version=version+1 where id=p.id returning * into p;
 elsif p_action='approve' then
 if p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED');end if;
 -- Every kind except close has exactly its original validated fields.
 if p.kind<>'close' then perform private.finance_bp_validate(p_tenant,p.kind,m,p.data);end if;
 if p.kind not in ('close','reopen') then perform private.finance_bp_check(p_tenant,m);perform private.finance_bp_scope(p_tenant,m,case when p.kind='mapping' then 'mapping' else 'budget' end);end if;
 if p.kind='setup' and exists(select 1 from private.finance_bp_proposals where tenant_id=p_tenant and kind='setup' and status='approved') then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p.kind in ('department','category') and exists(select 1 from private.finance_bp_proposals where tenant_id=p_tenant and kind=p.kind and status='approved' and lower(btrim(data->>'name'))=lower(btrim(p.data->>'name'))) then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p.kind='mapping' then
 select private.finance_bp_view(q) into current_budget from private.finance_bp_proposals q where tenant_id=p_tenant and kind='mapping' and status='approved' and data->>'transactionId'=p.data->>'transactionId' order by approved_at desc,id desc limit 1;
 if current_budget->>'id' is distinct from p.data->>'previousId' then perform private.finance_error('FINANCE_CONFLICT');end if;
 -- Mapping revisions affect the original and every linked reversal projection; all affected periods need permission.
 perform private.finance_bp_check(p_tenant,x.accounting_date) from private.finance_transactions x where x.tenant_id=p_tenant and x.original_id=(p.data->>'transactionId')::uuid and x.status='posted';
 perform private.finance_bp_scope(p_tenant,x.accounting_date,'mapping') from private.finance_transactions x where x.tenant_id=p_tenant and x.original_id=(p.data->>'transactionId')::uuid and x.status='posted';
 elsif p.kind='budget' then
 current_budget:=private.finance_bp_budget(p_tenant,m);
 if current_budget->>'id' is distinct from p.data->>'previousId' then perform private.finance_error('FINANCE_CONFLICT');end if;
 elsif p.kind='close' then
 select * into per from private.finance_bp_periods where tenant_id=p_tenant and month=m;
 if per.state is distinct from 'close_requested' or per.request_id<>p.id then perform private.finance_error('FINANCE_CONFLICT');end if;
 flight:=private.finance_bp_preflight(p_tenant,m);
 if jsonb_array_length(flight->'blockers')>0 then perform private.finance_error('FINANCE_CLOSE_BLOCKED');end if;
 if flight->'sources'<>p.data->'sources' then perform private.finance_error('FINANCE_CONFLICT');end if;
 select * into prior from private.finance_bp_snapshots where tenant_id=p_tenant and month=m order by version desc limit 1;
 snap:=flight||jsonb_build_object('knowledgeAsOf',clock_timestamp(),'policyVersion','BP-D01-08-v1','accounts',(select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'name',a.name,'kind',a.kind,'opening',to_jsonb(i),'effects',(select coalesce(sum(delta),0)::text from private.finance_transaction_effects e where e.account_id=a.id and e.accounting_date<m+interval '1 month'),'latestOpeningCorrection',(select to_jsonb(c) from private.finance_balance_effects c where c.account_id=a.id order by account_version desc limit 1)) order by a.id),'[]') from private.finance_accounts a left join private.finance_initial_balances i on i.account_id=a.id where a.tenant_id=p_tenant and i.cutover_date<m+interval '1 month'),
 'obligations',(select coalesce(jsonb_agg(private.finance_obligation_view(o.id,(m+interval '1 month'-interval '1 day')::date) order by o.id),'[]') from private.finance_obligations o where tenant_id=p_tenant and effective_date<m+interval '1 month'));
 insert into private.finance_bp_snapshots(tenant_id,month,version,previous_id,proposal_id,snapshot,digest,approved_by) values(p_tenant,m,coalesce(prior.version,0)+1,prior.id,p.id,snap,encode(sha256(convert_to(snap::text,'UTF8')),'hex'),p_actor) returning id into sid;
 update private.finance_bp_periods set state='closed',generation=generation+1 where tenant_id=p_tenant and month=m;
 elsif p.kind='reopen' then
 select * into per from private.finance_bp_periods where tenant_id=p_tenant and month=m;
 select * into prior from private.finance_bp_snapshots where tenant_id=p_tenant and month=m order by version desc limit 1;
 if per.state not in ('closed','reopened') or per.state is null or per.state='reopened' and per.deadline>clock_timestamp() or prior.id::text is distinct from p.data->>'snapshotId' or exists(select 1 from private.finance_bp_periods where tenant_id=p_tenant and month>m and state in ('closed','close_requested','reopened')) then perform private.finance_error('FINANCE_CONFLICT');end if;
 update private.finance_bp_periods set state='reopened',request_id=p.id,deadline=clock_timestamp()+interval '24 hours',generation=generation+1 where tenant_id=p_tenant and month=m;
 delete from private.finance_locked_periods where tenant_id=p_tenant and month=m;
 end if;
 update private.finance_bp_proposals set status='approved',approved_by=p_actor,approved_at=clock_timestamp(),version=version+1 where id=p.id returning * into p;
 else perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 end if;
 result:=jsonb_build_object('id',p.id,'version',p.version);
 insert into private.finance_bp_receipts values(p_tenant,p_actor,p_key,p_action,p_id,p_payload,result);
 end if;
 end if;
 -- Session/factor can expire while a statement is waiting for locks.
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 insert into private.finance_bp_events(tenant_id,proposal_id,actor_id,session_id,action,trace_id) values(p_tenant,coalesce(p.id,p_id),p_actor,p_session,p_action,p_trace);
 return jsonb_build_object('contractVersion','finance-budget-v1','tenantId',p_tenant,'data',result);
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation or numeric_value_out_of_range then perform private.finance_error('FINANCE_INVALID_INPUT');
end;$$;
revoke all on function public.finance_budget_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_budget_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;

alter function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_accounts_command_bp_v1;
revoke all on function private.finance_accounts_command_bp_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_accounts_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;d date;obj jsonb;begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,false);
 if not exists(select 1 from private.finance_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key) then
 if p_action in ('opening','submit','approve','correction','correction-approve') then
 select coalesce((p_payload->>'cutoverDate')::date,(select cutover_date from private.finance_initial_balances where tenant_id=p_tenant and account_id=p_id),(select min(cutover_date) from private.finance_openings where tenant_id=p_tenant and account_id=p_id)) into d;
 perform private.finance_bp_scope(p_tenant,x.month,'opening') from private.finance_bp_periods x where x.tenant_id=p_tenant and x.month>=date_trunc('month',d)::date;
 if exists(select 1 from private.finance_locked_periods where tenant_id=p_tenant and month>=date_trunc('month',d)::date) or exists(select 1 from private.finance_bp_periods x where tenant_id=p_tenant and month>=date_trunc('month',d)::date and private.finance_bp_locked(p_tenant,month)) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 end if;
 end if;
 result:=private.finance_accounts_command_bp_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 return result;
end;$$;
revoke all on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;

alter function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_transactions_command_bp_v1;
revoke all on function private.finance_transactions_command_bp_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_transactions_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;d date;obj jsonb;begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,false);
 if not exists(select 1 from private.finance_transaction_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key) then
 if p_action in ('create','edit','submit','approve','reverse') then
 perform private.finance_bp_check(p_tenant,coalesce((p_payload->>'accountingDate')::date,private.finance_arap_day()));
 perform private.finance_bp_scope(p_tenant,coalesce((p_payload->>'accountingDate')::date,private.finance_arap_day()),'transactions');
 perform private.finance_bp_scope(p_tenant,x.accounting_date,'transactions') from private.finance_transactions x where x.tenant_id=p_tenant and (x.id=p_id or x.id=(select original_id from private.finance_transactions where id=p_id and tenant_id=p_tenant));
 perform private.finance_bp_check(p_tenant,x.accounting_date) from private.finance_transactions x where x.tenant_id=p_tenant and (x.id=p_id or x.id=(select original_id from private.finance_transactions where id=p_id and tenant_id=p_tenant));
 end if;
 end if;
 result:=private.finance_transactions_command_bp_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 return result;
end;$$;
revoke all on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;

alter function public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_arap_command_bp_v1;
revoke all on function private.finance_arap_command_bp_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_arap_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;d date;obj jsonb;begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,false);
 if not exists(select 1 from private.finance_arap_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key) then
 if p_action in ('create','edit','submit','approve') then
 perform private.finance_bp_scope(p_tenant,private.finance_arap_day(),'arap');
 perform private.finance_bp_check(p_tenant,private.finance_arap_day());
 select coalesce(p_payload->'data',(select data from private.finance_arap_proposals where id=p_id and tenant_id=p_tenant)) into obj;
 if obj?'allocationId' then select to_jsonb(a) into obj from private.finance_allocations a where a.tenant_id=p_tenant and a.id=(obj->>'allocationId')::uuid;end if;
 perform private.finance_bp_scope(p_tenant,x.effective_date,'arap') from private.finance_obligations x where x.tenant_id=p_tenant and x.id=coalesce(obj->>'invoiceId',obj->>'invoice_id')::uuid;
 perform private.finance_bp_check(p_tenant,x.effective_date) from private.finance_obligations x where x.tenant_id=p_tenant and (x.id=coalesce(obj->>'invoiceId',obj->>'invoice_id')::uuid);
 perform private.finance_bp_scope(p_tenant,x.accounting_date,'arap') from private.finance_transactions x where x.tenant_id=p_tenant and x.id=coalesce(obj->>'paymentId',obj->>'payment_id')::uuid;
 perform private.finance_bp_check(p_tenant,x.accounting_date) from private.finance_transactions x where x.tenant_id=p_tenant and x.id=coalesce(obj->>'paymentId',obj->>'payment_id')::uuid;
 if obj?'effective_date' then perform private.finance_bp_scope(p_tenant,(obj->>'effective_date')::date,'arap');perform private.finance_bp_check(p_tenant,(obj->>'effective_date')::date);end if;
 end if;
 end if;
 result:=private.finance_arap_command_bp_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 return result;
end;$$;
revoke all on function public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;

alter function public.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_reconciliation_command_bp_v1;
revoke all on function private.finance_reconciliation_command_bp_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_reconciliation_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;d date;obj jsonb;begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,false);
 if not exists(select 1 from private.finance_bank_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key) then
 if p_action in ('submit','approve','match','unmatch') then
 select coalesce((p_payload->>'batchId')::uuid,(select batch_id from private.finance_bank_proposals where tenant_id=p_tenant and id=p_id),(select batch_id from private.finance_bank_matches where tenant_id=p_tenant and id=(p_payload->>'matchId')::uuid)) into target;
 perform private.finance_bp_check(p_tenant,private.finance_arap_day());
 perform private.finance_bp_scope(p_tenant,private.finance_arap_day(),'reconciliation');
 for d in select generate_series(date_trunc('month',b.date_from),date_trunc('month',b.date_to),interval '1 month')::date from private.finance_bank_batches b where b.id=target and b.tenant_id=p_tenant loop perform private.finance_bp_check(p_tenant,d);perform private.finance_bp_scope(p_tenant,d,'reconciliation');end loop;
 end if;
 end if;
 result:=private.finance_reconciliation_command_bp_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 return result;
end;$$;
revoke all on function public.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
do $$declare f regprocedure;begin for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='private' and p.proname like 'finance_bp_%' loop execute format('revoke all on function %s from public,anon,authenticated,service_role',f);end loop;end;$$;
notify pgrst,'reload schema';
commit;

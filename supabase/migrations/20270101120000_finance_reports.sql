begin;
-- Read projections only: never post ledger effects or rewrite approved close evidence.
create table private.finance_report_runs (
 id uuid primary key default gen_random_uuid(),tenant_id text not null references public.tenants(id),actor_id uuid not null,
 created_at timestamptz not null default clock_timestamp(),expires_at timestamptz not null default clock_timestamp()+interval '5 minutes',
 scope jsonb not null,projection jsonb not null,watermark jsonb not null,
 check(octet_length(projection::text)<=5242880)
);
create table private.finance_report_events (
 id uuid primary key default gen_random_uuid(),tenant_id text not null,actor_id uuid not null,session_id uuid not null,
 run_id uuid not null references private.finance_report_runs(id),action text not null check(action in ('generate','read','export','download')),
 trace_id uuid not null,at timestamptz not null default clock_timestamp()
);
do $$declare t text;begin
 foreach t in array array['finance_report_runs','finance_report_events'] loop
 execute format('alter table private.%I enable row level security',t);
 execute format('alter table private.%I force row level security',t);
 execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 execute format('create trigger immutable before update or delete on private.%I for each row execute function private.audit_append_only()',t);
 end loop;
end$$;
-- Read/export assurance deliberately does not grant accountant approval privileges.
create function private.finance_report_mfa(a uuid,s uuid) returns void language plpgsql set search_path='' as $$
declare assurance text;factor uuid;last_mfa timestamptz;begin
 select aal::text,factor_id into assurance,factor from auth.sessions where id=s and user_id=a for share;
 select updated_at into last_mfa from auth.mfa_amr_claims where session_id=s and authentication_method='totp' for share;
 perform 1 from auth.mfa_factors where id=factor and user_id=a and factor_type='totp' and status='verified' for share;
 if not found or assurance is distinct from 'aal2' or last_mfa is null or last_mfa<clock_timestamp()-interval '300 seconds' or last_mfa>clock_timestamp()+interval '30 seconds' then perform private.finance_error('MFA_STEP_UP_REQUIRED');end if;
end$$;
create function private.finance_report_metric(k text,v numeric,complete boolean default true,reason text default null) returns jsonb language sql immutable set search_path='' as $$
 select jsonb_build_object('key',k,'value',v::text,'state',case when v is null then 'unavailable' when complete then 'complete' else 'partial' end,'reason',reason)
$$;
-- SQL ->> casts preserve exact decimal text from legacy numeric JSON snapshots.
create function private.finance_report_project(t text,m date,k text,f jsonb,sid uuid default null) returns jsonb language plpgsql set search_path='' as $$
declare
 snap private.finance_bp_snapshots%rowtype;per private.finance_bp_periods%rowtype;cut date;setup jsonb;mode text;
 rows jsonb:='[]';metrics jsonb:='[]';hist jsonb:='[]';x jsonb;a record;part jsonb;act jsonb;bud jsonb;base jsonb;
 opening numeric;balance numeric;incoming numeric;outgoing numeric;movement numeric;basis numeric;
 total numeric:=0;other numeric:=0;third numeric:=0;baseline numeric:=0;bad integer:=0;n integer:=0;
 d date;until_date date;is_snapshot boolean:=false;period_state text;data_source text;complete boolean:=true;why text;
 dept text;cat text;plan numeric;actual numeric;line_total numeric;state text;comparison jsonb;previous_snapshot jsonb;current_value numeric;previous_value numeric;receipts numeric:=0;payments numeric:=0;
begin
 if k is null or k not in ('accounts','cash','arap','budget','bank','history','queue') or m is null or extract(day from m)<>1 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 select cutover_date into cut from private.finance_cutovers where tenant_id=t;
 select data into setup from private.finance_bp_proposals where tenant_id=t and kind='setup' and status='approved' limit 1;
 select * into per from private.finance_bp_periods where tenant_id=t and month=m;
 period_state:=case when per.state='reopened' and per.deadline<=clock_timestamp() then 'reopen_expired_locked' else coalesce(per.state,'open') end;
 if sid is not null then
 select * into snap from private.finance_bp_snapshots where id=sid and tenant_id=t and month=m;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 is_snapshot:=true;
 elsif period_state='closed' and k not in ('queue','history') then
 select * into snap from private.finance_bp_snapshots where tenant_id=t and month=m order by version desc limit 1;
 if not found then perform private.finance_error('FINANCE_UNAVAILABLE');end if;is_snapshot:=true;
 end if;
 if is_snapshot and k in ('queue','history') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 mode:=case when is_snapshot then snap.snapshot->>'mode' else setup->>'mode' end;
 data_source:=case when is_snapshot then 'approved_snapshot' else 'current_knowledge' end;
 d:=least((m+interval '1 month'-interval '1 day')::date,private.finance_arap_day());until_date:=d+1;
 if k='queue' then
 -- A current queue, never represented as historical monthly approvals.
 rows:=(select coalesce(jsonb_agg(jsonb_build_object('sourceId',id,'label',label,'state','submitted','date',null,'amount',null,'module',module) order by module,id),'[]') from (
 select id,'opening' label,'accounts' module from private.finance_openings where tenant_id=t and status='submitted'
 union all select id,kind,'accounts' from private.finance_corrections where tenant_id=t and status='submitted'
 union all select id,kind,'transactions' from private.finance_transactions where tenant_id=t and status='submitted'
 union all select id,kind,'arap' from private.finance_arap_proposals where tenant_id=t and status='submitted'
 union all select id,kind,'bank' from private.finance_bank_proposals where tenant_id=t and status='submitted'
 union all select id,kind,'budget' from private.finance_bp_proposals where tenant_id=t and status='submitted')q);
 metrics:=jsonb_build_array(private.finance_report_metric('pending',jsonb_array_length(rows)));
 data_source:='current_queue';
 elsif k='history' then
 rows:=(select coalesce(jsonb_agg(jsonb_build_object('sourceId',s.id,'label','v'||version::text,'state','closed','date',s.closed_at::date,'amount',null,'version',version,'closedAt',s.closed_at,'checkerName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=t and user_id=s.approved_by)) order by version),'[]') from private.finance_bp_snapshots s where tenant_id=t and month=m);
 metrics:=jsonb_build_array(private.finance_report_metric('versions',jsonb_array_length(rows)));
 elsif not is_snapshot and (cut is null or m<date_trunc('month',cut)::date or m>date_trunc('month',private.finance_arap_day())::date) then
 why:=case when cut is null then 'source_not_initialized' when m>date_trunc('month',private.finance_arap_day())::date then 'period_not_started' else 'before_cutover' end;
 complete:=false;metrics:=jsonb_build_array(private.finance_report_metric('total',null,false,why));
 elsif is_snapshot and (k='accounts' and jsonb_typeof(snap.snapshot->'accounts') is distinct from 'array' or k='arap' and jsonb_typeof(snap.snapshot->'obligations') is distinct from 'array' or k='budget' and jsonb_typeof(snap.snapshot->'actual') is distinct from 'object' or k='bank' and jsonb_typeof(snap.snapshot->'bankEvidence') is distinct from 'array') then
 complete:=false;why:='snapshot_metric_not_captured';metrics:=jsonb_build_array(private.finance_report_metric('total',null,false,why));
 elsif k='accounts' then
 if is_snapshot then
 for x in select value from jsonb_array_elements(snap.snapshot->'accounts') loop
 if f?'accountId' and x->>'id'<>f->>'accountId' then continue;end if;
 opening:=case when x->'latestOpeningCorrection' is null or x->'latestOpeningCorrection'='null'::jsonb then (x->'opening'->>'amount')::numeric else (x->'latestOpeningCorrection'->>'amount')::numeric end;
 balance:=opening+(x->>'effects')::numeric;
 if balance is null then bad:=bad+1;end if;total:=total+coalesce(balance,0);
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',x->>'id','label',x->>'name','state',case when balance is null then 'unavailable' else 'complete' end,'amount',balance::text,'opening',null,'incoming',null,'outgoing',null,'reason','snapshot_metric_not_captured','basis',opening::text,'date',d));
 end loop;
 else
 for a in select ac.*,i.amount initial,i.cutover_date,co.id correction_id,co.amount correction from private.finance_accounts ac
 left join private.finance_initial_balances i on i.account_id=ac.id
 left join lateral(select e.id,e.amount from private.finance_balance_effects e where e.account_id=ac.id order by account_version desc limit 1)co on true
 where ac.tenant_id=t and (not f?'accountId' or ac.id=(f->>'accountId')::uuid) and (ac.created_at<(until_date::timestamp at time zone 'Asia/Tashkent') or i.cutover_date<until_date or exists(select 1 from private.finance_transaction_effects fx where fx.account_id=ac.id and fx.accounting_date<until_date)) order by ac.id loop
 basis:=case when a.correction_id is null then a.initial else a.correction end;
 if a.currency<>'UZS' or a.cutover_date>=until_date then basis:=null;end if;
 select coalesce(sum(e.delta) filter(where e.accounting_date<m),0),coalesce(sum(e.delta) filter(where e.delta>0 and e.accounting_date>=m),0),coalesce(-sum(e.delta) filter(where e.delta<0 and e.accounting_date>=m),0) into movement,incoming,outgoing from private.finance_transaction_effects e join private.finance_transactions tx on tx.id=e.transaction_id and tx.status='posted' where e.account_id=a.id and e.accounting_date<until_date;
 opening:=basis+movement;balance:=opening+incoming-outgoing;
 if balance is null then bad:=bad+1;end if;total:=total+coalesce(balance,0);
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',a.id,'label',a.name,'state',a.status,'amount',balance::text,'opening',opening::text,'incoming',incoming::text,'outgoing',outgoing::text,'basis',basis::text,'date',d,'reason',case when balance is null then 'opening_incomplete' else null end));
 end loop;
 end if;
 n:=jsonb_array_length(rows);complete:=n>0 and bad=0;
 metrics:=jsonb_build_array(private.finance_report_metric('balance',case when n>0 then total end,complete,case when n=0 then 'source_not_initialized' when bad>0 then 'opening_incomplete' end));
 elsif k='cash' then
 if is_snapshot then complete:=false;metrics:=jsonb_build_array(private.finance_report_metric('net',null,false,'snapshot_metric_not_captured'));
 else
 for a in select e.id,e.delta,e.accounting_date,ac.name,tx.id transaction_id,tx.kind,orig.kind original_kind from private.finance_transaction_effects e join private.finance_accounts ac on ac.id=e.account_id
 join private.finance_transactions tx on tx.id=e.transaction_id and tx.tenant_id=e.tenant_id and tx.status='posted'
 join private.finance_transactions orig on orig.id=coalesce(tx.original_id,tx.id)
 where e.tenant_id=t and e.accounting_date>=greatest(m,cut) and e.accounting_date<until_date and (not f?'accountId' or e.account_id=(f->>'accountId')::uuid) order by e.accounting_date,e.id loop
 state:=case when a.original_kind='transfer' then 'transfer' when a.kind='reversal' then 'reversal' else a.kind end;
 if a.original_kind='income' then receipts:=receipts+a.delta;elsif a.original_kind='expense' then payments:=payments-a.delta;end if;
 if state='transfer' then third:=third+a.delta;else total:=total+a.delta;if a.delta>0 then other:=other+a.delta;else baseline:=baseline-a.delta;end if;end if;
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',a.transaction_id,'effectId',a.id,'label',a.name,'date',a.accounting_date,'state',state,'amount',a.delta::text,'originalKind',a.original_kind));
 end loop;
 metrics:=jsonb_build_array(private.finance_report_metric('incoming',other),private.finance_report_metric('outgoing',baseline),private.finance_report_metric('net',total),private.finance_report_metric('transferNet',third),private.finance_report_metric('netReceipts',receipts),private.finance_report_metric('netPayments',payments));
 end if;
 elsif k='arap' then
 part:=case when is_snapshot then snap.snapshot->'obligations' else (select coalesce(jsonb_agg(private.finance_obligation_view(o.id,d) order by o.id),'[]') from private.finance_obligations o where tenant_id=t and effective_date<=d) end;
 for x in select value from jsonb_array_elements(part) loop
 if f?'partyId' and x->>'partyId'<>f->>'partyId' then continue;end if;
 balance:=(x->>'open')::numeric;if x->>'side'='ar' then total:=total+balance;else other:=other+balance;end if;
 if (x->>'overdue')::boolean then third:=third+balance;end if;
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',x->>'id','label',x->>'partyName','state',x->>'status','date',x->>'dueDate','amount',x->>'open','original',x->>'amount','allocated',x->>'allocated','side',x->>'side','aging',x->>'aging','rowKind','obligation','partyId',x->>'partyId'));
 end loop;
 metrics:=jsonb_build_array(private.finance_report_metric('receivable',total),private.finance_report_metric('payable',other),private.finance_report_metric('overdue',third));
 if not is_snapshot then
 total:=0;
 for x in select private.finance_payment_view(tx.id,d) from private.finance_transactions tx where tenant_id=t and status='posted' and kind in ('income','expense') and accounting_date<=d loop
 if x is null or f?'partyId' and x->>'partyId' is distinct from f->>'partyId' then continue;end if;
 total:=total+(x->>'available')::numeric;if x->>'kind'='income' then receipts:=receipts+(x->>'available')::numeric;else payments:=payments+(x->>'available')::numeric;end if;
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',x->>'id','label',x->>'counterpartyLabel','state',coalesce(x->>'classification','unclassified'),'date',x->>'accountingDate','amount',x->>'available','allocated',x->>'allocated','rowKind','payment','partyId',x->>'partyId'));
 end loop;
 metrics:=metrics||jsonb_build_array(private.finance_report_metric('unallocated',total),private.finance_report_metric('unallocatedReceipts',receipts),private.finance_report_metric('unallocatedPayments',payments));
 else metrics:=metrics||jsonb_build_array(private.finance_report_metric('unallocated',null,false,'snapshot_metric_not_captured'));end if;
 elsif k='budget' then
 act:=case when is_snapshot then snap.snapshot->'actual' else private.finance_bp_actual(t,m) end;
 bud:=case when is_snapshot then snap.snapshot->'budget' else private.finance_bp_budget(t,m) end;
 base:=case when is_snapshot then null else (select private.finance_bp_view(p) from private.finance_bp_proposals p where tenant_id=t and month=m and kind='budget' and status='approved' order by approved_at,id limit 1) end;
 complete:=coalesce((act->>'complete')::boolean,false);why:=case when not complete then 'classification_incomplete' when bud is null or bud='null'::jsonb then 'budget_missing' end;
 -- Full outer join includes reviewed actual that has no planned budget line.
 for a in with plans as(select value->>'departmentId' department,value->>'categoryId' category,(value->>'amount')::numeric plan from jsonb_array_elements(bud->'data'->'lines')),
 actuals as(select value->>'departmentId' department,value->>'categoryId' category,(value->>'actual')::numeric actual from jsonb_array_elements(act->'lines'))
 select coalesce(p.department,q.department) department,coalesce(p.category,q.category) category,coalesce(p.plan,0) plan,coalesce(q.actual,0) actual from plans p full join actuals q on p.department is not distinct from q.department and p.category=q.category loop
 if f?'departmentId' and a.department is distinct from f->>'departmentId' or f?'categoryId' and a.category<>f->>'categoryId' then continue;end if;
 total:=total+a.plan;other:=other+a.actual;
 select data->>'name' into cat from private.finance_bp_proposals where tenant_id=t and id=a.category::uuid and kind='category' and status='approved';
 select data->>'name' into dept from private.finance_bp_proposals where tenant_id=t and id=a.department::uuid and kind='department' and status='approved';
 -- Historical missing dimension labels stay missing rather than substitute live names.
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',coalesce(a.department,'company')||':'||a.category,'categoryId',a.category,'departmentId',a.department,'label',case when is_snapshot then null else cat end,'department',case when is_snapshot then null else dept end,'state',case when complete then 'complete' else 'partial' end,'date',m,'amount',a.actual::text,'plan',case when bud is null or bud='null'::jsonb then null else a.plan::text end,'remaining',case when complete and bud is not null and bud<>'null'::jsonb then (a.plan-a.actual)::text end,'overspend',case when complete and bud is not null and bud<>'null'::jsonb then greatest(a.actual-a.plan,0)::text end));
 end loop;
 if base is not null then select coalesce(sum((value->>'amount')::numeric),0) into baseline from jsonb_array_elements(base->'data'->'lines') where (not f?'departmentId' or value->>'departmentId'=f->>'departmentId') and (not f?'categoryId' or value->>'categoryId'=f->>'categoryId');end if;
 metrics:=jsonb_build_array(private.finance_report_metric('plan',case when bud is not null and bud<>'null'::jsonb then total end,true,why),private.finance_report_metric('actual',other,complete,why),private.finance_report_metric('remaining',case when complete and bud is not null and bud<>'null'::jsonb then total-other end,complete,why),private.finance_report_metric('baseline',case when base is not null then baseline end,true,case when is_snapshot then 'snapshot_metric_not_captured' else why end),private.finance_report_metric('unclassifiedCount',(act->>'unclassified')::numeric,complete),private.finance_report_metric('excludedCount',(act->>'excluded')::numeric),private.finance_report_metric('usagePercent',case when complete and total<>0 and bud is not null then round(other/total*100,2) end,complete,case when total=0 then 'zero_denominator' else why end));
 elsif k='bank' then
 part:=case when is_snapshot then snap.snapshot->'bankEvidence' else (select coalesce(jsonb_agg(private.finance_bank_batch_view(b) order by id),'[]') from private.finance_bank_batches b where tenant_id=t and date_from<until_date and date_to>=m) end;
 for x in select value from jsonb_array_elements(part) loop
 if f?'accountId' and x->>'accountId'<>f->>'accountId' then continue;end if;
 if x->>'status'<>'reconciled' then bad:=bad+1;end if;
 rows:=rows||jsonb_build_array(jsonb_build_object('sourceId',x->>'id','label',x->>'bank','state',x->>'status','date',x->>'dateTo','from',x->>'dateFrom','amount',x->>'difference','openingDifference',((x->>'opening')::numeric-(x->>'registerOpening')::numeric)::text,'unmatchedLines',x->'unmatchedLines','unmatchedEffects',x->'unmatchedEffects','overlap',x->'overlappingBatches','coverage',case when (x->>'dateFrom')::date=greatest(m,cut) and (x->>'dateTo')::date=(m+interval '1 month'-interval '1 day')::date then 'full' else 'partial' end));
 end loop;
 complete:=jsonb_array_length(rows)>0 and bad=0 and not exists(select 1 from jsonb_array_elements(rows) r where r->>'coverage'<>'full');
 metrics:=jsonb_build_array(private.finance_report_metric('batches',jsonb_array_length(rows),complete,case when not complete then 'bank_coverage_or_difference' end),private.finance_report_metric('unmatched',coalesce((select sum((r->>'unmatchedLines')::numeric+(r->>'unmatchedEffects')::numeric) from jsonb_array_elements(rows)r),0),complete));
 end if;
 if jsonb_array_length(rows)>10000 then perform private.finance_error('FINANCE_REPORT_LIMIT');end if;
 select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'version',version,'closedAt',closed_at) order by version),'[]') into hist from private.finance_bp_snapshots s where tenant_id=t and month=m;
 -- Comparison is opt-in only when captured definitions and scopes can be proven identical.
 comparison:=jsonb_build_object('state','unavailable','reason','comparable_closed_periods_required','absolute',null,'percent',null);
 if is_snapshot and k='budget' and period_state='closed' and complete and f='{}'::jsonb and snap.snapshot->>'policyVersion'='BP-D01-08-v1' then
 select s.snapshot into previous_snapshot from private.finance_bp_snapshots s join private.finance_bp_periods p on p.tenant_id=s.tenant_id and p.month=s.month and p.state='closed' where s.tenant_id=t and s.month=(m-interval '1 month')::date order by s.version desc limit 1;
 if previous_snapshot->>'policyVersion'=snap.snapshot->>'policyVersion' and previous_snapshot->>'mode'=snap.snapshot->>'mode' and previous_snapshot->'actual'->>'complete'='true' and previous_snapshot->'actual'->>'calculationVersion'='BP-v1' and act->>'calculationVersion'='BP-v1' and previous_snapshot->'actual'->>'currency'='UZS' and act->>'currency'='UZS' and previous_snapshot->'actual'->>'timeZone'='Asia/Tashkent' and act->>'timeZone'='Asia/Tashkent' and previous_snapshot->'budget' is not null and previous_snapshot->'budget'<>'null'::jsonb and bud is not null and bud<>'null'::jsonb then
 current_value:=(act->>'included')::numeric;previous_value:=(previous_snapshot->'actual'->>'included')::numeric;
 comparison:=jsonb_build_object('state','complete','metric','actual','reason',case when previous_value=0 then 'zero_denominator' end,'absolute',(current_value-previous_value)::text,'percent',case when previous_value<>0 then round((current_value-previous_value)/abs(previous_value)*100,2)::text end);
 end if;
 end if;

 return jsonb_build_object('kind',k,'month',m,'knowledgeAsOf',case when is_snapshot then snap.snapshot->>'knowledgeAsOf' else clock_timestamp()::text end,'through',case when k='queue' then private.finance_arap_day() else d end,'currency','UZS','timeZone','Asia/Tashkent','calculationVersion','RP-v1','source',data_source,'periodState',period_state,'mode',coalesce(mode,'unverified'),'readiness','external_validation_pending','complete',complete,'reason',why,'snapshotId',snap.id,'snapshotVersion',snap.version,'closedAt',snap.closed_at,'metrics',metrics,'rows',rows,'snapshots',hist,'comparison',comparison);
end$$;
create function private.finance_report_watermark(t text) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('sources',private.finance_bp_sources(t),'readDate',private.finance_arap_day(),'periods',(select coalesce(jsonb_agg(to_jsonb(p)||jsonb_build_object('expired',p.state='reopened' and p.deadline<=clock_timestamp()) order by month),'[]') from private.finance_bp_periods p where tenant_id=t),'snapshots',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'digest',digest) order by month,version),'[]') from private.finance_bp_snapshots where tenant_id=t),'cutover',(select cutover_date from private.finance_cutovers where tenant_id=t))
$$;
create function public.finance_reports_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare r private.finance_report_runs%rowtype;result jsonb;scope jsonb;m date;f jsonb;sid uuid;offset_value integer;mark jsonb;begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,false);
 if p_action not in ('generate','read','export','download') or jsonb_typeof(p_payload) is distinct from 'object' or octet_length(p_payload::text)>2048 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_action in ('export','download') then perform private.finance_report_mfa(p_actor,p_session);end if;
 if p_action='generate' then
 if exists(select 1 from jsonb_object_keys(p_payload) k where k not in ('month','kind','filters','snapshotId')) or p_payload->>'month' is null or p_payload->>'month'!~'^[0-9]{4}-[0-9]{2}-01$' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 m:=(p_payload->>'month')::date;f:=coalesce(p_payload->'filters','{}');
 if jsonb_typeof(f)<>'object' or exists(select 1 from jsonb_each_text(f) where key not in ('accountId','partyId','departmentId','categoryId') or value is null or value!~'^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$') then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if f?'accountId' and p_payload->>'kind' not in ('accounts','cash','bank') or f?'partyId' and p_payload->>'kind'<>'arap' or (f?'departmentId' or f?'categoryId') and p_payload->>'kind'<>'budget' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if f?'accountId' and not exists(select 1 from private.finance_accounts where tenant_id=p_tenant and id=(f->>'accountId')::uuid) or f?'partyId' and not exists(select 1 from private.finance_counterparties where tenant_id=p_tenant and id=(f->>'partyId')::uuid) or exists(select 1 from jsonb_each_text(f) x where x.key in ('departmentId','categoryId') and not exists(select 1 from private.finance_bp_proposals q where q.tenant_id=p_tenant and q.id=x.value::uuid and q.kind=case x.key when 'departmentId' then 'department' else 'category' end and q.status='approved')) then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 sid:=(p_payload->>'snapshotId')::uuid;
 result:=private.finance_report_project(p_tenant,m,p_payload->>'kind',f,sid);
 scope:=p_payload;
 if octet_length(result::text)>5242880 then perform private.finance_error('FINANCE_REPORT_LIMIT');end if;
 mark:=private.finance_report_watermark(p_tenant);
 select rr.* into r from private.finance_report_runs rr where rr.tenant_id=p_tenant and rr.actor_id=p_actor and rr.scope=p_payload and rr.watermark=mark and rr.expires_at>clock_timestamp()+interval '15 seconds' order by rr.created_at desc limit 1;
 if not found then
 insert into private.finance_report_runs(tenant_id,actor_id,scope,projection,watermark) values(p_tenant,p_actor,scope,result,mark) returning * into r;
 end if;
 else
 if p_action='read' and exists(select 1 from jsonb_object_keys(p_payload) k where k<>'offset') or p_action in ('export','download') and p_payload<>'{}'::jsonb then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 select * into r from private.finance_report_runs where id=p_id and tenant_id=p_tenant and actor_id=p_actor;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if r.expires_at<=clock_timestamp() then perform private.finance_error('FINANCE_REPORT_EXPIRED');end if;
 if r.watermark<>private.finance_report_watermark(p_tenant) then perform private.finance_error('FINANCE_REPORT_STALE');end if;
 end if;
 -- Audit and private projection delivery are atomic. No amounts/source bodies/tokens in audit.
 insert into private.finance_report_events(tenant_id,actor_id,session_id,run_id,action,trace_id) values(p_tenant,p_actor,p_session,r.id,p_action,p_trace);
 result:=r.projection;
 if p_action in ('generate','read') then
 if p_payload?'offset' and (p_payload->>'offset'!~'^[0-9]{1,5}$' or (p_payload->>'offset')::integer%50<>0) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 offset_value:=coalesce((p_payload->>'offset')::integer,0);
 result:=(result-'rows')||jsonb_build_object('rows',(select coalesce(jsonb_agg(value order by ord),'[]') from jsonb_array_elements(r.projection->'rows') with ordinality q(value,ord) where ord>offset_value and ord<=offset_value+50),'totalRows',jsonb_array_length(r.projection->'rows'),'next',case when offset_value+50<jsonb_array_length(r.projection->'rows') then offset_value+50 else null end);
 end if;
 return jsonb_build_object('contractVersion','finance-reports-v1','tenantId',p_tenant,'data',result||jsonb_build_object('reportId',r.id,'generatedAt',r.created_at,'expiresAt',r.expires_at,'scope',r.scope));
end$$;
revoke all on function private.finance_report_watermark(text),private.finance_report_mfa(uuid,uuid),private.finance_report_metric(text,numeric,boolean,text),private.finance_report_project(text,date,text,jsonb,uuid),public.finance_reports_command(text,uuid,uuid,text,uuid,jsonb,bigint,uuid) from public,anon,authenticated,service_role;
grant execute on function public.finance_reports_command(text,uuid,uuid,text,uuid,jsonb,bigint,uuid) to service_role;
commit;

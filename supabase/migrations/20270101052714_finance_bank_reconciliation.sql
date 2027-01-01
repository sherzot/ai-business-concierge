begin;
create table private.finance_bank_batches(
 id uuid primary key default gen_random_uuid(),tenant_id text not null references public.tenants(id),account_id uuid not null,
 bank text not null check(bank='Xalq banki'),statement_ref text not null check(length(statement_ref) between 1 and 100),
 account_ref text not null,adapter text not null check(adapter='synthetic-csv-v1'),date_from date not null,date_to date not null check(date_to>=date_from),
 opening numeric(14,2) not null,closing numeric(14,2) not null,csv text not null check(octet_length(csv)<=5242880),digest text not null,
 distinct_rows jsonb not null,duplicate_reason text not null,created_by uuid not null,created_at timestamptz not null default clock_timestamp(),
 foreign key(tenant_id,account_id) references private.finance_accounts(tenant_id,id),unique(tenant_id,id)
);
create table private.finance_bank_lines(
 id uuid primary key default gen_random_uuid(),tenant_id text not null,batch_id uuid not null,ordinal integer not null,
 external_id text not null,book_date date not null,value_date date not null,direction text not null check(direction in ('credit','debit')),
 amount numeric(14,2) not null check(amount>0),reference text not null check(length(reference) between 1 and 100),fingerprint text not null,
 foreign key(tenant_id,batch_id) references private.finance_bank_batches(tenant_id,id),unique(batch_id,ordinal),unique(tenant_id,id)
);
create index finance_bank_line_external on private.finance_bank_lines(tenant_id,external_id) where external_id<>'';
create index finance_bank_line_fingerprint on private.finance_bank_lines(tenant_id,fingerprint);
create table private.finance_bank_proposals(
 id uuid primary key,tenant_id text not null,kind text not null check(kind in ('batch','match','unmatch')),batch_id uuid not null,
 line_id uuid,effect_id uuid,match_id uuid,reason text not null default '' check(length(reason)<=500),
 status text not null check(status in ('draft','submitted','approved','rejected','withdrawn')),version integer not null default 1,
 created_by uuid not null,approved_by uuid,approved_at timestamptz,rejection_reason text,
 foreign key(tenant_id,batch_id) references private.finance_bank_batches(tenant_id,id),foreign key(tenant_id,line_id) references private.finance_bank_lines(tenant_id,id)
);
create index finance_bank_proposal_page on private.finance_bank_proposals(tenant_id,id);
create table private.finance_bank_matches(
 id uuid primary key references private.finance_bank_proposals(id),tenant_id text not null,batch_id uuid not null,line_id uuid not null,effect_id uuid not null references private.finance_transaction_effects(id),
 at timestamptz not null default clock_timestamp(),foreign key(tenant_id,line_id) references private.finance_bank_lines(tenant_id,id)
);
create index finance_bank_match_effect on private.finance_bank_matches(effect_id);
create table private.finance_bank_unmatches(id uuid primary key references private.finance_bank_proposals(id),match_id uuid not null unique references private.finance_bank_matches(id),at timestamptz not null default clock_timestamp());
create table private.finance_bank_receipts(tenant_id text not null,actor_id uuid not null,key uuid not null,action text not null,target_id uuid,payload_hash text not null,result_id uuid not null,version integer not null,primary key(tenant_id,actor_id,key));
create table private.finance_bank_events(id uuid primary key default gen_random_uuid(),tenant_id text not null,proposal_id uuid,actor_id uuid not null,session_id uuid not null,action text not null,version integer,trace_id uuid not null,at timestamptz not null default clock_timestamp());
create index finance_bank_history on private.finance_bank_events(tenant_id,proposal_id,at);
create function private.finance_bank_immutable() returns trigger language plpgsql set search_path='' as $$begin raise exception 'FINANCE_CONFLICT';end;$$;
create function private.finance_bank_proposal_immutable() returns trigger language plpgsql set search_path='' as $$begin
 if tg_op='DELETE' or old.status='approved' or (to_jsonb(new)-array['status','version','approved_by','approved_at','rejection_reason']) is distinct from (to_jsonb(old)-array['status','version','approved_by','approved_at','rejection_reason']) then raise exception 'FINANCE_CONFLICT';end if;return new;
end;$$;
do $$declare t text;begin
 foreach t in array array['finance_bank_batches','finance_bank_lines','finance_bank_proposals','finance_bank_matches','finance_bank_unmatches','finance_bank_receipts','finance_bank_events'] loop
 execute format('alter table private.%I enable row level security',t);execute format('alter table private.%I force row level security',t);execute format('revoke all on private.%I from public,anon,authenticated,service_role',t);
 if t='finance_bank_proposals' then execute format('create trigger immutable before update or delete on private.%I for each row execute function private.finance_bank_proposal_immutable()',t);
 else execute format('create trigger immutable before update or delete on private.%I for each row execute function private.finance_bank_immutable()',t);end if;
 end loop;
end;$$;
create function private.finance_bank_proposal(p private.finance_bank_proposals) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('statementRef',(select statement_ref from private.finance_bank_batches where id=p.batch_id),'accountName',(select name from private.finance_accounts where id=(select account_id from private.finance_bank_batches where id=p.batch_id)),'id',p.id,'tenantId',p.tenant_id,'kind',p.kind,'batchId',p.batch_id,'lineId',p.line_id,'effectId',p.effect_id,'matchId',p.match_id,'reason',p.reason,'status',p.status,'version',p.version,'createdBy',p.created_by,'approvedBy',p.approved_by,'approvedAt',p.approved_at,'rejectionReason',p.rejection_reason,
 'makerName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p.tenant_id and user_id=p.created_by),
 'checkerName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p.tenant_id and user_id=p.approved_by))
$$;
create function private.finance_bank_active(p_effect uuid,p_line uuid default null) returns boolean language sql stable set search_path='' as $$
 select exists(select 1 from private.finance_bank_matches m where (p_effect is null or m.effect_id=p_effect) and (p_line is null or m.line_id=p_line) and not exists(select 1 from private.finance_bank_unmatches u where u.match_id=m.id))
$$;
create function private.finance_bank_duplicate(l private.finance_bank_lines) returns boolean language sql stable set search_path='' as $$
 select exists(select 1 from private.finance_bank_lines other join private.finance_bank_batches b on b.id=other.batch_id join private.finance_bank_batches own on own.id=l.batch_id
 where other.tenant_id=l.tenant_id and b.account_id=own.account_id and b.bank=own.bank and other.id<>l.id and other.fingerprint=l.fingerprint
 and (other.batch_id=l.batch_id or exists(select 1 from private.finance_bank_proposals p where p.id=b.id and p.status='approved')) and (l.external_id='' or other.external_id=''))
$$;
create function private.finance_bank_period(b private.finance_bank_batches) returns void language plpgsql set search_path='' as $$begin
 if exists(select 1 from private.finance_locked_periods where tenant_id=b.tenant_id and (month between date_trunc('month',b.date_from)::date and date_trunc('month',b.date_to)::date or month=date_trunc('month',private.finance_arap_day())::date)) then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
end;$$;
create function private.finance_bank_batch_view(b private.finance_bank_batches) returns jsonb language plpgsql stable set search_path='' as $$
declare initial numeric;reg_open numeric;reg_close numeric;missing_lines integer;missing_effects integer;overlap integer;accepted boolean;
begin
 select case when e.id is null then i.amount when e.kind='reversal' then 0 else e.amount end into initial from private.finance_initial_balances i left join lateral(select id,kind,amount from private.finance_balance_effects where account_id=i.account_id order by posted_at desc,id desc limit 1)e on true where i.account_id=b.account_id;
 reg_open:=coalesce(initial,0)+coalesce((select sum(delta) from private.finance_transaction_effects where account_id=b.account_id and accounting_date<b.date_from),0);
 reg_close:=reg_open+coalesce((select sum(delta) from private.finance_transaction_effects where account_id=b.account_id and accounting_date between b.date_from and b.date_to),0);
 select count(*) into missing_lines from private.finance_bank_lines where batch_id=b.id and not private.finance_bank_active(null,id);
 select count(*) into missing_effects from private.finance_transaction_effects where account_id=b.account_id and accounting_date between b.date_from and b.date_to and not private.finance_bank_active(id);
 select count(*) into overlap from private.finance_bank_batches x join private.finance_bank_proposals p on p.id=x.id and p.status='approved' where x.account_id=b.account_id and x.id<>b.id and x.date_from<=b.date_to and x.date_to>=b.date_from;
 accepted:=exists(select 1 from private.finance_bank_proposals where id=b.id and status='approved');
 return jsonb_build_object('id',b.id,'tenantId',b.tenant_id,'accountId',b.account_id,'bank',b.bank,'statementRef',b.statement_ref,'adapter',b.adapter,'dateFrom',b.date_from,'dateTo',b.date_to,'opening',b.opening::text,'closing',b.closing::text,'digest',b.digest,'distinctRows',b.distinct_rows,'duplicateReason',b.duplicate_reason,'lineCount',(select count(*) from private.finance_bank_lines where batch_id=b.id),'unmatchedLines',missing_lines,'unmatchedEffects',missing_effects,'overlappingBatches',overlap,'registerOpening',reg_open::text,'registerClosing',reg_close::text,'difference',(b.closing-reg_close)::text,'status',case when accepted and missing_lines=0 and missing_effects=0 and overlap=0 and b.opening=reg_open and b.closing=reg_close then 'reconciled' when accepted then 'partial' else 'draft' end,'asOf',clock_timestamp());
end;$$;
create function public.finance_reconciliation_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare b private.finance_bank_batches%rowtype;p private.finance_bank_proposals%rowtype;r private.finance_bank_receipts%rowtype;l private.finance_bank_lines%rowtype;e private.finance_transaction_effects%rowtype;
 d jsonb;result jsonb;item jsonb;allowed text[];target uuid;batch uuid;after_id uuid;after_line integer;hash text;total numeric;cutover date;acc private.finance_accounts%rowtype;today date:=private.finance_arap_day();
begin
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 allowed:=case p_action when 'list' then array['after'] when 'detail' then array['lineAfter'] when 'effects' then array['batchId','after'] when 'receipt' then array[]::text[] when 'original' then array[]::text[]
 when 'upload' then array['accountId','bank','statementRef','accountRef','dateFrom','dateTo','opening','closing','csv','lines','adapter','distinctRows','duplicateReason']
 when 'match' then array['batchId','lineId','effectId','reason'] when 'unmatch' then array['matchId','reason'] when 'approve' then array['expectedVersion','sourceVerified'] when 'reject' then array['expectedVersion','reason'] when 'submit' then array['expectedVersion'] when 'withdraw' then array['expectedVersion'] else null end;
 if allowed is null or exists(select 1 from jsonb_object_keys(p_payload) k where not k=any(allowed)) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_action not in ('list','detail','effects','original','receipt') and exists(select 1 from unnest(allowed) k where not p_payload?k) then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_payload?'after' then after_id:=(p_payload->>'after')::uuid;end if;
 if p_action='list' then
 select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end) into result from(select q.id,private.finance_bank_proposal(q) item from private.finance_bank_proposals q where tenant_id=p_tenant and (after_id is null or q.id>after_id) order by q.id limit 50)x;
 elsif p_action in ('detail','original','effects') then
 batch:=case when p_action='effects' then (p_payload->>'batchId')::uuid else (select batch_id from private.finance_bank_proposals where tenant_id=p_tenant and id=p_id) end;
 select * into b from private.finance_bank_batches where tenant_id=p_tenant and id=batch;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if p_action='original' then
 if p_actor<>b.created_by and not exists(select 1 from public.user_tenants where tenant_id=p_tenant and user_id=p_actor and role in ('leader','company_admin') and status='active') then perform private.finance_error('FINANCE_DENIED');end if;
 result:=jsonb_build_object('csv',b.csv,'digest',b.digest,'adapter',b.adapter);
 elsif p_action='detail' then
 after_line:=coalesce((p_payload->>'lineAfter')::integer,0);if after_line<0 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 select * into p from private.finance_bank_proposals where tenant_id=p_tenant and id=p_id;
 select jsonb_build_object('proposal',private.finance_bank_proposal(p),'batch',private.finance_bank_batch_view(b),'target',(select jsonb_build_object('lineReference',target_line.reference,'ordinal',target_line.ordinal,'lineAmount',target_line.amount::text,'lineDate',target_line.book_date,'direction',target_line.direction,'sourceRef',target_tx.source_ref,'delta',target_effect.delta::text,'effectDate',target_effect.accounting_date) from private.finance_bank_lines target_line join private.finance_transaction_effects target_effect on target_effect.id=coalesce(p.effect_id,(select effect_id from private.finance_bank_matches where id=p.match_id)) join private.finance_transactions target_tx on target_tx.id=target_effect.transaction_id where target_line.id=coalesce(p.line_id,(select line_id from private.finance_bank_matches where id=p.match_id)) and target_line.tenant_id=p_tenant and target_effect.tenant_id=p_tenant),'lines',coalesce(jsonb_agg(x.item order by x.ordinal),'[]'::jsonb),'nextLine',case when count(*)=50 then max(x.ordinal) else null end,
 'history',(select coalesce(jsonb_agg(z.item order by z.at),'[]'::jsonb) from(select h.at,jsonb_build_object('action',h.action,'at',h.at,'actorName',(select left(btrim(full_name),200) from public.user_tenants where tenant_id=p_tenant and user_id=h.actor_id)) item from private.finance_bank_events h where h.tenant_id=p_tenant and h.proposal_id=p.id order by h.at desc limit 100)z)) into result
 from(select page_line.ordinal,to_jsonb(page_line)-array['tenant_id','batch_id','fingerprint']||jsonb_build_object('amount',page_line.amount::text,'duplicateCandidate',private.finance_bank_duplicate(page_line),'distinctReviewed',b.distinct_rows @> jsonb_build_array(page_line.ordinal),'matchId',(select m.id from private.finance_bank_matches m where m.line_id=page_line.id and not exists(select 1 from private.finance_bank_unmatches u where u.match_id=m.id))) item from private.finance_bank_lines page_line where page_line.batch_id=b.id and page_line.ordinal>after_line order by page_line.ordinal limit 50)x;
 else
 select jsonb_build_object('items',coalesce(jsonb_agg(x.item order by x.id),'[]'::jsonb),'next',case when count(*)=50 then max(x.id::text) else null end) into result from(
 select page_effect.id,jsonb_build_object('id',page_effect.id,'transactionId',page_effect.transaction_id,'sourceRef',t.source_ref,'date',page_effect.accounting_date,'delta',page_effect.delta::text,'kind',t.kind,'matched',private.finance_bank_active(page_effect.id),'eligible',t.kind<>'reversal' and t.status='posted' and not exists(select 1 from private.finance_transactions rev where rev.original_id=t.id and rev.status='posted')) item from private.finance_transaction_effects page_effect join private.finance_transactions t on t.id=page_effect.transaction_id and t.tenant_id=page_effect.tenant_id where page_effect.tenant_id=p_tenant and page_effect.account_id=b.account_id and page_effect.accounting_date between b.date_from and b.date_to and (after_id is null or page_effect.id>after_id) order by page_effect.id limit 50)x;
 end if;
 elsif p_action='receipt' then
 select * into r from private.finance_bank_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 result:=jsonb_build_object('id',r.result_id,'version',r.version);
 else
 if p_key is null then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 hash:=encode(sha256(convert_to(p_payload::text,'UTF8')),'hex');
 select * into r from private.finance_bank_receipts where tenant_id=p_tenant and actor_id=p_actor and key=p_key;
 if found then
 if r.action<>p_action or r.target_id is distinct from p_id or r.payload_hash<>hash then perform private.finance_error('FINANCE_CONFLICT');end if;
 result:=jsonb_build_object('id',r.result_id,'version',r.version);
 else
 if p_action='upload' then
 select * into acc from private.finance_accounts where tenant_id=p_tenant and id=(p_payload->>'accountId')::uuid;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if acc.kind<>'bank' or acc.currency<>'UZS' or acc.status not in ('active','frozen','archived') or acc.source_account_ref<>p_payload->>'accountRef' then perform private.finance_error('FINANCE_ACCOUNT_BLOCKED');end if;
 select cutover_date into cutover from private.finance_initial_balances where account_id=acc.id;if not found then perform private.finance_error('FINANCE_ACCOUNT_BLOCKED');end if;
 if (p_payload->>'dateFrom')::date<cutover or (p_payload->>'dateTo')::date>today or (p_payload->>'dateFrom')::date>(p_payload->>'dateTo')::date or p_payload->>'adapter'<>'synthetic-csv-v1' or jsonb_typeof(p_payload->'lines')<>'array' or jsonb_array_length(p_payload->'lines') not between 1 and 10000 or jsonb_typeof(p_payload->'distinctRows')<>'array' then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if octet_length(p_payload->>'csv')>5242880 or length(p_payload->>'bank') not between 1 and 100 or length(p_payload->>'statementRef') not between 1 and 100 or length(p_payload->>'duplicateReason')>500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 insert into private.finance_bank_batches(tenant_id,account_id,bank,statement_ref,account_ref,adapter,date_from,date_to,opening,closing,csv,digest,distinct_rows,duplicate_reason,created_by)
 values(p_tenant,acc.id,p_payload->>'bank',p_payload->>'statementRef',p_payload->>'accountRef',p_payload->>'adapter',(p_payload->>'dateFrom')::date,(p_payload->>'dateTo')::date,(p_payload->>'opening')::numeric,(p_payload->>'closing')::numeric,p_payload->>'csv',encode(sha256(convert_to(p_payload->>'csv','UTF8')),'hex'),p_payload->'distinctRows',p_payload->>'duplicateReason',p_actor) returning * into b;
 for d in select value from jsonb_array_elements(p_payload->'lines') loop
 if (d->>'bookDate')::date not between b.date_from and b.date_to or d->>'currency'<>'UZS' or (d->>'valueDate')::date>today or (d->>'ordinal')::integer not between 1 and 10000 or length(d->>'externalId')>100 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 insert into private.finance_bank_lines(tenant_id,batch_id,ordinal,external_id,book_date,value_date,direction,amount,reference,fingerprint)
 values(p_tenant,b.id,(d->>'ordinal')::integer,d->>'externalId',(d->>'bookDate')::date,(d->>'valueDate')::date,d->>'direction',(d->>'amount')::numeric,d->>'reference',encode(sha256(convert_to(jsonb_build_array(d->>'bookDate',d->>'valueDate',d->>'direction',(d->>'amount')::numeric,d->>'reference')::text,'UTF8')),'hex'));
 end loop;
 if exists(select 1 from jsonb_array_elements(b.distinct_rows) x where jsonb_typeof(x)<>'number' or x::text!~'^[1-9][0-9]{0,4}$' or (x::text)::integer>(select count(*) from private.finance_bank_lines where batch_id=b.id)) or jsonb_array_length(b.distinct_rows)>0 and length(btrim(b.duplicate_reason))=0 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 select sum(case direction when 'credit' then amount else -amount end) into total from private.finance_bank_lines where batch_id=b.id;
 if b.opening+total<>b.closing then perform private.finance_error('FINANCE_INVALID_CSV');end if;
 insert into private.finance_bank_proposals(id,tenant_id,kind,batch_id,status,created_by) values(b.id,p_tenant,'batch',b.id,'draft',p_actor) returning * into p;
 elsif p_action in ('match','unmatch') then
 if length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 if p_action='match' then batch:=(p_payload->>'batchId')::uuid;
 else select batch_id into batch from private.finance_bank_matches where tenant_id=p_tenant and id=(p_payload->>'matchId')::uuid;end if;
 select * into b from private.finance_bank_batches where tenant_id=p_tenant and id=batch;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if not exists(select 1 from private.finance_bank_proposals where id=b.id and status='approved') then perform private.finance_error('FINANCE_CONFLICT');end if;
 perform private.finance_bank_period(b);
 if p_action='match' then
 select * into l from private.finance_bank_lines where tenant_id=p_tenant and batch_id=b.id and id=(p_payload->>'lineId')::uuid;
 select * into e from private.finance_transaction_effects where tenant_id=p_tenant and account_id=b.account_id and id=(p_payload->>'effectId')::uuid;
 if l.id is null or e.id is null then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 end if;
 insert into private.finance_bank_proposals(id,tenant_id,kind,batch_id,line_id,effect_id,match_id,reason,status,created_by)
 values(gen_random_uuid(),p_tenant,p_action,b.id,l.id,e.id,(p_payload->>'matchId')::uuid,p_payload->>'reason','submitted',p_actor) returning * into p;
 else
 select * into p from private.finance_bank_proposals where tenant_id=p_tenant and id=p_id for update;
 if not found then perform private.finance_error('FINANCE_NOT_FOUND');end if;
 if jsonb_typeof(p_payload->'expectedVersion') is distinct from 'number' or p.version<>(p_payload->>'expectedVersion')::integer then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p_action in ('submit','withdraw') and p_actor<>p.created_by then perform private.finance_error('FINANCE_DENIED');end if;
 if p_action='submit' then
 if p.kind<>'batch' or p.status not in ('draft','withdrawn','rejected') then perform private.finance_error('FINANCE_CONFLICT');end if;
 update private.finance_bank_proposals set status='submitted',version=version+1,rejection_reason=null where id=p.id returning * into p;
 elsif p_action='withdraw' then
 if p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
 update private.finance_bank_proposals set status='withdrawn',version=version+1 where id=p.id returning * into p;
 elsif p_action in ('approve','reject') then
 if p.created_by=p_actor then perform private.finance_error('FINANCE_DENIED');end if;
 if not exists(select 1 from public.user_tenants where tenant_id=p_tenant and user_id=p_actor and role in ('leader','company_admin') and status='active') then perform private.finance_error('FINANCE_DENIED');end if;
 if p.status<>'submitted' then perform private.finance_error('FINANCE_CONFLICT');end if;
 if p_action='reject' then
 if length(btrim(coalesce(p_payload->>'reason',''))) not between 1 and 500 then perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 update private.finance_bank_proposals set status='rejected',version=version+1,rejection_reason=p_payload->>'reason' where id=p.id returning * into p;
 else
 if p_payload->'sourceVerified' is distinct from 'true'::jsonb then perform private.finance_error('FINANCE_SOURCE_REQUIRED');end if;
 select * into b from private.finance_bank_batches where id=p.batch_id and tenant_id=p_tenant;
 perform private.finance_bank_period(b);
 select * into acc from private.finance_accounts where tenant_id=p_tenant and id=b.account_id;
 if acc.kind<>'bank' or acc.currency<>'UZS' or acc.status not in ('active','frozen','archived') or acc.source_account_ref<>b.account_ref or exists(select 1 from private.finance_corrections where account_id=b.account_id and status='submitted') then perform private.finance_error('FINANCE_ACCOUNT_BLOCKED');end if;
 if p.kind='batch' then
 if exists(select 1 from private.finance_bank_batches other join private.finance_bank_proposals q on q.id=other.id and q.status='approved' where other.tenant_id=p_tenant and other.account_id=b.account_id and (other.digest=b.digest or other.bank=b.bank and other.statement_ref=b.statement_ref)) then perform private.finance_error('FINANCE_DUPLICATE_STATEMENT');end if;
 if exists(select 1 from private.finance_bank_lines x join private.finance_bank_lines y on y.tenant_id=x.tenant_id and y.external_id=x.external_id and y.id<>x.id join private.finance_bank_batches other on other.id=y.batch_id where x.batch_id=b.id and x.external_id<>'' and other.account_id=b.account_id and other.bank=b.bank and (y.batch_id=b.id or exists(select 1 from private.finance_bank_proposals where id=other.id and status='approved'))) then perform private.finance_error('FINANCE_DUPLICATE_STATEMENT');end if;
 if exists(select 1 from private.finance_bank_lines x where x.batch_id=b.id and private.finance_bank_duplicate(x) and not b.distinct_rows @> jsonb_build_array(x.ordinal)) then perform private.finance_error('FINANCE_DUPLICATE_STATEMENT');end if;
 elsif p.kind='match' then
 select * into l from private.finance_bank_lines where id=p.line_id and tenant_id=p_tenant and batch_id=b.id;
 select * into e from private.finance_transaction_effects where id=p.effect_id and tenant_id=p_tenant and account_id=b.account_id;
 if l.id is null or e.id is null or abs(e.delta)<>l.amount or (e.delta>0)<>(l.direction='credit') or e.accounting_date not between b.date_from and b.date_to or not exists(select 1 from private.finance_transactions t where t.id=e.transaction_id and t.tenant_id=p_tenant and t.status='posted' and t.kind<>'reversal' and not exists(select 1 from private.finance_transactions reversed_tx where reversed_tx.original_id=t.id and reversed_tx.status='posted')) then perform private.finance_error('FINANCE_MATCH_CONFLICT');end if;
 if e.accounting_date<>l.book_date and length(btrim(p.reason))<1 then perform private.finance_error('FINANCE_SOURCE_REQUIRED');end if;
 if private.finance_bank_active(e.id) or private.finance_bank_active(null,l.id) then perform private.finance_error('FINANCE_MATCH_CONFLICT');end if;
 insert into private.finance_bank_matches values(p.id,p_tenant,b.id,l.id,e.id,clock_timestamp());
 else
 if not exists(select 1 from private.finance_bank_matches m where m.id=p.match_id and m.tenant_id=p_tenant and not exists(select 1 from private.finance_bank_unmatches u where u.match_id=m.id)) then perform private.finance_error('FINANCE_MATCH_CONFLICT');end if;
 insert into private.finance_bank_unmatches values(p.id,p.match_id,clock_timestamp());
 end if;
 update private.finance_bank_proposals set status='approved',version=version+1,approved_by=p_actor,approved_at=clock_timestamp() where id=p.id returning * into p;
 end if;
 else perform private.finance_error('FINANCE_INVALID_INPUT');end if;
 end if;
 insert into private.finance_bank_receipts values(p_tenant,p_actor,p_key,p_action,p_id,hash,p.id,p.version);
 result:=jsonb_build_object('id',p.id,'version',p.version);
 end if;
 end if;
 insert into private.finance_bank_events(tenant_id,proposal_id,actor_id,session_id,action,version,trace_id) values(p_tenant,coalesce(p.id,r.result_id,p_id),p_actor,p_session,p_action,p.version,p_trace);
 perform private.finance_arap_auth(p_actor,p_session,p_tenant,p_exp,p_trace,p_action='approve');
 if p_action='approve' and today<>private.finance_arap_day() then perform private.finance_error('FINANCE_DATE_LOCKED');end if;
 return jsonb_build_object('tenantId',p_tenant,'contractVersion','finance-reconciliation-v1','data',result);
exception when unique_violation then perform private.finance_error('FINANCE_CONFLICT');
 when invalid_text_representation or datetime_field_overflow or invalid_datetime_format or check_violation or not_null_violation or numeric_value_out_of_range then perform private.finance_error('FINANCE_INVALID_INPUT');
end;$$;
revoke all on function public.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_reconciliation_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
alter function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_transactions_command_rc_v1;
revoke all on function private.finance_transactions_command_rc_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_transactions_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;target uuid;begin
 result:=private.finance_transactions_command_rc_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 if p_action='reverse' then target:=p_id;elsif p_action='approve' then select original_id into target from private.finance_transactions where id=p_id and tenant_id=p_tenant and kind='reversal';end if;
 if target is not null and exists(select 1 from private.finance_transaction_effects e where e.transaction_id=target and private.finance_bank_active(e.id)) then perform private.finance_error('FINANCE_RECONCILIATION_EXISTS');end if;
 return result;
end;$$;
revoke all on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
alter function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_accounts_command_rc_v1;
revoke all on function private.finance_accounts_command_rc_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_accounts_command(p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;begin
 result:=private.finance_accounts_command_rc_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
 if p_action in ('correction','correction-approve') and exists(select 1 from private.finance_bank_batches b join private.finance_bank_proposals p on p.id=b.id and p.status='approved' where b.account_id=p_id and b.tenant_id=p_tenant) then perform private.finance_error('FINANCE_RECONCILIATION_EXISTS');end if;
 return result;
end;$$;
revoke all on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated;
grant execute on function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) to service_role;
do $$declare f regprocedure;begin for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='private' and p.proname like 'finance_bank_%' loop execute format('revoke all on function %s from public,anon,authenticated,service_role',f);end loop;end;$$;
notify pgrst,'reload schema';
commit;

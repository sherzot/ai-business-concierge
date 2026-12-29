begin;
-- Browser receives coalesced invalidation hints, never business row payloads.
alter table public.inbox_items
 add column owner_id uuid references auth.users(id) on delete set null,
 add column assignee_id uuid references auth.users(id) on delete set null,
 add column department text,
 add column shared_with uuid[] not null default '{}',
 add column visibility text not null default 'private' check(visibility in ('private','department')),
 add check(cardinality(shared_with)<=25),
 add check(visibility<>'department' or nullif(department,'') is not null);
alter table public.notifications add column document_id uuid references public.documents(id) on delete cascade;
-- Legacy Inbox provenance is unknown; tenant owners review unowned messages.
create or replace function private.work_row_visible(actor uuid, target text, item jsonb, kind text)
returns boolean language sql stable security definer set search_path='' as $$
 select not private.is_platform_operator(actor) and exists(
  select 1 from public.user_tenants m join public.tenants t on t.id=m.tenant_id
  where m.user_id=actor and m.tenant_id=target and m.status='active' and t.status='active'
   and m.role in ('leader','company_admin','hr','manager','department_head','employee','accounting','accountant')
   and (m.role in ('leader','company_admin') or item->>'owner_id'=actor::text
    or (case when kind='tasks' then coalesce(item->'assignee'->>'id',item->'assignee'->>'user_id') else item->>'assignee_id' end)=actor::text
    or (kind in ('inbox','documents') and coalesce(item->'shared_with','[]'::jsonb) ? actor::text)
    or (nullif(m.department,'') is not null and m.department=item->>'department' and
      ((kind='tasks' and m.role in ('manager','department_head')) or (kind in ('inbox','documents') and item->>'visibility'='department'))))
 );
$$;
create policy inbox_resource_boundary on public.inbox_items as restrictive for select to authenticated
 using(private.work_row_visible((select auth.uid()),tenant_id,to_jsonb(inbox_items),'inbox'));

create table public.realtime_invalidations(
 id uuid primary key default gen_random_uuid(),
 tenant_id text not null references public.tenants(id) on delete cascade,
 user_id uuid not null,
 resource text not null check(resource in ('inbox','tasks','notifications')),
 created_at timestamptz not null default clock_timestamp(),
 unique(tenant_id,user_id,resource)
);
create index realtime_invalidations_user_time on public.realtime_invalidations(user_id,created_at);
alter table public.realtime_invalidations enable row level security;
revoke all on public.realtime_invalidations from public,anon,authenticated,service_role;
grant select on public.realtime_invalidations to authenticated;
create or replace function public.native_session_active(p_actor uuid,p_session uuid)
returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.sessions where id=p_session and user_id=p_actor and (not_after is null or not_after>now()));
$$;
create or replace function private.realtime_session_active()
returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.sessions where (not_after is null or not_after>now()) and user_id=(select auth.uid()) and id::text=(select auth.jwt()->>'session_id') and coalesce((auth.jwt()->>'exp')::numeric,0)>extract(epoch from now()));
$$;
create policy realtime_invalidation_read on public.realtime_invalidations for select to authenticated
 using(user_id=(select auth.uid()) and private.realtime_session_active() and private.is_tenant_data_actor(tenant_id));
-- Restrictive form prevents a future broad permissive policy bypass.
create policy realtime_invalidation_boundary on public.realtime_invalidations as restrictive for select to authenticated
 using(user_id=(select auth.uid()) and private.realtime_session_active() and private.is_tenant_data_actor(tenant_id));

create or replace function private.emit_work_invalidation()
returns trigger language plpgsql security definer set search_path='' as $$
declare before_row jsonb; after_row jsonb; target text; kind text; recipient record;
begin
 before_row:=case when TG_OP<>'INSERT' then to_jsonb(OLD) else '{}'::jsonb end;
 after_row:=case when TG_OP<>'DELETE' then to_jsonb(NEW) else '{}'::jsonb end;
 target:=coalesce(after_row->>'tenant_id',before_row->>'tenant_id');
 kind:=case TG_TABLE_NAME when 'inbox_items' then 'inbox' else TG_TABLE_NAME end;
 for recipient in select m.user_id from public.user_tenants m
   where m.tenant_id=target and m.status='active' and not private.is_platform_operator(m.user_id)
 loop
  if (kind='notifications' and recipient.user_id::text in (before_row->>'user_id',after_row->>'user_id'))
   or (kind<>'notifications' and (private.work_row_visible(recipient.user_id,target,before_row,kind) or private.work_row_visible(recipient.user_id,target,after_row,kind))) then
   insert into public.realtime_invalidations(tenant_id,user_id,resource) values(target,recipient.user_id,case when kind='documents' then 'notifications' else kind end)
    on conflict(tenant_id,user_id,resource) do update set created_at=excluded.created_at;
   -- Task ACL changes can invalidate historical notification payloads too.
   if kind='tasks' then insert into public.realtime_invalidations(tenant_id,user_id,resource) values(target,recipient.user_id,'notifications') on conflict(tenant_id,user_id,resource) do update set created_at=excluded.created_at; end if;
  end if;
 end loop;
 return null;
end;
$$;
create trigger inbox_invalidation after insert or update or delete on public.inbox_items for each row execute function private.emit_work_invalidation();
create trigger tasks_invalidation after insert or update or delete on public.tasks for each row execute function private.emit_work_invalidation();
create trigger documents_notification_invalidation after update or delete on public.documents for each row execute function private.emit_work_invalidation();
create trigger notifications_invalidation after insert or update or delete on public.notifications for each row execute function private.emit_work_invalidation();

create or replace function private.notification_visible(actor uuid,n public.notifications)
returns boolean language sql stable security definer set search_path='' as $$
 select n.user_id=actor and not private.is_platform_operator(actor) and exists(
  select 1 from public.user_tenants m join public.tenants t on t.id=m.tenant_id
  where m.user_id=actor and m.tenant_id=n.tenant_id and m.status='active' and t.status='active'
   and m.role in ('leader','company_admin','hr','manager','department_head','employee','accounting','accountant')
   and (n.type not in ('employee_setup_complete','hr_password_set') or m.role in ('leader','company_admin','hr'))
 ) and (n.type not in ('task_assigned','task_completed') or n.task_id is not null)
 and (n.type<>'doc_assigned' or n.document_id is not null)
 and (n.document_id is null or exists(select 1 from public.documents d where d.id=n.document_id and d.tenant_id=n.tenant_id and private.work_row_visible(actor,n.tenant_id,to_jsonb(d),'documents')))
 and (n.task_id is null or exists(select 1 from public.tasks t where t.id=n.task_id and t.tenant_id=n.tenant_id and private.work_row_visible(actor,n.tenant_id,to_jsonb(t),'tasks')));
$$;
create or replace function public.scoped_notifications(p_actor uuid,p_tenant text,p_read uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if p_read is null then
  select coalesce(jsonb_agg(to_jsonb(n) order by n.created_at desc),'[]'::jsonb) into result
   from (select * from public.notifications n where n.tenant_id=p_tenant and private.notification_visible(p_actor,n) order by n.created_at desc limit 100) n;
 else
  update public.notifications n set read_at=coalesce(read_at,now()) where n.id=p_read and n.tenant_id=p_tenant and private.notification_visible(p_actor,n) returning to_jsonb(n) into result;
 end if;
 return result;
end;
$$;
revoke all on function public.native_session_active(uuid,uuid), public.scoped_notifications(uuid,text,uuid) from public,anon,authenticated;
grant execute on function public.native_session_active(uuid,uuid),public.scoped_notifications(uuid,text,uuid) to service_role;
revoke all on function private.realtime_session_active(),private.work_row_visible(uuid,text,jsonb,text),private.emit_work_invalidation(),private.notification_visible(uuid,public.notifications) from public,anon,authenticated,service_role;
grant execute on function private.realtime_session_active(),private.work_row_visible(uuid,text,jsonb,text) to authenticated;
-- Realtime does not enforce DELETE row filters/RLS; remove raw tables from WAL
-- publication and browser grants. Only minimal invalidations are published.
revoke all on public.tasks,public.inbox_items,public.notifications from public,anon,authenticated;
do $$ declare source text; begin
 for source in select unnest(array['tasks','inbox_items','notifications']) loop
  if exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=source) then
   execute format('alter publication supabase_realtime drop table public.%I',source);
  end if;
 end loop;
end $$;
alter publication supabase_realtime add table public.realtime_invalidations;
comment on table public.realtime_invalidations is 'At most one refresh marker per tenant/recipient/resource. No business content or resource IDs; no browser writes.';
commit;

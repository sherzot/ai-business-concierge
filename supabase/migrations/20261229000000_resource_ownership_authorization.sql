-- Local G1-02/03 candidate. Apply before the matching API; no remote rollout.
begin;

alter table public.tasks
  add column owner_id uuid references auth.users(id) on delete set null,
  add column department text,
  add column row_version bigint not null default 0 check (row_version >= 0);
alter table public.documents
  add column owner_id uuid references auth.users(id) on delete set null,
  add column department text,
  add column assignee_id uuid references auth.users(id) on delete set null,
  add column shared_with uuid[] not null default '{}',
  add column visibility text not null default 'private' check (visibility in ('private', 'department')),
  add constraint documents_department_visibility_check check (visibility <> 'department' or nullif(department, '') is not null),
  add constraint documents_shared_with_limit check (cardinality(shared_with) <= 25);

-- Neither metadata.owner nor doc_generated.user_id is creation provenance:
-- the latter is overwritten on export. Keep every legacy owner NULL for
-- separately reviewed owner assignment; never grant a guessed owner access.
update public.tasks t set department = m.department
from public.user_tenants m
where m.tenant_id = t.tenant_id
  and m.user_id::text = coalesce(t.assignee->>'id', t.assignee->>'user_id');

create index tasks_tenant_owner_idx on public.tasks(tenant_id, owner_id);
create index tasks_tenant_department_idx on public.tasks(tenant_id, department);
create index documents_tenant_owner_idx on public.documents(tenant_id, owner_id);
create index documents_tenant_assignee_idx on public.documents(tenant_id, assignee_id);

-- Only tasks are exposed for browser Realtime. Enforce object scope in the
-- actual SELECT policy too; client filters are not an authorization boundary.
create or replace function private.can_read_task(
  target_tenant text, target_owner uuid, target_assignee text, target_department text
) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.user_tenants m join public.tenants t on t.id = m.tenant_id
    where m.user_id = (select auth.uid()) and m.tenant_id = target_tenant
      and m.status = 'active' and t.status = 'active'
      and m.role in ('leader','company_admin','hr','accounting','accountant','manager','department_head','employee')
      and (
        m.role in ('leader','company_admin')
        or target_owner = m.user_id or target_assignee = m.user_id::text
        or (m.role in ('manager','department_head') and nullif(m.department, '') is not null and m.department = target_department)
      )
  );
$$;
revoke all on function private.can_read_task(text, uuid, text, text) from public, anon, authenticated;
grant execute on function private.can_read_task(text, uuid, text, text) to authenticated;
drop policy if exists "tasks_select_own_tenant" on public.tasks;
create policy "tasks_select_own_tenant" on public.tasks for select to authenticated
using (private.can_read_task(tenant_id, owner_id, coalesce(assignee->>'id', assignee->>'user_id'), department));

create policy "tasks_resource_scope" on public.tasks as restrictive for select to authenticated
using (private.can_read_task(tenant_id, owner_id, coalesce(assignee->>'id', assignee->>'user_id'), department));

-- These business records are fetched through the field/object-authorized API,
-- never through browser PostgREST. Old permissive policies cannot grant access
-- without table privileges. service_role access remains explicit.
revoke all privileges on public.employee_profiles, public.documents, public.doc_chunks, public.doc_generated from public, anon, authenticated;
grant all privileges on public.employee_profiles, public.documents, public.doc_chunks, public.doc_generated to service_role;

-- Membership.department is canonical for authorization. Only the guarded
-- owner/company-admin profile action may change it; keep both records atomic.
create or replace function private.sync_profile_department()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.user_tenants set department = new.department
    where tenant_id = new.tenant_id and user_id = new.user_id;
  return new;
end;
$$;
revoke all on function private.sync_profile_department() from public, anon, authenticated;
create trigger employee_profile_department_sync after insert or update of department on public.employee_profiles
for each row execute function private.sync_profile_department();

commit;

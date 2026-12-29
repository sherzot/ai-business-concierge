-- G1-07: new audit writes carry metadata, never business row snapshots.
-- Existing historical logs are retained unchanged for separate retention review.
alter table public.audit_logs add column if not exists actor_kind text not null default 'unattributed';
alter table public.audit_logs add column if not exists source text not null default 'legacy';

create or replace function public.fn_audit_log_change()
returns trigger language plpgsql security definer set search_path = '' as $$
declare entity uuid; tenant text;
begin
  if TG_OP='DELETE' then entity := OLD.id; tenant := OLD.tenant_id;
  else entity := NEW.id; tenant := NEW.tenant_id; end if;
  -- The Edge uses a service principal: do not guess the human from owner fields.
  insert into public.audit_logs(tenant_id,user_id,actor_kind,source,action,event_type,entity_type,entity_id,payload)
  values(tenant,null,'unattributed','database',case when TG_OP='INSERT' then 'create' else lower(TG_OP) end,TG_TABLE_NAME||'.'||case when TG_OP='INSERT' then 'create' else lower(TG_OP) end,TG_TABLE_NAME,entity,'{}'::jsonb);
  if TG_OP = 'DELETE' then return OLD; end if;
  return NEW;
end $$;
revoke all on function public.fn_audit_log_change() from public, anon, authenticated;

create or replace function private.audit_metadata_only()
returns trigger language plpgsql set search_path = '' as $$
declare safe jsonb := '{}'::jsonb; k text;
begin
  for k in select unnest(array['auth_user_deleted','cached','success','invite_sent','latency_ms']) loop
    if jsonb_typeof(NEW.payload->k) in ('boolean','number') then safe := safe || jsonb_build_object(k,NEW.payload->k); end if;
  end loop;
  NEW.payload := safe;
  if NEW.actor_kind not in ('user','unattributed') then raise exception 'Invalid audit actor kind'; end if;
  if NEW.source not in ('application','database','legacy') then raise exception 'Invalid audit source'; end if;
  if NEW.actor_kind='user' and (NEW.user_id is null or NEW.user_id !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$') then raise exception 'Invalid audit actor'; end if;
  if NEW.source='database' then NEW.user_id := null; NEW.actor_kind := 'unattributed'; end if;
  return NEW;
end $$;
create trigger audit_metadata_only before insert on public.audit_logs for each row execute function private.audit_metadata_only();

create or replace function private.audit_append_only()
returns trigger language plpgsql set search_path = '' as $$
begin raise exception 'Audit is append-only'; end $$;
create trigger audit_append_only before update or delete on public.audit_logs for each row execute function private.audit_append_only();
revoke update, delete, truncate on public.audit_logs from service_role, anon, authenticated;

create or replace function private.ai_metadata_only()
returns trigger language plpgsql set search_path = '' as $$
begin NEW.input_excerpt := ''; NEW.output_excerpt := ''; NEW.tools_used := '[]'::jsonb; NEW.context := null; NEW.error_code := case when NEW.error_code is null then null else 'AI_ERROR' end; NEW.locale := case when NEW.locale in ('uz','ru','en','ja') then NEW.locale else 'uz' end; return NEW; end $$;
create trigger ai_metadata_only before insert or update on public.ai_interactions for each row execute function private.ai_metadata_only();
revoke all on function private.audit_metadata_only(), private.audit_append_only(), private.ai_metadata_only() from public, anon, authenticated, service_role;

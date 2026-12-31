begin;
-- Preserve the verified command unchanged. Its transaction locks/audit also
-- cover the minimal, tenant-bound actor-name projection below.
alter function public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) set schema private;
alter function private.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) rename to finance_accounts_command_v1;
revoke all on function private.finance_accounts_command_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid) from public,anon,authenticated,service_role;
create function public.finance_accounts_command(
 p_action text,p_actor uuid,p_session uuid,p_tenant text,p_id uuid,
 p_payload jsonb,p_key uuid,p_exp bigint,p_trace uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb; names jsonb;
begin
 result:=private.finance_accounts_command_v1(p_action,p_actor,p_session,p_tenant,p_id,p_payload,p_key,p_exp,p_trace);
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

begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(38);

-- Verify every required operation and ensure that neither browser role inherits
-- any of these new grants. No broad ALL TABLES/default privilege fallback.
select ok(has_table_privilege('service_role', 'public.' || expected.table_name, expected.operation),
  'service_role can ' || expected.operation || ' ' || expected.table_name)
from (values
 ('doc_templates','SELECT'),('subscriptions','SELECT'),('usage_tracking','SELECT'),
 ('ai_usage_logs','INSERT'),('ai_feedback','INSERT'),
 ('contact_requests','SELECT'),('contact_requests','INSERT'),('contact_requests','UPDATE'),
 ('knowledge_base','SELECT'),('knowledge_base','INSERT'),('knowledge_base','UPDATE'),('knowledge_base','DELETE')
) expected(table_name,operation);

select ok(not has_table_privilege(browser.role_name, 'public.' || expected.table_name, expected.operation),
  browser.role_name || ' cannot ' || expected.operation || ' ' || expected.table_name)
from (values ('anon'),('authenticated')) browser(role_name)
cross join (values
 ('doc_templates','SELECT'),('subscriptions','SELECT'),('usage_tracking','SELECT'),
 ('ai_usage_logs','INSERT'),('ai_feedback','INSERT'),
 ('contact_requests','SELECT'),('contact_requests','INSERT'),('contact_requests','UPDATE'),
 ('knowledge_base','SELECT'),('knowledge_base','INSERT'),('knowledge_base','UPDATE'),('knowledge_base','DELETE')
) expected(table_name,operation);

select ok(not has_table_privilege('service_role','private.support_access_requests','SELECT'),
  'service client cannot bypass approved JIT RPC');
select ok(not has_table_privilege('service_role','private.support_access_events','INSERT'),
  'service client cannot forge private JIT audit');
select * from finish();
rollback;

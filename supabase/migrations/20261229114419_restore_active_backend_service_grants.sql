-- Explicit grants for active bright-api paths on a fresh, opt-in Data API.
-- No browser, default, sequence, Storage or private/JIT grants are changed.
begin;

-- /doc-templates and /docs/generate; templates are maintained by migrations.
grant select on table public.doc_templates to service_role;
-- usage-tracking.ts and HR candidate quota read plan/current usage.
-- Mutations remain behind the existing service-only SECURITY DEFINER RPCs.
grant select on table public.subscriptions, public.usage_tracking to service_role;
-- insertAiUsageLog and /ai/feedback do not read or mutate existing log rows.
grant insert on table public.ai_usage_logs, public.ai_feedback to service_role;
-- Contact intake, platform list/health, invitation/status and registration.
grant select, insert, update on table public.contact_requests to service_role;
-- Existing global-only admin KB CRUD and knowledge-base service.
grant select, insert, update, delete on table public.knowledge_base to service_role;

-- No grants for unused/legacy tables (including Telegram and sales_bots).
-- Browser business access remains behind bright-api; prior RLS is unchanged.
commit;

import type { Context } from "npm:hono@4.13.3";

export function apiSuccess(
  c: Pick<Context, "json">,
  data: unknown,
  traceId: string,
  meta: Record<string, unknown> = {},
  status: 200 | 201 = 200,
) {
  return c.json(
    { data, meta: { success: true, trace_id: traceId, ...meta } },
    status,
  );
}

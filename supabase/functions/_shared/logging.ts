/**
 * Unified logging helper for observability.
 * JSON output for Supabase logs; optional DB writes.
 */

export type LogLevel = "debug" | "info" | "warn" | "error";

export type LogPayload = {
  level?: LogLevel;
  message: string;
  traceId?: string;
  tenantId?: string;
  userId?: string;
  category?: string;
  data?: Record<string, unknown>;
};

const SAFE_DATA = new Set([
  "method",
  "path",
  "status",
  "status_code",
  "duration_ms",
  "latency_ms",
  "success",
  "slow_query",
  "cached",
  "prompt_tokens",
  "completion_tokens",
]);
export function formatLog(p: LogPayload): string {
  const data = Object.fromEntries(
    Object.entries(p.data ?? {}).filter(([key, value]) =>
      SAFE_DATA.has(key) &&
      (typeof value === "boolean" ||
        typeof value === "number" && Number.isFinite(value) ||
        typeof value === "string" && /^[a-zA-Z0-9_/:.-]{1,160}$/.test(value))
    ),
  );
  return JSON.stringify({
    level: p.level ?? "info",
    message: p.message.slice(0, 160),
    traceId: p.traceId,
    tenantId: p.tenantId,
    userId: p.userId,
    category: p.category,
    ...(Object.keys(data).length ? { data } : {}),
    timestamp: new Date().toISOString(),
  });
}

export function logRequest(p: LogPayload): void {
  console.log(formatLog({ ...p, category: p.category ?? "request" }));
}

export function logAudit(p: LogPayload): void {
  console.log(formatLog({ ...p, category: p.category ?? "audit" }));
}

export function logAI(p: LogPayload): void {
  console.log(formatLog({ ...p, category: p.category ?? "ai" }));
}

export function logError(p: LogPayload): void {
  console.error(
    formatLog({ ...p, level: "error", category: p.category ?? "error" }),
  );
}

export function truncate(str: string, maxLen: number): string {
  if (!str || typeof str !== "string") return "";
  return str.length <= maxLen ? str : str.slice(0, maxLen);
}

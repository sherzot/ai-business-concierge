import { Hono } from "npm:hono@4.13.3";
import { businessCors } from "./cors.ts";
const origin = "https://ai-business-concierge1.netlify.app";
function app() {
  const a = new Hono();
  a.use("*", businessCors());
  a.post(
    "/finance/accounts/id/correction-approve",
    (c) => c.json({ requiresAuth: true }, 401),
  );
  return a;
}
Deno.test("browser Finance preflight explicitly permits idempotency and Auth headers", async () => {
  const r = await app().request("/finance/accounts/id/correction-approve", {
    method: "OPTIONS",
    headers: {
      Origin: origin,
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers":
        "authorization,content-type,x-tenant-id,x-user-id,idempotency-key",
    },
  });
  if (
    r.status !== 204 || r.headers.get("access-control-allow-origin") !== origin
  ) throw Error("Preflight denied");
  const h = r.headers.get("access-control-allow-headers")!.toLowerCase().split(
    ",",
  ).map((x) => x.trim());
  for (
    const key of [
      "authorization",
      "content-type",
      "x-tenant-id",
      "x-user-id",
      "idempotency-key",
    ]
  ) if (!h.includes(key)) throw Error("Missing " + key);
});
Deno.test("CORS refuses arbitrary origins and does not use wildcard", async () => {
  const r = await app().request("/finance/accounts/id/correction-approve", {
    method: "OPTIONS",
    headers: {
      Origin: "https://untrusted.example",
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "idempotency-key",
    },
  });
  if (r.headers.has("access-control-allow-origin")) {
    throw Error("Origin allowed");
  }
});
Deno.test("allowlisted browser receives Auth denial, not CORS failure", async () => {
  const r = await app().request("/finance/accounts/id/correction-approve", {
    method: "POST",
    headers: { Origin: origin, "Idempotency-Key": crypto.randomUUID() },
  });
  if (
    r.status !== 401 || r.headers.get("access-control-allow-origin") !== origin
  ) throw Error("Auth boundary hidden");
});

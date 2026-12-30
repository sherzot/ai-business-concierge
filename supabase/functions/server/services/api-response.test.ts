import { Hono } from "npm:hono@4.13.3";
import { apiSuccess } from "./api-response.ts";
function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Unexpected API response");
  }
}
Deno.test("success envelope preserves default HTTP200 and trace", async () => {
  const app = new Hono();
  app.get("/", (c) => apiSuccess(c, { id: "synthetic" }, "test-trace"));
  const result = await app.request("/");
  equal(result.status, 200);
  equal(await result.json(), {
    data: { id: "synthetic" },
    meta: { success: true, trace_id: "test-trace" },
  });
});
Deno.test("created response uses HTTP201 separately from metadata", async () => {
  const app = new Hono();
  app.post(
    "/",
    (c) => apiSuccess(c, { id: "synthetic" }, "test-trace", {}, 201),
  );
  const result = await app.request("/", { method: "POST" });
  equal(result.status, 201);
  equal(await result.json(), {
    data: { id: "synthetic" },
    meta: { success: true, trace_id: "test-trace" },
  });
});
Deno.test("success metadata remains compatible with existing idempotency flags", async () => {
  const app = new Hono();
  app.get("/", (c) => apiSuccess(c, [], "test-trace", { idempotent: true }));
  const result = await app.request("/");
  equal(result.status, 200);
  equal(await result.json(), {
    data: [],
    meta: { success: true, trace_id: "test-trace", idempotent: true },
  });
});

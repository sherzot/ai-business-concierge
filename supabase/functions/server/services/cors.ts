import { cors } from "npm:hono@4.13.3/cors";

// Explicit origins/headers only. Browsers preflight every Finance mutation.
export function businessCors() {
  return cors({
    origin: [
      "https://ai-business-concierge1.netlify.app",
      "http://localhost:5173",
      "http://localhost:4173",
    ],
    allowHeaders: [
      "Content-Type",
      "Authorization",
      "X-Tenant-Id",
      "X-User-Id",
      "X-Trace-Id",
      "Idempotency-Key",
    ],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  });
}

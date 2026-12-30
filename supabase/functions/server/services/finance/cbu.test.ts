import { CbuUnavailable, createCbuProvider, tashkentDate } from "./cbu.ts";
const now = new Date("2026-12-30T04:00:00Z");
function equal(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("CBU mismatch");
}
const row = { Ccy: "USD", Rate: "12301.66", Nominal: "1", Date: "30.12.2026" };
const response = (rows: unknown) =>
  new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
async function unavailable(fn: () => Promise<unknown>) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof CbuUnavailable) return;
    throw e;
  }
  throw new Error("Expected unavailable");
}
Deno.test("CBU requested-date URL is allowlisted and response preserves nominal/effective date", async () => {
  let url = "";
  const p = createCbuProvider(
    ((u) => {
      url = String(u);
      return Promise.resolve(
        response([{ ...row, Date: "29.12.2026", Nominal: "100" }]),
      );
    }) as typeof fetch,
    () => now,
  );
  const r = await p("USD", "2026-12-30");
  equal(url, "https://cbu.uz/uz/arkhiv-kursov-valyut/json/USD/2026-12-30/");
  equal([r.nominal, r.effectiveDate, r.fetchedAt], [
    "100",
    "2026-12-29",
    now.toISOString(),
  ]);
});
Deno.test("CBU caches only copied public evidence for60s, re-fetches after expiry", async () => {
  let ms = now.getTime(), calls = 0;
  const p = createCbuProvider(
    (() => {
      calls++;
      return Promise.resolve(response([row]));
    }) as typeof fetch,
    () => new Date(ms),
  );
  const a = await p("USD", "2026-12-30");
  a.rate = "1";
  equal((await p("USD", "2026-12-30")).rate, "12301.66");
  equal(calls, 1);
  ms += 60001;
  await p("USD", "2026-12-30");
  equal(calls, 2);
});
Deno.test("CBU rejects mismatched/duplicate/future/invalid evidence", async () => {
  for (
    const rows of [
      [],
      [row, row],
      [{ ...row, Ccy: "EUR" }],
      [{ ...row, Date: "31.12.2026" }],
      [{ ...row, Date: "30.02.2026" }],
      [{ ...row, Rate: "0" }],
      [{ ...row, Rate: 123 }],
      [{ ...row, Nominal: "0" }],
    ]
  ) {
    await unavailable(() =>
      createCbuProvider(
        (() => Promise.resolve(response(rows))) as typeof fetch,
        () => now,
      )("USD", "2026-12-30")
    );
  }
});
Deno.test("CBU bounds response bytes and refuses HTML/errors without fallback", async () => {
  for (
    const r of [
      new Response("x".repeat(32769), {
        headers: { "Content-Type": "application/json" },
      }),
      new Response("oops", { status: 503 }),
      new Response("<html>", { headers: { "Content-Type": "text/html" } }),
    ]
  ) {
    await unavailable(() =>
      createCbuProvider((() => Promise.resolve(r)) as typeof fetch, () => now)(
        "USD",
        "2026-12-30",
      )
    );
  }
});
Deno.test("CBU timeout covers a hanging response body", async () => {
  const p = createCbuProvider(
    ((_u, opts) =>
      Promise.resolve(
        new Response(
          new ReadableStream({
            start(c) {
              (opts as RequestInit | undefined)?.signal?.addEventListener(
                "abort",
                () => c.error(new Error("abort")),
              );
            },
          }),
          { headers: { "Content-Type": "application/json" } },
        ),
      )) as typeof fetch,
    () => now,
    10,
  );
  await unavailable(() => p("USD", "2026-12-30"));
});
Deno.test("Tashkent valuation date differs from UTC near midnight", () => {
  equal(tashkentDate(new Date("2026-12-30T19:01:00Z")), "2026-12-31");
});

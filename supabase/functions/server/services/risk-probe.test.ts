import { riskProbeResult, riskQueryData } from "./risk-probe.ts";
function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Unexpected probe result");
  }
}
Deno.test("query adapter awaits a PostgREST-like thenable without .catch", async () => {
  const value = { data: [{ tablename: "synthetic" }], error: null };
  const builder: PromiseLike<typeof value> = {
    then: (resolve, reject) => Promise.resolve(value).then(resolve, reject),
  };
  equal("catch" in builder, false);
  equal(await riskQueryData(() => builder), { data: value.data });
});
Deno.test("query adapter preserves successful scalar metadata and empty results", async () => {
  for (const data of [{ extnamespace: 2200 }, [], null]) {
    equal(await riskQueryData(() => Promise.resolve({ data, error: null })), {
      data,
    });
  }
});
Deno.test("query adapter treats resolved SDK errors as unavailable", async () => {
  equal(
    await riskQueryData(() =>
      Promise.resolve({
        data: { extnamespace: 2200 },
        error: { message: "synthetic private error" },
      })
    ),
    { data: null },
  );
});
Deno.test("query adapter catches asynchronous rejection", async () => {
  equal(
    await riskQueryData(() =>
      Promise.reject(new Error("synthetic private error"))
    ),
    { data: null },
  );
});
Deno.test("query adapter catches synchronous builder failure", async () => {
  equal(
    await riskQueryData(() => {
      throw new Error("synthetic private error");
    }),
    { data: null },
  );
});
for (const found of [true, false]) {
  Deno.test(`risk check accepts synchronous ${found}`, async () =>
    equal(await riskProbeResult(() => found), found));
  Deno.test(`risk check accepts asynchronous ${found}`, async () =>
    equal(await riskProbeResult(() => Promise.resolve(found)), found));
}
Deno.test("risk check handles a synchronous exception", async () => {
  equal(
    await riskProbeResult(() => {
      throw new Error("synthetic private error");
    }),
    false,
  );
});
Deno.test("risk check handles a rejected async probe", async () => {
  equal(
    await riskProbeResult(() =>
      Promise.reject(new Error("synthetic private error"))
    ),
    false,
  );
});

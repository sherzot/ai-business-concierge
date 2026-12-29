import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  authorizeMemberCreation,
  MemberManagementError,
  resetManagedMemberPassword,
  updateManagedMember,
} from "./member-management.ts";

const actor = { tenantId: "tenant-a", userId: "actor" };
type Row = { user_id: string; tenant_id: string; role: string; status: string };
const row = (
  user_id: string,
  role: string,
  tenant_id = "tenant-a",
  status = "active",
): Row => ({ user_id, role, tenant_id, status });

function fixture(
  rows: Row[],
  options: { dbError?: boolean; authError?: boolean; conflict?: boolean } = {},
) {
  const calls: string[] = [];
  const saved: Record<string, unknown>[] = [];
  const from = (table: string) => {
    if (table !== "user_tenants") throw new Error("Unexpected table");
    const filters: Record<string, unknown> = {};
    let update: Record<string, unknown> | undefined;
    const result = () => {
      const found = rows.filter((r) =>
        Object.entries(filters).every(([k, v]) => r[k as keyof Row] === v)
      );
      return {
        data: found.map((row) => ({ ...row })),
        error: options.dbError ? { message: "PRIVATE_DB_ERROR" } : null,
      };
    };
    const builder = {
      select: (_fields: string) => builder,
      eq: (key: string, value: unknown) => {
        filters[key] = value;
        return builder;
      },
      update: (value: Record<string, unknown>) => {
        update = value;
        if (options.conflict) {
          const target = rows.find((r) => r.user_id === "target");
          if (target) target.role = "leader";
        }
        return builder;
      },
      maybeSingle: () => {
        calls.push("update");
        const matches = result();
        if (!matches.error && matches.data.length && update) saved.push(update);
        return Promise.resolve({
          data: matches.data[0] ?? null,
          error: matches.error,
        });
      },
      then: <T>(resolve: (value: ReturnType<typeof result>) => T) =>
        Promise.resolve(result()).then(resolve),
    };
    return builder;
  };
  const authResult = () => ({
    error: options.authError ? { message: "PRIVATE_AUTH_ERROR" } : null,
  });
  const db = {
    from,
    auth: {
      admin: {
        updateUserById: (_id: string, _input: unknown) => {
          calls.push("set-password");
          return Promise.resolve(authResult());
        },
        getUserById: (_id: string) => {
          calls.push("get-user");
          return Promise.resolve({
            ...authResult(),
            data: { user: { email: "synthetic@example.test" } },
          });
        },
      },
      resetPasswordForEmail: (
        _email: string,
        input: { redirectTo: string },
      ) => {
        calls.push(input.redirectTo);
        return Promise.resolve(authResult());
      },
    },
  } as unknown as SupabaseClient;
  return { db, calls, saved };
}

function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}

async function rejects(
  action: () => Promise<unknown>,
  status: number,
  code?: string,
) {
  try {
    await action();
  } catch (error) {
    if (!(error instanceof MemberManagementError)) throw error;
    equal(error.status, status);
    if (code) equal(error.code, code);
    if (error.message.includes("PRIVATE_")) {
      throw new Error("Private error leaked");
    }
    return;
  }
  throw new Error("Expected rejection");
}

const reset = (db: SupabaseClient, target = "target", mode = "set") =>
  resetManagedMemberPassword(db, actor, target, {
    mode,
    new_password: "Synthetic-password-123",
  }, "https://app.example.test");

for (const mode of ["set", "link"]) {
  Deno.test(`member reset ${mode}: foreign target denied before Auth`, async () => {
    const f = fixture([
      row("actor", "hr"),
      row("target", "employee", "tenant-b"),
    ]);
    await rejects(() => reset(f.db, "target", mode), 404);
    equal(f.calls, []);
  });
  Deno.test(`member reset ${mode}: shared global identity denied before Auth`, async () => {
    const f = fixture([
      row("actor", "leader"),
      row("target", "employee"),
      row("target", "employee", "tenant-b", "blocked"),
    ]);
    await rejects(() => reset(f.db, "target", mode), 403);
    equal(f.calls, []);
  });
  Deno.test(`member reset ${mode}: local employee succeeds`, async () => {
    const f = fixture([row("actor", "hr"), row("target", "employee")]);
    const result = await reset(f.db, "target", mode);
    equal(result.status, mode === "set" ? "password_set" : "reset_link_sent");
    equal(
      f.calls,
      mode === "set"
        ? ["set-password"]
        : ["get-user", "https://app.example.test/reset-password"],
    );
  });
}

for (
  const targetRole of [
    "leader",
    "company_admin",
    "super_admin",
    "sub_admin",
    "unknown",
  ]
) {
  Deno.test(`member management protects target role ${targetRole}`, async () => {
    const f = fixture([row("actor", "leader"), row("target", targetRole)]);
    await rejects(() => reset(f.db), 403);
    await rejects(
      () => updateManagedMember(f.db, actor, "target", { role: "employee" }),
      403,
    );
    equal(f.calls, []);
  });
}

Deno.test("member management denies global super-admin context without local delegation", async () => {
  const f = fixture([
    row("actor", "super_admin", "platform"),
    row("target", "employee"),
  ]);
  await rejects(() => reset(f.db), 403);
  await rejects(
    () => updateManagedMember(f.db, actor, "target", { role: "hr" }),
    403,
  );
  await rejects(() => authorizeMemberCreation(f.db, actor, "employee"), 403);
  equal(f.calls, []);
});

Deno.test("member management denies self, inactive caller and non-manager", async () => {
  for (
    const rows of [[row("actor", "hr")], [
      row("actor", "leader", "tenant-a", "blocked"),
    ], [row("actor", "employee")]]
  ) {
    const f = fixture([...rows, row("target", "employee")]);
    await rejects(
      () =>
        reset(
          f.db,
          rows[0].status === "active" && rows[0].role === "hr"
            ? "actor"
            : "target",
        ),
      403,
    );
    equal(f.calls, []);
  }
});

Deno.test("HR cannot elevate staff through edit or creation", async () => {
  const f = fixture([row("actor", "hr"), row("target", "employee")]);
  for (
    const role of [
      "leader",
      "company_admin",
      "super_admin",
      "sub_admin",
      "hr",
      "accounting",
      "department_head",
    ]
  ) {
    await rejects(
      () => updateManagedMember(f.db, actor, "target", { role }),
      403,
    );
    await rejects(() => authorizeMemberCreation(f.db, actor, role), 403);
  }
  equal(f.calls, []);
});

Deno.test("HR cannot downgrade privileged staff or rename them", async () => {
  const f = fixture([row("actor", "hr"), row("target", "accounting")]);
  await rejects(
    () => updateManagedMember(f.db, actor, "target", { full_name: "Renamed" }),
    403,
  );
  equal(f.calls, []);
});

Deno.test("leader and company_admin may grant lower tenant roles only", async () => {
  for (const caller of ["leader", "company_admin"]) {
    const f = fixture([row("actor", caller), row("target", "employee")]);
    await updateManagedMember(f.db, actor, "target", {
      role: "hr",
      full_name: "  Synthetic  ",
    });
    equal(f.saved, [{ role: "hr", full_name: "Synthetic" }]);
    await authorizeMemberCreation(f.db, actor, "accounting");
    await rejects(() => authorizeMemberCreation(f.db, actor, "leader"), 403);
  }
});

Deno.test("HR can update and invite ordinary employee", async () => {
  const f = fixture([row("actor", "hr"), row("target", "employee")]);
  await authorizeMemberCreation(f.db, actor, "employee");
  await updateManagedMember(f.db, actor, "target", {
    role: "employee",
    full_name: "Synthetic",
  });
  equal(f.saved.length, 1);
});

Deno.test("protected global admin assignment denies local employee management", async () => {
  const f = fixture([
    row("actor", "leader"),
    row("target", "employee"),
    row("target", "super_admin", "platform"),
  ]);
  await rejects(
    () => updateManagedMember(f.db, actor, "target", { role: "hr" }),
    403,
  );
  equal(f.calls, []);
});

Deno.test("membership conflict and DB failure fail closed", async () => {
  const rows = [row("actor", "leader"), row("target", "employee")];
  const conflict = fixture(rows, { conflict: true });
  await rejects(
    () => updateManagedMember(conflict.db, actor, "target", { role: "hr" }),
    409,
    "MEMBERSHIP_CONFLICT",
  );
  equal(conflict.saved, []);
  const unavailable = fixture(rows, { dbError: true });
  await rejects(() => reset(unavailable.db), 500, "DB_ERROR");
  equal(unavailable.calls, []);
});

Deno.test("invalid mode, password type and short password never call Auth", async () => {
  const f = fixture([row("actor", "leader"), row("target", "employee")]);
  for (
    const input of [null, [], { mode: "other" }, {
      mode: "set",
      new_password: [],
    }, { mode: "set", new_password: "short" }]
  ) {
    await rejects(
      () =>
        resetManagedMemberPassword(
          f.db,
          actor,
          "target",
          input,
          "https://app.example.test",
        ),
      422,
    );
  }
  equal(f.calls, []);
});

Deno.test("Auth failure has safe error and no success result", async () => {
  const f = fixture([row("actor", "leader"), row("target", "employee")], {
    authError: true,
  });
  await rejects(() => reset(f.db), 500, "AUTH_ERROR");
});

Deno.test("role edit rejects foreign target and self without writes", async () => {
  const f = fixture([
    row("actor", "leader"),
    row("target", "employee", "tenant-b"),
  ]);
  await rejects(
    () => updateManagedMember(f.db, actor, "target", { role: "hr" }),
    404,
  );
  await rejects(
    () => updateManagedMember(f.db, actor, "actor", { role: "employee" }),
    403,
  );
  equal(f.calls, []);
});

Deno.test("blocked and terminated targets cannot be edited or reset", async () => {
  for (const status of ["blocked", "terminated"]) {
    const f = fixture([
      row("actor", "leader"),
      row("target", "employee", "tenant-a", status),
    ]);
    await rejects(() => reset(f.db), 403);
    await rejects(
      () => updateManagedMember(f.db, actor, "target", { role: "hr" }),
      403,
    );
    equal(f.calls, []);
  }
});

Deno.test("invalid member edits do not write and missing caller is unauthenticated", async () => {
  const f = fixture([row("actor", "leader"), row("target", "employee")]);
  for (const input of [null, [], {}, { full_name: 23 }, { full_name: "x" }]) {
    await rejects(() => updateManagedMember(f.db, actor, "target", input), 422);
  }
  await rejects(
    () => authorizeMemberCreation(f.db, { tenantId: "tenant-a" }, "employee"),
    401,
  );
  equal(f.calls, []);
});

Deno.test("password reset defaults to trusted application link", async () => {
  const f = fixture([row("actor", "leader"), row("target", "employee")]);
  await resetManagedMemberPassword(
    f.db,
    actor,
    "target",
    {},
    "https://app.example.test/",
  );
  equal(f.calls, ["get-user", "https://app.example.test/reset-password"]);
});

Deno.test("role audit outage prevents membership mutation after authorization", async () => {
  const f = fixture([row("actor", "leader"), row("target", "employee")]);
  let caught = false;
  try {
    await updateManagedMember(
      f.db,
      actor,
      "target",
      { role: "hr" },
      () => Promise.reject(new Error("AUDIT_UNAVAILABLE")),
    );
  } catch (e) {
    caught = e instanceof Error && e.message === "AUDIT_UNAVAILABLE";
  }
  equal(caught, true);
  equal(f.calls, []);
  equal(f.saved, []);
});
Deno.test("password audit outage prevents credential/email side effects", async () => {
  for (const mode of ["set", "link"]) {
    const f = fixture([row("actor", "leader"), row("target", "employee")]);
    let caught = false;
    try {
      await resetManagedMemberPassword(
        f.db,
        actor,
        "target",
        { mode, new_password: "Synthetic-password-123!" },
        "https://example.test",
        () => Promise.reject(new Error("AUDIT_UNAVAILABLE")),
      );
    } catch (e) {
      caught = e instanceof Error && e.message === "AUDIT_UNAVAILABLE";
    }
    equal(caught, true);
    equal(f.calls.filter((c) => c !== "get-user"), []);
  }
});

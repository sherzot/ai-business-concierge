import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
for (
  const [label, url, project, error] of [
    [
      "remote target",
      "https://ufhepwdkjqptjvxrmpjn.supabase.co",
      "g1-auth-acceptance-20261229",
      /127\.0\.0\.1/,
    ],
    [
      "wrong Docker project",
      "http://127.0.0.1:54321",
      "unrelated-project",
      /unrelated-project/,
    ],
  ]
) {
  test(`local seed refuses ${label} before credentials, SQL or HTTP`, () => {
    const dir = mkdtempSync(join(tmpdir(), "local-seed-guard-")),
      vault = join(dir, "credentials.json"),
      marker = join(dir, "sql-was-called");
    writeFileSync(
      join(dir, "supabase"),
      `#!${process.execPath}\nconsole.log(${
        JSON.stringify(JSON.stringify({ API_URL: url }))
      });\n`,
      { mode: 0o700 },
    );
    writeFileSync(
      join(dir, "docker"),
      `#!${process.execPath}\nif(process.argv[2]!=="inspect"){require("node:fs").writeFileSync(${
        JSON.stringify(marker)
      },"unexpected");process.exit(99);}console.log(${
        JSON.stringify(project)
      });\n`,
      { mode: 0o700 },
    );
    const r = spawnSync(process.execPath, [
      fileURLToPath(new URL("./seed-local-business.mjs", import.meta.url)),
      dir,
      vault,
    ], {
      encoding: "utf8",
      env: { ...process.env, PATH: dir + ":" + process.env.PATH },
    });
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, error);
    assert.equal(existsSync(vault), false);
    assert.equal(existsSync(marker), false);
  });
}

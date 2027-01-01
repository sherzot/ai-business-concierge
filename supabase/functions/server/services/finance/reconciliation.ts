import { FinanceValidationError } from "./foundation.ts";
import { arapDate } from "./arap.ts";
export const CSV_LIMIT = 5 * 1024 * 1024;
export const CSV_ROWS = 10000;
export type BankLine = {
  ordinal: number;
  externalId: string;
  bookDate: string;
  valueDate: string;
  direction: string;
  amount: string;
  currency: string;
  reference: string;
};
const fail = (): never => {
  throw new FinanceValidationError("FINANCE_INVALID_CSV");
};
const fields = [
  "external_id",
  "book_date",
  "value_date",
  "direction",
  "amount",
  "currency",
  "reference",
];
export function parseBankCsv(raw: unknown): BankLine[] {
  if (
    typeof raw !== "string" ||
    new TextEncoder().encode(raw).length > CSV_LIMIT ||
    (raw.includes(String.fromCharCode(0)) || raw.includes("\uFFFD"))
  ) return fail();
  const source = raw.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false, closed = false;
  const end = () => {
    row.push(cell);
    if (row.length !== 7 || cell.length > 500) fail();
    rows.push(row);
    if (rows.length > CSV_ROWS + 1) fail();
    row = [];
    cell = "";
    closed = false;
  };
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quoted) {
      if (c === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else cell += c;
    } else if (c === '"') {
      if (cell || closed) fail();
      quoted = true;
    } else if (c === ",") {
      row.push(cell);
      if (row.length > 7) fail();
      cell = "";
      closed = false;
    } else if (c === "\n" || c === "\r") {
      if (c === "\r") {
        if (source[i + 1] !== "\n") fail();
        i++;
      }
      end();
    } else {
      if (closed) fail();
      cell += c;
    }
    if (cell.length > 500) fail();
  }
  if (quoted) fail();
  if (cell || row.length || closed) end();
  if (rows.length < 2 || rows[0].join(",") !== fields.join(",")) fail();
  return rows.slice(1).map((r, i) => {
    const [
      externalId,
      bookDate,
      valueDate,
      direction,
      amount,
      currency,
      reference,
    ] = r;
    if (
      /^[=+@-]/.test(externalId.trim()) || /^[=+@-]/.test(reference.trim()) ||
      externalId.length > 100 || !arapDate(bookDate) || !arapDate(valueDate) ||
      !["credit", "debit"].includes(direction) ||
      !/^(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(amount) ||
      !/[1-9]/.test(amount) || currency !== "UZS" || !reference.trim() ||
      reference.length > 100 ||
      [...(externalId + reference)].some((c) =>
        c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127
      )
    ) fail();
    const [whole, fraction = ""] = amount.split(".");
    return {
      ordinal: i + 1,
      externalId,
      bookDate,
      valueDate,
      direction,
      amount: whole + "." + fraction.padEnd(2, "0"),
      currency,
      reference,
    };
  });
}
export function reconciliationPayload(action: string, value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return fail();
  }
  const p = value as Record<string, unknown>;
  const allowed: Record<string, string[]> = {
    upload: [
      "accountId",
      "bank",
      "statementRef",
      "accountRef",
      "dateFrom",
      "dateTo",
      "opening",
      "closing",
      "csv",
      "distinctRows",
      "duplicateReason",
    ],
    submit: ["expectedVersion"],
    approve: ["expectedVersion", "sourceVerified"],
    withdraw: ["expectedVersion"],
    reject: ["expectedVersion", "reason"],
    match: ["batchId", "lineId", "effectId", "reason"],
    unmatch: ["matchId", "reason"],
  };
  if (
    !allowed[action] || Object.keys(p).some((k) => !allowed[action].includes(k))
  ) return fail();
  if (action === "upload") {
    if (
      p.bank !== "Xalq banki" || typeof p.accountId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        .test(p.accountId)
    ) return fail();
    const lines = parseBankCsv(p.csv);
    for (const k of ["bank", "statementRef", "accountRef"]) {
      if (
        typeof p[k] !== "string" || !(p[k] as string).trim() ||
        (p[k] as string).length > 100
      ) return fail();
    }
    for (const k of ["dateFrom", "dateTo"]) {
      if (typeof p[k] !== "string" || !arapDate(p[k] as string)) return fail();
    }
    for (const k of ["opening", "closing"]) {
      if (
        typeof p[k] !== "string" ||
        !/^-?(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(p[k] as string)
      ) return fail();
    }
    if (
      !Array.isArray(p.distinctRows) || p.distinctRows.length > CSV_ROWS ||
      p.distinctRows.some((x) =>
        !Number.isInteger(x) || x < 1 || x > lines.length
      ) || new Set(p.distinctRows).size !== p.distinctRows.length ||
      typeof p.duplicateReason !== "string" || p.duplicateReason.length > 500 ||
      (p.distinctRows.length > 0 && !p.duplicateReason.trim())
    ) return fail();
    return { ...p, lines, adapter: "synthetic-csv-v1" };
  }
  if (
    ["submit", "approve", "withdraw", "reject"].includes(action) &&
    (!Number.isSafeInteger(p.expectedVersion) || Number(p.expectedVersion) < 1)
  ) return fail();
  if (action === "approve" && p.sourceVerified !== true) {
    throw new FinanceValidationError("FINANCE_SOURCE_REQUIRED");
  }
  if (
    ["reject", "match", "unmatch"].includes(action) &&
    (typeof p.reason !== "string" || !p.reason.trim() || p.reason.length > 500)
  ) return fail();
  for (const k of ["accountId", "batchId", "lineId", "effectId", "matchId"]) {
    if (
      k in p &&
      (typeof p[k] !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
          .test(p[k] as string))
    ) return fail();
  }
  if (
    action === "match" &&
      !["batchId", "lineId", "effectId"].every((k) => k in p) ||
    action === "unmatch" && !p.matchId
  ) return fail();
  return p;
}

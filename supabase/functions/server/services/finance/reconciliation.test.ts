import {
  CSV_LIMIT,
  parseBankCsv,
  reconciliationPayload,
} from "./reconciliation.ts";
const head =
  "external_id,book_date,value_date,direction,amount,currency,reference";
const csv = head +
  '\r\nXB1,2027-01-01,2027-01-01,credit,100.5,UZS,"Invoice, one"\r\n';
const check = (v: unknown) => {
  if (!v) throw Error("Assertion failed");
};
function deny(fn: () => unknown) {
  try {
    fn();
  } catch (e) {
    check((e as Error).message === "FINANCE_INVALID_CSV");
    return;
  }
  throw Error("Expected CSV rejection");
}
Deno.test("CSV exact decimal normalization, BOM, CRLF and quoted fields", () => {
  const rows = parseBankCsv("\uFEFF" + csv);
  check(
    rows.length === 1 && rows[0].amount === "100.50" &&
      rows[0].reference === "Invoice, one" && rows[0].ordinal === 1,
  );
});
Deno.test("CSV rejects ambiguous date, FX, float notation, precision, zero and malformed quotes", () => {
  for (
    const input of [
      csv.replace("2027-01-01", "01/01/27"),
      csv.replace("UZS", "USD"),
      csv.replace("100.5", "1e2"),
      csv.replace("100.5", "1.001"),
      csv.replace("100.5", "0"),
      csv.replace("credit", "income"),
      csv.replace('"Invoice, one"', '"missing'),
      csv.replace("external_id", "unknown"),
      csv + "\n",
      csv + "\0",
      csv.replace("XB1", "=HYPERLINK()"),
    ]
  ) deny(() => parseBankCsv(input));
});
Deno.test("CSV bounded bytes, rows and cell size", () => {
  deny(() => parseBankCsv("x".repeat(CSV_LIMIT + 1)));
  const row = "\n,2027-01-01,2027-01-01,credit,1,UZS,a";
  deny(() => parseBankCsv(head + row.repeat(10001)));
  deny(() => parseBankCsv(csv.replace("XB1", "x".repeat(501))));
  check(parseBankCsv(head + row.repeat(10000)).length === 10000);
});
Deno.test("upload uses Xalq banki synthetic contract and rejects extra trusted fields", () => {
  const p = {
    accountId: "11111111-1111-4111-8111-111111111111",
    bank: "Xalq banki",
    statementRef: "S1",
    accountRef: "XB",
    dateFrom: "2027-01-01",
    dateTo: "2027-01-01",
    opening: "0",
    closing: "100.5",
    csv,
    distinctRows: [],
    duplicateReason: "",
  };
  const r = reconciliationPayload("upload", p);
  check(r.adapter === "synthetic-csv-v1" && Array.isArray(r.lines));
  deny(() => reconciliationPayload("upload", { ...p, bank: "Other bank" }));
  deny(() => reconciliationPayload("upload", { ...p, accountId: "bad" }));
  deny(() => reconciliationPayload("upload", { ...p, lines: [] }));
  deny(() =>
    reconciliationPayload("upload", {
      ...p,
      distinctRows: [2],
      duplicateReason: "no row",
    })
  );
});
Deno.test("approval and match payload need version, source and UUID identity", () => {
  deny(() => reconciliationPayload("approve", {}));
  deny(() =>
    reconciliationPayload("match", {
      batchId: "bad",
      lineId: "bad",
      effectId: "bad",
      reason: "x",
    })
  );
  deny(() => reconciliationPayload("unmatch", { reason: "x" }));
  check(
    reconciliationPayload("submit", { expectedVersion: 1 }).expectedVersion ===
      1,
  );
});

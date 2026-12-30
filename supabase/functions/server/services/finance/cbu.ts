import { decimalAmount, financeCurrency } from "./foundation.ts";
export class CbuUnavailable extends Error {
  constructor() {
    super("CBU_UNAVAILABLE");
  }
}
export function tashkentDate(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const field = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${field("year")}-${field("month")}-${field("day")}`;
}
export type CbuEvidence = {
  source: "CBU";
  currency: string;
  rate: string;
  nominal: string;
  effectiveDate: string;
  fetchedAt: string;
  applicability: "confirmed_for_valuation_date";
};
export function createCbuProvider(
  fetcher: typeof fetch = fetch,
  clock = () => new Date(),
  timeoutMs = 8000,
) {
  // Public rate evidence only. Never cache amounts, identities, tenants or calculation results.
  const cache = new Map<string, { at: number; value: CbuEvidence }>();
  return async (
    input: unknown,
    valuationDate: string,
  ): Promise<CbuEvidence> => {
    const currency = financeCurrency(input);
    if (currency === "UZS" || !/^\d{4}-\d{2}-\d{2}$/.test(valuationDate)) {
      throw new CbuUnavailable();
    }
    const key = `${currency}:${valuationDate}`, now = clock();
    for (const [k, v] of cache) {
      if (now.getTime() - v.at >= 60000 || now.getTime() < v.at) {
        cache.delete(k);
      }
    }
    const saved = cache.get(key);
    if (saved) return { ...saved.value };
    const abort = new AbortController(),
      timer = setTimeout(() => abort.abort(), timeoutMs);
    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
    try {
      const response = await fetcher(
        `https://cbu.uz/uz/arkhiv-kursov-valyut/json/${currency}/${valuationDate}/`,
        {
          signal: abort.signal,
          redirect: "error",
          headers: { Accept: "application/json" },
        },
      );
      if (
        !response.ok || !response.body ||
        !response.headers.get("content-type")?.includes("application/json")
      ) throw new CbuUnavailable();
      reader = response.body.getReader();
      let size = 0, text = "";
      const decoder = new TextDecoder("utf-8", { fatal: true });
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 32768) throw new CbuUnavailable();
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
      const rows: unknown = JSON.parse(text);
      if (!Array.isArray(rows) || rows.length !== 1) throw new CbuUnavailable();
      const row = rows[0];
      if (
        !row || typeof row !== "object" || row.Ccy !== currency ||
        typeof row.Date !== "string" || !/^\d{2}\.\d{2}\.\d{4}$/.test(row.Date)
      ) throw new CbuUnavailable();
      const [day, month, year] = row.Date.split("."),
        effectiveDate = `${year}-${month}-${day}`;
      const parsed = new Date(`${effectiveDate}T00:00:00Z`);
      if (
        !Number.isFinite(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== effectiveDate ||
        effectiveDate > valuationDate
      ) throw new CbuUnavailable();
      const rate = decimalAmount(row.Rate);
      if (
        rate.startsWith("-") || !/[1-9]/.test(rate) ||
        typeof row.Nominal !== "string" || !/^[1-9]\d{0,8}$/.test(row.Nominal)
      ) throw new CbuUnavailable();
      const value: CbuEvidence = {
        source: "CBU",
        currency,
        rate,
        nominal: row.Nominal,
        effectiveDate,
        fetchedAt: clock().toISOString(),
        applicability: "confirmed_for_valuation_date",
      };
      if (cache.size >= 8) cache.clear();
      cache.set(key, { at: now.getTime(), value });
      return { ...value };
    } catch {
      throw new CbuUnavailable();
    } finally {
      clearTimeout(timer);
      await reader?.cancel().catch(() => {});
    }
  };
}

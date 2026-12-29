// PostgREST builders are PromiseLike, not native Promises. Keep the legacy
// scanner's no-data fallback without relying on a non-existent .catch method.
export async function riskQueryData(
  query: () => PromiseLike<{ data: unknown; error?: unknown }>,
): Promise<{ data: unknown }> {
  try {
    const result = await query();
    return { data: result.error ? null : result.data };
  } catch {
    return { data: null };
  }
}

export async function riskProbeResult(
  probe: () => boolean | PromiseLike<boolean>,
): Promise<boolean> {
  try {
    return await probe();
  } catch {
    return false;
  }
}

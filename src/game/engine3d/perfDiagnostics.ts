/** Opt-in timing for diagnosing game frame spikes. Enable with `?perf=1`. */
export const PERF_DIAGNOSTICS_ENABLED =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("perf") === "1";

export function reportPerfSpike(
  label: string,
  durationMs: number,
  thresholdMs: number,
  details?: Record<string, number | string>
) {
  if (!PERF_DIAGNOSTICS_ENABLED || durationMs < thresholdMs) return;
  const suffix = details ? ` ${JSON.stringify(details)}` : "";
  // Keep opt-in profiling from producing warning stack traces for every slow
  // frame; repeated RAF async stacks make the console output huge and noisy.
  console.info(`[perf] ${label}: ${durationMs.toFixed(2)} ms${suffix}`);
}

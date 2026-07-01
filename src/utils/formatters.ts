/**
 * Format a follower/view count into a compact human-readable string.
 * e.g. 1_500_000 → "1.5M", 45_000 → "45K", 800 → "800"
 */
export function formatNumber(count: number): string {
  if (count >= 1_000_000) return (count / 1_000_000).toFixed(1) + "M";
  if (count >= 1_000) return (count / 1_000).toFixed(1) + "K";
  return count.toLocaleString();
}

/**
 * Format an engagement rate stored as a decimal fraction (0–1).
 * e.g. 0.0121 → "1.21%"
 * Bug fix: was incorrectly multiplied by 10,000 in the original code.
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || rate === null) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}

/** Legacy alias kept for any callers that used the old name. */
export const formatFollowers = formatNumber;

import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

// ─── Raw data map ─────────────────────────────────────────────────────────────

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  return getSearchData(platform).accounts.map(
    (item) => item.account.user_profile
  );
}

/**
 * Resolve the best display identifier for a profile.
 * YouTube channels may omit `username` — fall back to `handle`, then `custom_name`.
 */
export function resolveUsername(
  profile: Pick<UserProfileSummary, "username" | "handle" | "custom_name">
): string {
  return profile.username ?? profile.handle ?? profile.custom_name ?? "unknown";
}

/**
 * Filter profiles by username/handle OR fullname.
 * Both comparisons are case-insensitive.
 * Falls back to `handle`/`custom_name` when `username` is missing.
 */
export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  if (!query.trim()) return profiles;
  const q = query.toLowerCase();
  return profiles.filter((p) => {
    const display = resolveUsername(p).toLowerCase();
    return display.includes(q) || p.fullname.toLowerCase().includes(q);
  });
}

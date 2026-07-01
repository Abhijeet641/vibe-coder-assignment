export type Platform = "instagram" | "youtube" | "tiktok";

// ─── Search / List Data ───────────────────────────────────────────────────────

export interface UserProfileSummary {
  user_id: string;
  /** May be absent for some YouTube channels — use `handle` or `custom_name` as fallback. */
  username?: string;
  url: string;
  picture: string;
  fullname: string;
  is_verified: boolean;
  followers: number;
  engagements?: number;
  engagement_rate?: number;
  handle?: string;
  custom_name?: string;
  avg_views?: number;
}

export interface SearchAccount {
  account: {
    user_profile: UserProfileSummary;
    audience_source: string;
  };
}

export interface SearchData {
  total: number;
  accounts: SearchAccount[];
}

// ─── Profile Detail ───────────────────────────────────────────────────────────

export interface FullUserProfile extends UserProfileSummary {
  type?: string;
  description?: string;
  is_business?: boolean;
  posts_count?: number;
  avg_likes?: number;
  avg_comments?: number;
  avg_reels_plays?: number;
  gender?: string;
  age_group?: string;
}

export interface ProfileDetailResponse {
  cached?: boolean;
  data: {
    success: boolean;
    user_profile: FullUserProfile;
  };
}

// ─── Selected List ────────────────────────────────────────────────────────────

export interface SelectedInfluencer {
  /** Composite key: `${user_id}::${platform}` */
  id: string;
  user_id: string;
  username: string;
  fullname: string;
  picture: string;
  platform: Platform;
  followers: number;
  is_verified: boolean;
  engagement_rate?: number;
}

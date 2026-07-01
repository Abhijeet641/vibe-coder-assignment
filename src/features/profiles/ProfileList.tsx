import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProfileCard } from "./ProfileCard";
import type { Platform, UserProfileSummary } from "@/types";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  searchQuery: string;
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptySearchState({ query }: { query: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
      <h2 className="text-lg font-semibold text-gray-200 mb-2">
        No results for &ldquo;{query}&rdquo;
      </h2>
      <p className="text-sm text-gray-500 max-w-xs">
        Try a different name or username, or clear the search to browse all
        influencers.
      </p>
    </motion.div>
  );
}

// ─── List ─────────────────────────────────────────────────────────────────────

export const ProfileList = memo(function ProfileList({
  profiles,
  platform,
  searchQuery,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="grid grid-cols-1">
        <EmptySearchState query={searchQuery} />
      </div>
    );
  }

  return (
    <div
      role="feed"
      aria-label="Influencer search results"
      aria-live="polite"
      className="grid grid-cols-1 lg:grid-cols-2 gap-3"
    >
      <AnimatePresence mode="popLayout">
        {profiles.map((profile) => (
          <ProfileCard
            key={`${profile.user_id}::${platform}`}
            profile={profile}
            platform={platform}
            searchQuery={searchQuery}
          />
        ))}
      </AnimatePresence>
    </div>
  );
});

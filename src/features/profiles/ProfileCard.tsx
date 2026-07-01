import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { RiAddLine, RiCheckLine } from "react-icons/ri";
import { toast } from "react-hot-toast";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";
import { formatNumber, formatEngagementRate } from "@/utils/formatters";
import { resolveUsername } from "@/utils/dataHelpers";
import { PLATFORM_META } from "@/constants/platforms";
import { useSelectedStore, useIsSelected } from "@/store/useSelectedStore";
import type { Platform, UserProfileSummary, SelectedInfluencer } from "@/types";

// ─── Highlight helper ─────────────────────────────────────────────────────────

function HighlightText({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  if (!query.trim()) return <>{text}</>;

  // Escape any regex special characters in the user query
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // Use global flag only for split (safe — split resets lastIndex internally)
  const splitRegex = new RegExp(`(${escaped})`, "gi");
  // Use a separate non-global regex for the match test inside map
  const matchRegex = new RegExp(`^${escaped}$`, "i");

  const parts = text.split(splitRegex);

  return (
    <>
      {parts.map((part, i) =>
        matchRegex.test(part) ? (
          <mark
            key={i}
            className="bg-indigo-500/30 text-indigo-200 rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}


// ─── ProfileCard ──────────────────────────────────────────────────────────────

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  searchQuery: string;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  platform,
  searchQuery,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const { addInfluencer, removeInfluencer } = useSelectedStore();
  const displayName = resolveUsername(profile);
  const compositeId = `${profile.user_id}::${platform}`;
  const isSelected = useIsSelected(compositeId);
  const platformMeta = PLATFORM_META[platform];

  const handleCardClick = useCallback(() => {
    navigate(`/profile/${displayName}?platform=${platform}`);
  }, [navigate, displayName, platform]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleCardClick();
      }
    },
    [handleCardClick]
  );

  const handleToggleSelected = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (isSelected) {
        removeInfluencer(compositeId);
        toast(`Removed @${displayName}`, {
          icon: "✕",
          style: { background: "#1f2937", color: "#f3f4f6", border: "1px solid #374151" },
        });
      } else {
        const influencer: SelectedInfluencer = {
          id: compositeId,
          user_id: profile.user_id,
          username: displayName,
          fullname: profile.fullname,
          picture: profile.picture,
          platform,
          followers: profile.followers,
          is_verified: profile.is_verified,
          engagement_rate: profile.engagement_rate,
        };
        addInfluencer(influencer);
        toast.success(`Added @${displayName}`, {
          style: { background: "#1f2937", color: "#f3f4f6", border: "1px solid #374151" },
        });
      }
    },
    [isSelected, compositeId, profile, platform, displayName, addInfluencer, removeInfluencer]
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      role="article"
      tabIndex={0}
      aria-label={`View profile of ${profile.fullname} (@${displayName})`}
      className={cn(
        "group relative flex items-center gap-4 p-4 rounded-xl cursor-pointer",
        "bg-gray-900 border border-gray-800",
        "hover:border-gray-700 hover:bg-gray-800/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
        "transition-colors duration-200"
      )}
    >
      {/* Avatar */}
      <Avatar src={profile.picture} alt={profile.fullname} size="md" />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-sm font-semibold text-gray-100 truncate">
            @<HighlightText text={displayName} query={searchQuery} />
          </span>
          {profile.is_verified && (
            <Badge variant="verified" aria-label="Verified account">
              ✓
            </Badge>
          )}
          <Badge
            variant="platform"
            className={cn("ml-auto", platformMeta.color, platformMeta.bgColor, platformMeta.borderColor)}
          >
            {platformMeta.icon} {platformMeta.label}
          </Badge>
        </div>

        <p className="text-xs text-gray-400 mt-0.5 truncate">
          <HighlightText text={profile.fullname} query={searchQuery} />
        </p>

        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs text-gray-500">
            <span className="text-gray-200 font-medium">
              {formatNumber(profile.followers)}
            </span>{" "}
            followers
          </span>
          {profile.engagement_rate !== undefined && (
            <Badge variant="engagement">
              ⚡ {formatEngagementRate(profile.engagement_rate)}
            </Badge>
          )}
        </div>
      </div>

      {/* Add / Remove button */}
      <motion.button
        type="button"
        onClick={handleToggleSelected}
        whileTap={{ scale: 0.9 }}
        aria-label={
          isSelected
            ? `Remove @${displayName} from list`
            : `Add @${displayName} to list`
        }
        aria-pressed={isSelected}
        className={cn(
          "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium",
          "border transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
          isSelected
            ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/40 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30"
            : "bg-gray-800 text-gray-400 border-gray-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-500"
        )}
      >
        {isSelected ? (
          <>
            <RiCheckLine aria-hidden="true" />
            <span className="hidden sm:inline">Added</span>
          </>
        ) : (
          <>
            <RiAddLine aria-hidden="true" />
            <span className="hidden sm:inline">Add</span>
          </>
        )}
      </motion.button>
    </motion.article>
  );
});

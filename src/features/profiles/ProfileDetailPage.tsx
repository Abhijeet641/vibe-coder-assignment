import { useEffect, useState, useCallback } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiArrowLeftLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiCheckLine,
  RiShareLine,
  RiAddLine,
} from "react-icons/ri";
import { toast } from "react-hot-toast";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProfileDetailSkeleton } from "./ProfileDetailSkeleton";
import { formatNumber, formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";
import { resolveUsername } from "@/utils/dataHelpers";
import { PLATFORM_META } from "@/constants/platforms";
import { useSelectedStore, useIsSelected } from "@/store/useSelectedStore";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import type { FullUserProfile, ProfileDetailResponse, Platform, SelectedInfluencer } from "@/types";

// ─── Stat card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-xl font-semibold text-gray-100">{value}</p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;

  // Combined loading/data state — avoids synchronous setState inside effect
  const [state, setState] = useState<{
    profileData: ProfileDetailResponse | null;
    isLoading: boolean;
  }>({ profileData: null, isLoading: true });

  const { addInfluencer, removeInfluencer } = useSelectedStore();
  const { copied, copy } = useCopyToClipboard();

  // Only valid if username is defined
  const compositeId = username
    ? `${state.profileData?.data.user_profile.user_id}::${platform}`
    : "";
  const isSelected = useIsSelected(compositeId);

  useEffect(() => {
    if (!username) return;
    loadProfileByUsername(username).then((data) => {
      setState({ profileData: data, isLoading: false });
    });
    // Reset to loading when username changes
    return () => setState({ profileData: null, isLoading: true });
  }, [username]);

  const handleToggleSelected = useCallback(() => {
    const profileData = state.profileData;
    if (!profileData || !username) return;
    const user = profileData.data.user_profile;

    if (isSelected) {
      removeInfluencer(compositeId);
      toast(`Removed @${user.username}`, {
        icon: "✕",
        style: { background: "#1f2937", color: "#f3f4f6", border: "1px solid #374151" },
      });
    } else {
      const influencer: SelectedInfluencer = {
        id: compositeId,
        user_id: user.user_id,
        username: resolveUsername(user),
        fullname: user.fullname,
        picture: user.picture,
        platform,
        followers: user.followers,
        is_verified: user.is_verified,
        engagement_rate: user.engagement_rate,
      };
      addInfluencer(influencer);
      toast.success(`Added @${user.username} to your list`, {
        style: { background: "#1f2937", color: "#f3f4f6", border: "1px solid #374151" },
      });
    }
  }, [isSelected, state.profileData, username, compositeId, platform, addInfluencer, removeInfluencer]);

  const handleShare = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: `@${username} on Wobb`, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard", {
          style: { background: "#1f2937", color: "#f3f4f6", border: "1px solid #374151" },
        });
      }
    } catch {
      // User cancelled or API not available
    }
  }, [username]);

  // ── Guard: no username ──────────────────────────────────────────────────────
  if (!username) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <p className="text-gray-400 mb-4">Invalid profile URL.</p>
        <Button variant="ghost" onClick={() => navigate("/")}>
          <RiArrowLeftLine aria-hidden="true" />
          Back to search
        </Button>
      </main>
    );
  }

  // ── Loading skeleton ────────────────────────────────────────────────────────
  if (state.isLoading) {
    return (
      <main className="px-4 py-8 max-w-3xl mx-auto w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 mb-8 transition-colors"
        >
          <RiArrowLeftLine aria-hidden="true" /> Back to search
        </Link>
        <ProfileDetailSkeleton />
      </main>
    );
  }

  // ── Profile not found ───────────────────────────────────────────────────────
  if (!state.profileData) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <p className="text-4xl mb-4" aria-hidden="true">😶</p>
        <h1 className="text-xl font-semibold text-gray-200 mb-2">
          Profile not found
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          We couldn&apos;t find detailed data for @{username}.
        </p>
        <Button variant="ghost" onClick={() => navigate("/")}>
          <RiArrowLeftLine aria-hidden="true" />
          Back to search
        </Button>
      </main>
    );
  }

  const user: FullUserProfile = state.profileData.data.user_profile;
  const platformMeta = PLATFORM_META[platform] ?? PLATFORM_META.instagram;

  type Stat = { label: string; value: string | number };

  const stats: Stat[] = ([
    { label: "Followers", value: formatNumber(user.followers) },
    {
      label: "Engagement Rate",
      value: formatEngagementRate(user.engagement_rate),
    },
    user.engagements !== undefined
      ? { label: "Engagements", value: formatNumber(user.engagements) }
      : null,
    user.posts_count !== undefined
      ? { label: "Posts", value: user.posts_count.toLocaleString() }
      : null,
    user.avg_likes !== undefined
      ? { label: "Avg. Likes", value: formatNumber(user.avg_likes) }
      : null,
    user.avg_comments !== undefined
      ? { label: "Avg. Comments", value: user.avg_comments.toLocaleString() }
      : null,
    user.avg_views !== undefined && user.avg_views > 0
      ? { label: "Avg. Views", value: formatNumber(user.avg_views) }
      : null,
  ] as Array<Stat | null>).filter((s): s is Stat => s !== null);

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="px-4 py-8 max-w-3xl mx-auto w-full"
    >
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 mb-8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      >
        <RiArrowLeftLine aria-hidden="true" />
        Back to search
      </Link>

      {/* Hero */}
      <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
        <Avatar src={user.picture} alt={user.fullname} size="xl" />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-gray-100">
              @{user.username}
            </h1>
            {user.is_verified && (
              <Badge variant="verified" aria-label="Verified account">
                ✓ Verified
              </Badge>
            )}
          </div>

          <p className="text-gray-400 mb-2">{user.fullname}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            <Badge
              className={cn(
                platformMeta.color,
                platformMeta.bgColor,
                platformMeta.borderColor
              )}
            >
              {platformMeta.icon} {platformMeta.label}
            </Badge>
            {user.is_business && (
              <Badge>Business Account</Badge>
            )}
          </div>

          {user.description && (
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              {user.description}
            </p>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={isSelected ? "outline" : "primary"}
              size="sm"
              onClick={handleToggleSelected}
              aria-pressed={isSelected}
              aria-label={isSelected ? "Remove from list" : "Add to list"}
            >
              {isSelected ? (
                <>
                  <RiCheckLine aria-hidden="true" />
                  In your list
                </>
              ) : (
                <>
                  <RiAddLine aria-hidden="true" />
                  Add to list
                </>
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => copy(`@${user.username}`)}
              aria-label="Copy username"
            >
              {copied ? (
                <><RiCheckLine aria-hidden="true" /> Copied</>
              ) : (
                <><RiFileCopyLine aria-hidden="true" /> Copy username</>
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              aria-label="Share profile"
            >
              <RiShareLine aria-hidden="true" />
              Share
            </Button>

            {user.url && (
              <a
                href={user.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-gray-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                aria-label={`View @${user.username} on ${platformMeta.label} (opens in new tab)`}
              >
                <RiExternalLinkLine aria-hidden="true" />
                View on {platformMeta.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <section aria-label="Profile statistics">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Statistics
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>
      </section>
    </motion.main>
  );
}

// ─── Missing cn import ────────────────────────────────────────────────────────

function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

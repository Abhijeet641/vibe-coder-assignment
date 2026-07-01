import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { RiCloseLine } from "react-icons/ri";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";
import { formatNumber } from "@/utils/formatters";
import { PLATFORM_META } from "@/constants/platforms";
import { useSelectedStore } from "@/store/useSelectedStore";
import type { SelectedInfluencer } from "@/types";

interface SelectedCardProps {
  influencer: SelectedInfluencer;
}

export const SelectedCard = memo(function SelectedCard({
  influencer,
}: SelectedCardProps) {
  const navigate = useNavigate();
  const removeInfluencer = useSelectedStore((s) => s.removeInfluencer);
  const platformMeta = PLATFORM_META[influencer.platform];

  const handleNavigate = useCallback(() => {
    navigate(`/profile/${influencer.username}?platform=${influencer.platform}`);
  }, [navigate, influencer.username, influencer.platform]);

  const handleRemove = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      removeInfluencer(influencer.id);
    },
    [removeInfluencer, influencer.id]
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group flex items-center gap-3 px-3 py-2.5 rounded-xl",
        "border border-gray-800 bg-gray-900/60",
        "hover:border-gray-700 hover:bg-gray-800/60",
        "transition-colors duration-150"
      )}
    >
      {/* Clickable area */}
      <button
        type="button"
        onClick={handleNavigate}
        aria-label={`View profile of ${influencer.fullname}`}
        className="flex items-center gap-3 flex-1 min-w-0 text-left focus-visible:outline-none"
      >
        <Avatar src={influencer.picture} alt={influencer.fullname} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-xs font-semibold text-gray-200 truncate">
              @{influencer.username}
            </span>
            {influencer.is_verified && (
              <span
                className="text-blue-400 text-[10px]"
                aria-label="Verified"
              >
                ✓
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Badge
              className={cn(
                "text-[10px] px-1.5 py-0",
                platformMeta.color,
                platformMeta.bgColor,
                platformMeta.borderColor
              )}
            >
              {platformMeta.icon}
            </Badge>
            <span className="text-[11px] text-gray-500">
              {formatNumber(influencer.followers)}
            </span>
          </div>
        </div>
      </button>

      {/* Remove */}
      <button
        type="button"
        onClick={handleRemove}
        aria-label={`Remove @${influencer.username} from list`}
        className={cn(
          "shrink-0 p-1 rounded-md text-gray-600",
          "hover:text-red-400 hover:bg-red-500/10",
          "opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
          "transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        )}
      >
        <RiCloseLine className="text-sm" aria-hidden="true" />
      </button>
    </motion.div>
  );
});

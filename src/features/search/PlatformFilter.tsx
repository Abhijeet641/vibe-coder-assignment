import { memo } from "react";
import { motion } from "framer-motion";
import { RiInstagramLine, RiYoutubeLine } from "react-icons/ri";
import { SiTiktok } from "react-icons/si";
import { cn } from "@/utils/cn";
import { PLATFORMS } from "@/constants/platforms";
import type { Platform } from "@/types";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

const PLATFORM_ICONS: Record<Platform, React.ReactNode> = {
  instagram: <RiInstagramLine className="text-base" aria-hidden="true" />,
  youtube: <RiYoutubeLine className="text-base" aria-hidden="true" />,
  tiktok: <SiTiktok className="text-sm" aria-hidden="true" />,
};

const PLATFORM_ACTIVE_STYLES: Record<Platform, string> = {
  instagram: "bg-pink-500/15 text-pink-300 border-pink-500/40",
  youtube: "bg-red-500/15 text-red-300 border-red-500/40",
  tiktok: "bg-sky-500/15 text-sky-300 border-sky-500/40",
};

export const PlatformFilter = memo(function PlatformFilter({
  selected,
  onChange,
}: PlatformFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by platform"
      className="flex gap-2 flex-wrap"
    >
      {PLATFORMS.map((platform) => {
        const isActive = selected === platform;
        const label = platform.charAt(0).toUpperCase() + platform.slice(1);

        return (
          <motion.button
            key={platform}
            type="button"
            onClick={() => onChange(platform)}
            aria-pressed={isActive}
            aria-label={`Filter by ${label}`}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full",
              "text-sm font-medium border transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950",
              isActive
                ? PLATFORM_ACTIVE_STYLES[platform]
                : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-gray-200"
            )}
          >
            {PLATFORM_ICONS[platform]}
            <span>{label}</span>
            {isActive && (
              <motion.span
                layoutId="platform-indicator"
                className="absolute inset-0 rounded-full border border-current opacity-30"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
});

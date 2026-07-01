import type { Platform } from "@/types";

// ─── Platform metadata ────────────────────────────────────────────────────────

export interface PlatformMeta {
  id: Platform;
  label: string;
  color: string;        // Tailwind text color class
  bgColor: string;      // Tailwind bg color class
  borderColor: string;  // Tailwind border color class
  icon: string;         // Unicode / emoji fallback
}

export const PLATFORM_META: Record<Platform, PlatformMeta> = {
  instagram: {
    id: "instagram",
    label: "Instagram",
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    icon: "📸",
  },
  youtube: {
    id: "youtube",
    label: "YouTube",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    icon: "▶",
  },
  tiktok: {
    id: "tiktok",
    label: "TikTok",
    color: "text-sky-400",
    bgColor: "bg-sky-500/10",
    borderColor: "border-sky-500/30",
    icon: "♪",
  },
};

export const PLATFORMS: Platform[] = ["instagram", "youtube", "tiktok"];

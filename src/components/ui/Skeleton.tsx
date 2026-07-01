import { cn } from "@/utils/cn";

interface SkeletonProps {
  className?: string;
}

/** Animated shimmer skeleton block for loading states. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-lg bg-gray-800 animate-pulse",
        className
      )}
    />
  );
}

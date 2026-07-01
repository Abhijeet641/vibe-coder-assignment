import { cn } from "@/utils/cn";

type BadgeVariant = "verified" | "platform" | "engagement" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  verified: "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  platform: "bg-gray-800 text-gray-300 border border-gray-700",
  engagement: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
  default: "bg-gray-800 text-gray-400 border border-gray-700",
};

export function Badge({ variant = "default", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

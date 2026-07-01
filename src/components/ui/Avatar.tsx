import { cn } from "@/utils/cn";

interface AvatarProps {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-24 h-24 text-2xl",
};

/** Avatar with ring border and graceful image error fallback via initial letter. */
export function Avatar({ src, alt, size = "md", className }: AvatarProps) {
  const initials = alt
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative shrink-0 rounded-full overflow-hidden",
        "ring-1 ring-white/10",
        sizeMap[size],
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          // Hide broken image and show initials fallback
          (e.currentTarget as HTMLImageElement).style.display = "none";
          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      {/* Initials fallback — hidden unless image fails */}
      <div
        aria-hidden="true"
        style={{ display: "none" }}
        className={cn(
          "absolute inset-0 items-center justify-center",
          "bg-indigo-900 text-indigo-300 font-semibold"
        )}
      >
        {initials}
      </div>
    </div>
  );
}

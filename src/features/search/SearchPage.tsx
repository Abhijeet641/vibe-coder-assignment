import { useCallback } from "react";
import { motion } from "framer-motion";
import { SearchBar } from "@/features/search/SearchBar";
import { PlatformFilter } from "@/features/search/PlatformFilter";
import { ProfileList } from "@/features/profiles/ProfileList";
import { SelectedPanel } from "@/features/selected/SelectedPanel";
import { AppLayout } from "@/app/Layout";
import { useSearchStore } from "@/store/useSearchStore";
import { useFilteredProfiles } from "@/hooks/useFilteredProfiles";
import type { Platform } from "@/types";

export function SearchPage() {
  const { searchQuery, setSearchQuery, switchPlatform } = useSearchStore();
  const platform = useSearchStore((s) => s.platform);
  const { filteredProfiles, allProfiles, debouncedQuery, isFiltering } =
    useFilteredProfiles();

  const handlePlatformChange = useCallback(
    (p: Platform) => switchPlatform(p),
    [switchPlatform]
  );

  return (
    <AppLayout sidebar={<SelectedPanel />}>
      <div className="px-4 sm:px-6 py-8">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-gray-100 tracking-tight mb-1">
            Influencer Discovery
          </h1>
          <p className="text-sm text-gray-500">
            Find and shortlist top creators across platforms.
          </p>
        </motion.div>

        {/* Search + Filter row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            className="flex-1"
          />
          <PlatformFilter
            selected={platform}
            onChange={handlePlatformChange}
          />
        </div>

        {/* Results meta */}
        <p
          role="status"
          aria-live="polite"
          className="text-xs text-gray-500 mb-4"
        >
          {isFiltering ? (
            <>
              <span className="text-gray-200 font-medium">{filteredProfiles.length}</span> of{" "}
              <span className="text-gray-200 font-medium">{allProfiles.length}</span> results
              for &ldquo;{debouncedQuery}&rdquo;
            </>
          ) : (
            <>
              <span className="text-gray-200 font-medium">{allProfiles.length}</span>{" "}
              influencers on {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </>
          )}
        </p>

        {/* Grid */}
        <ProfileList
          profiles={filteredProfiles}
          platform={platform}
          searchQuery={debouncedQuery}
        />
      </div>
    </AppLayout>
  );
}

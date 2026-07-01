import { useMemo } from "react";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";
import { useDebounce } from "@/hooks/useDebounce";
import { usePlatform, useSearchQuery } from "@/store/useSearchStore";

/**
 * Derives the filtered profile list from store state.
 * Search is debounced 300ms and filtering is memoized — no wasted renders.
 */
export function useFilteredProfiles() {
  const platform = usePlatform();
  const searchQuery = useSearchQuery();
  const debouncedQuery = useDebounce(searchQuery, 300);

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, debouncedQuery),
    [allProfiles, debouncedQuery]
  );

  return {
    allProfiles,
    filteredProfiles,
    debouncedQuery,
    isFiltering: debouncedQuery.trim().length > 0,
  };
}

import { create } from "zustand";
import type { Platform } from "@/types";

// ─── State shape ──────────────────────────────────────────────────────────────

interface SearchState {
  platform: Platform;
  searchQuery: string;
}

// ─── Actions shape ────────────────────────────────────────────────────────────

interface SearchActions {
  setPlatform: (platform: Platform) => void;
  setSearchQuery: (query: string) => void;
  /** Switch platform and clear the search query. */
  switchPlatform: (platform: Platform) => void;
  reset: () => void;
}

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState: SearchState = {
  platform: "instagram",
  searchQuery: "",
};

// ─── Store ────────────────────────────────────────────────────────────────────

export const useSearchStore = create<SearchState & SearchActions>()((set) => ({
  ...initialState,

  setPlatform: (platform) => set({ platform }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  switchPlatform: (platform) => set({ platform, searchQuery: "" }),

  reset: () => set(initialState),
}));

// ─── Selectors (fine-grained subscriptions) ───────────────────────────────────

export const usePlatform = () => useSearchStore((s) => s.platform);
export const useSearchQuery = () => useSearchStore((s) => s.searchQuery);

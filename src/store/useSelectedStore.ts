import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SelectedInfluencer } from "@/types";

// ─── State shape ──────────────────────────────────────────────────────────────

interface SelectedState {
  selected: SelectedInfluencer[];
}

// ─── Actions shape ────────────────────────────────────────────────────────────

interface SelectedActions {
  addInfluencer: (influencer: SelectedInfluencer) => void;
  removeInfluencer: (id: string) => void;
  clearAll: () => void;
  isSelected: (id: string) => boolean;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useSelectedStore = create<SelectedState & SelectedActions>()(
  persist(
    (set, get) => ({
      selected: [],

      addInfluencer: (influencer) => {
        const { selected } = get();
        // Deduplicate by composite id (user_id::platform)
        if (selected.some((s) => s.id === influencer.id)) return;
        set({ selected: [...selected, influencer] });
      },

      removeInfluencer: (id) => {
        set((state) => ({
          selected: state.selected.filter((s) => s.id !== id),
        }));
      },

      clearAll: () => set({ selected: [] }),

      isSelected: (id) => get().selected.some((s) => s.id === id),
    }),
    {
      name: "wobb-selected-influencers", // localStorage key
      // Only persist the selected array, not actions
      partialize: (state) => ({ selected: state.selected }),
    }
  )
);

// ─── Selectors ────────────────────────────────────────────────────────────────

/** Total count of selected influencers. */
export const useSelectedCount = () =>
  useSelectedStore((s) => s.selected.length);

/** Whether a specific influencer (by composite id) is selected. */
export const useIsSelected = (id: string) =>
  useSelectedStore((s) => s.selected.some((item) => item.id === id));

/** The full selected list. */
export const useSelectedList = () => useSelectedStore((s) => s.selected);

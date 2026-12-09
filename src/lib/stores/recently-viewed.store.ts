"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductDTO } from "@/types";

interface RecentlyViewedState {
  items: ProductDTO[];
  recordView: (product: ProductDTO) => void;
  clearHistory: () => void;
}

const MAX_RECENT = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],
      recordView: (product) =>
        set((state) => {
          const filtered = state.items.filter((p) => p._id !== product._id);
          return {
            items: [product, ...filtered].slice(0, MAX_RECENT),
          };
        }),
      clearHistory: () => set({ items: [] }),
    }),
    {
      name: "novamart-recently-viewed",
    }
  )
);

"use client";

import { History, X } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useRecentlyViewedStore } from "@/lib/stores/recently-viewed.store";
import { ProductCard } from "@/components/store/ProductCard";

export function RecentlyViewedSection({
  excludeId,
  title = "Recently Viewed",
}: {
  excludeId?: string;
  title?: string;
}) {
  const hydrated = useHydrated();
  const items = useRecentlyViewedStore((s) => s.items);
  const clearHistory = useRecentlyViewedStore((s) => s.clearHistory);

  if (!hydrated) return null;

  const visible = items
    .filter((p) => (excludeId ? p._id !== excludeId : true))
    .slice(0, 4);

  if (visible.length === 0) return null;

  return (
    <section className="animate-fade-up space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-700">
            <History className="h-3.5 w-3.5" />
            Continue Browsing
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413]">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={clearHistory}
          className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-600 transition hover:border-rose-300 hover:text-rose-700"
        >
          <X className="h-3.5 w-3.5" />
          Clear history
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

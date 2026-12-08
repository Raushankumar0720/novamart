"use client";

import { useHydrated } from "@/hooks/useHydrated";
import { useWishlistStore } from "@/lib/stores/wishlist.store";

export function WishlistBadge() {
  const hydrated = useHydrated();
  const count = useWishlistStore((s) => s.productIds.length);

  if (!hydrated || count === 0) return null;

  return (
    <span className="animate-badge-pop absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#FAF8F5]">
      {count}
    </span>
  );
}

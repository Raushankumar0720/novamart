"use client";

import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/lib/stores/cart.store";

export function CartBadge() {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);

  if (!hydrated) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  if (totalCount === 0) return null;

  return (
    <span className="animate-badge-pop absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold text-white ring-2 ring-[#FAF8F5]">
      {totalCount}
    </span>
  );
}

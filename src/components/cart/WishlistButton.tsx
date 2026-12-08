"use client";

import { Heart } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useWishlistStore } from "@/lib/stores/wishlist.store";

export function WishlistButton({
  productId,
  className = "",
}: {
  productId: string;
  className?: string;
}) {
  const hydrated = useHydrated();
  const toggle = useWishlistStore((s) => s.toggle);
  const isSaved = useWishlistStore((s) => s.productIds.includes(productId));

  const active = hydrated && isSaved;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(productId);
      }}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`rounded-full border border-stone-200/80 bg-white/85 p-2 text-stone-700 shadow-xs backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-white active:scale-95 ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-colors ${
          active ? "fill-rose-500 text-rose-500" : "text-stone-700"
        }`}
      />
    </button>
  );
}

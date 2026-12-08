"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import type { ProductDTO } from "@/types";
import { useCartStore } from "@/lib/stores/cart.store";

export function QuickAddButton({ product }: { product: ProductDTO }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const isOutOfStock = product.stock <= 0;

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      variant: product.variants[0]?.value ?? "",
      quantity: 1,
      stock: product.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      disabled={isOutOfStock}
      onClick={handleQuickAdd}
      aria-label={isOutOfStock ? "Out of stock" : `Add ${product.name} to cart`}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:bg-stone-300 ${
        added
          ? "bg-emerald-700"
          : "bg-[#141413] hover:bg-amber-700 active:scale-95"
      }`}
    >
      {isOutOfStock ? (
        "Sold out"
      ) : added ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Added
        </>
      ) : (
        <>
          <ShoppingBag className="h-3.5 w-3.5" />
          Add
        </>
      )}
    </button>
  );
}

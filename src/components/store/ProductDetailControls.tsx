"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Check,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  ZoomIn,
  X,
  Zap,
} from "lucide-react";
import type { ProductDTO } from "@/types";
import { useCartStore } from "@/lib/stores/cart.store";
import { WishlistButton } from "@/components/cart/WishlistButton";

export function ProductDetailControls({ product }: { product: ProductDTO }) {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0]?.value ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const isOutOfStock = product.stock <= 0;
  const activeSrc =
    product.images[selectedImage] ||
    "https://picsum.photos/seed/placeholder/600/600";

  function addCurrentItem() {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      variant: selectedVariant,
      quantity,
      stock: product.stock,
    });
  }

  function handleAddToCart() {
    if (isOutOfStock) return;
    addCurrentItem();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    if (isOutOfStock) return;
    addCurrentItem();
    router.push("/checkout");
  }

  return (
    <>
      <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
        <div className="space-y-3.5">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Zoom product image"
            className="group relative block aspect-square w-full overflow-hidden rounded-3xl border border-stone-200/80 bg-stone-100 shadow-xs"
          >
            <Image
              src={activeSrc}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#141413] shadow-xs backdrop-blur-md transition group-hover:bg-white">
              <ZoomIn className="h-3.5 w-3.5" />
              Zoom
            </span>
          </button>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-18 w-18 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    selectedImage === idx
                      ? "border-[#141413] ring-2 ring-[#141413]/15"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            {product.brand} &middot; {product.category} / {product.subCategory}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold tabular-nums text-[#141413]">
              ${product.price.toFixed(2)}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isOutOfStock
                  ? "bg-rose-100 text-rose-700"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
            {product.description}
          </p>

          {product.variants.length > 0 && (
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                {product.variants[0].name}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => setSelectedVariant(v.value)}
                    className={`rounded-full border px-4 py-1.5 text-sm transition ${
                      selectedVariant === v.value
                        ? "border-[#141413] bg-[#141413] font-semibold text-white shadow-xs"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                    }`}
                  >
                    {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-stone-300 bg-white px-1">
              <button
                type="button"
                disabled={isOutOfStock || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2.5 text-sm font-semibold text-stone-700 transition hover:text-[#141413] disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                disabled={isOutOfStock || quantity >= product.stock}
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                className="px-3 py-2.5 text-sm font-semibold text-stone-700 transition hover:text-[#141413] disabled:opacity-40"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 disabled:cursor-not-allowed disabled:bg-stone-300 ${
                added
                  ? "bg-emerald-700 hover:bg-emerald-700"
                  : "bg-[#141413] hover:bg-amber-700"
              }`}
            >
              {isOutOfStock ? (
                "Out of stock"
              ) : added ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </>
              )}
            </button>

            <WishlistButton productId={product._id} className="p-3" />
          </div>

          {!isOutOfStock && (
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#141413] bg-white px-6 py-2.5 text-sm font-semibold text-[#141413] transition hover:bg-stone-100"
            >
              <Zap className="h-4 w-4 text-amber-600" />
              Buy Now with Cash on Delivery
            </button>
          )}

          <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-3.5 text-center text-xs text-stone-600">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span className="font-medium text-[#141413]">COD Available</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-stone-200">
              <Truck className="h-4 w-4 text-amber-700" />
              <span className="font-medium text-[#141413]">Free Over $100</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="h-4 w-4 text-[#141413]" />
              <span className="font-medium text-[#141413]">7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeSrc}
              alt={product.name}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

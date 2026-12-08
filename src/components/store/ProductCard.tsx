import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { WishlistButton } from "@/components/cart/WishlistButton";
import { QuickAddButton } from "@/components/cart/QuickAddButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc =
    product.images[0] || "https://picsum.photos/seed/placeholder/600/600";

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-900/5">
      <div className="relative aspect-[4/4] overflow-hidden bg-stone-100">
        <Link href={`/products/${product._id}`} className="block h-full w-full">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold text-[#141413] opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Quick View
          </span>
        </Link>

        <WishlistButton
          productId={product._id}
          className="absolute right-3 top-3 z-10"
        />

        {product.stock <= 0 ? (
          <span className="absolute left-3 top-3 rounded-full bg-rose-600/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
            Out of stock
          </span>
        ) : product.stock <= 5 ? (
          <span className="absolute left-3 top-3 rounded-full bg-amber-500/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
            Low stock
          </span>
        ) : product.rating >= 4.7 && product.numReviews > 0 ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#141413]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-300 backdrop-blur-xs">
            Top Rated
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
            {product.brand}
          </p>
          <div className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-700">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span className="font-semibold tabular-nums text-[#141413]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-stone-400">
              ({product.numReviews})
            </span>
          </div>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-2 line-clamp-1 text-base font-semibold tracking-tight text-[#141413] transition-colors group-hover:text-amber-700"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
          <span className="text-lg font-bold tabular-nums text-[#141413]">
            ${product.price.toFixed(2)}
          </span>
          <QuickAddButton product={product} />
        </div>
      </div>
    </div>
  );
}

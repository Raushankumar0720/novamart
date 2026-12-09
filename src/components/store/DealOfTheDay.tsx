"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Flame, Clock, Star, ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/types";
import { QuickAddButton } from "@/components/cart/QuickAddButton";

function getSecondsToMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
}

export function DealOfTheDay({ product }: { product: ProductDTO }) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    const init = setTimeout(() => {
      setSecondsLeft(getSecondsToMidnight());
    }, 0);
    const timer = setInterval(() => {
      setSecondsLeft(getSecondsToMidnight());
    }, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  const hrs =
    secondsLeft !== null ? String(Math.floor(secondsLeft / 3600)).padStart(2, "0") : "00";
  const mins =
    secondsLeft !== null
      ? String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0")
      : "00";
  const secs =
    secondsLeft !== null ? String(secondsLeft % 60).padStart(2, "0") : "00";

  const stockPct = Math.min(100, Math.max(12, Math.round((product.stock / 30) * 100)));

  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#141413] p-6 text-white shadow-2xl shadow-stone-900/15 sm:p-10">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-stone-900">
            <Image
              src={
                product.images[0] ||
                "https://picsum.photos/seed/deal/600/600"
              }
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141413]">
              <Flame className="h-3.5 w-3.5" />
              Today&apos;s Spotlight
            </span>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              {product.brand} &middot; {product.category}
            </span>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs backdrop-blur-xs">
              <Clock className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-stone-300">Ends in</span>
              <span className="font-mono font-bold tabular-nums text-white">
                {hrs}:{mins}:{secs}
              </span>
            </div>
          </div>

          <div>
            <Link
              href={`/products/${product._id}`}
              className="text-2xl font-bold tracking-tight text-white transition hover:text-amber-300 sm:text-3xl"
            >
              {product.name}
            </Link>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-300">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-3xl font-extrabold tabular-nums text-white">
              ${product.price.toFixed(2)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)} ({product.numReviews} reviews)
            </span>
          </div>

          <div className="max-w-sm space-y-1.5">
            <div className="flex justify-between text-xs text-stone-300">
              <span>Available stock</span>
              <span className="font-semibold tabular-nums text-amber-300">
                {product.stock} left
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${stockPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <QuickAddButton product={product} />
            <Link
              href={`/products/${product._id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

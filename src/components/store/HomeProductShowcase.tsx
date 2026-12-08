"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/types";
import { ProductCard } from "@/components/store/ProductCard";

type TabKey = "bestsellers" | "newest" | "under100";

export function HomeProductShowcase({
  featured,
  newest,
  under100,
}: {
  featured: ProductDTO[];
  newest: ProductDTO[];
  under100: ProductDTO[];
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("bestsellers");

  const tabs: { key: TabKey; label: string; href: string }[] = [
    { key: "bestsellers", label: "Best Sellers", href: "/products?sort=rating" },
    { key: "newest", label: "New Arrivals", href: "/products?sort=newest" },
    { key: "under100", label: "Under $100", href: "/products?maxPrice=100" },
  ];

  const items =
    activeTab === "bestsellers"
      ? featured
      : activeTab === "newest"
        ? newest
        : under100;

  const activeHref = tabs.find((t) => t.key === activeTab)?.href ?? "/products";

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Interactive Showcase
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Curated Picks for You
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-stone-200 bg-white p-1 shadow-2xs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTab === tab.key
                    ? "bg-[#141413] text-white shadow-xs"
                    : "text-stone-600 hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            href={activeHref}
            className="group inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
          >
            See all
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div
        key={activeTab}
        className="animate-fade-up grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

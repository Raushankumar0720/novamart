"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, RotateCcw, X } from "lucide-react";

interface CategoryGroup {
  category: string;
  subCategories: string[];
  count: number;
}

export function ProductSidebarFilters({
  categories,
  brands,
}: {
  categories: CategoryGroup[];
  brands: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") ?? "";
  const activeSub = searchParams.get("subCategory") ?? "";
  const activeBrand = searchParams.get("brand") ?? "";
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeFilterCount =
    (activeCategory ? 1 : 0) +
    (activeSub ? 1 : 0) +
    (activeBrand ? 1 : 0) +
    (searchParams.get("minPrice") ? 1 : 0) +
    (searchParams.get("maxPrice") ? 1 : 0);

  function updateFilter(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    for (const [key, val] of Object.entries(updates)) {
      if (val) params.set(key, val);
      else params.delete(key);
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
    setMobileOpen(false);
  }

  function applyPriceFilter(e: React.FormEvent) {
    e.preventDefault();
    updateFilter({
      minPrice: minPrice.trim() || null,
      maxPrice: maxPrice.trim() || null,
    });
  }

  function clearAll() {
    setMinPrice("");
    setMaxPrice("");
    router.push("/products");
    setMobileOpen(false);
  }

  const filterBody = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-stone-100 pb-3.5">
        <h2 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#141413]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-amber-700" />
          Filters
        </h2>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 transition hover:text-[#141413]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
          Categories
        </h3>
        <ul className="mt-2.5 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => updateFilter({ category: null, subCategory: null })}
              className={`w-full rounded-xl px-3 py-1.5 text-left text-sm transition ${
                !activeCategory
                  ? "bg-[#141413] font-medium text-white shadow-xs"
                  : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              All Categories
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.category}>
              <button
                type="button"
                onClick={() =>
                  updateFilter({ category: cat.category, subCategory: null })
                }
                className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-sm capitalize transition ${
                  activeCategory === cat.category && !activeSub
                    ? "bg-[#141413] font-medium text-white shadow-xs"
                    : "text-stone-700 hover:bg-stone-100"
                }`}
              >
                <span>{cat.category}</span>
                <span className="text-xs tabular-nums opacity-70">
                  {cat.count}
                </span>
              </button>
              {cat.subCategories.length > 0 && (
                <ul className="ml-3 mt-1 space-y-0.5 border-l border-stone-200 pl-2.5">
                  {cat.subCategories.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() =>
                          updateFilter({
                            category: cat.category,
                            subCategory: sub,
                          })
                        }
                        className={`w-full rounded-lg px-2.5 py-1 text-left text-xs capitalize transition ${
                          activeCategory === cat.category && activeSub === sub
                            ? "bg-amber-100 font-semibold text-amber-900"
                            : "text-stone-600 hover:bg-stone-100"
                        }`}
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
          Brands
        </h3>
        <select
          aria-label="Filter by brand"
          value={activeBrand}
          onChange={(e) => updateFilter({ brand: e.target.value || null })}
          className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-sm text-[#141413] transition focus:border-[#141413] focus:bg-white focus:outline-none"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={applyPriceFilter} className="space-y-2.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
          Price Range
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-sm tabular-nums text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
          <span className="text-stone-400">&ndash;</span>
          <input
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-sm tabular-nums text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl border border-stone-300 bg-white py-2 text-xs font-semibold text-[#141413] transition hover:border-[#141413] hover:bg-stone-50"
        >
          Apply Price
        </button>
      </form>
    </div>
  );

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#141413] shadow-2xs transition hover:border-[#141413]"
        >
          <SlidersHorizontal className="h-4 w-4 text-amber-700" />
          Filter Products
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#141413] px-2 py-0.5 text-xs text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-full overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-[#141413]">
                Filter Catalog
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterBody}
          </div>
        </div>
      )}

      <div className="hidden rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs lg:sticky lg:top-24 lg:block">
        {filterBody}
      </div>
    </>
  );
}

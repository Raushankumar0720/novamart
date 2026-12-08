"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

export function ProductSearchAndSort() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const sort = searchParams.get("sort") ?? "newest";

  const activeCategory = searchParams.get("category");
  const activeSub = searchParams.get("subCategory");
  const activeBrand = searchParams.get("brand");
  const activeMin = searchParams.get("minPrice");
  const activeMax = searchParams.get("maxPrice");
  const activeSearch = searchParams.get("search");

  function removeParam(keys: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    for (const k of keys) params.delete(k);
    if (keys.includes("search")) setSearch("");
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (search.trim()) params.set("search", search.trim());
    else params.delete("search");
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  function handleSortChange(nextSort: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (nextSort && nextSort !== "newest") params.set("sort", nextSort);
    else params.delete("sort");
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  const chips: { label: string; keys: string[] }[] = [];
  if (activeSearch)
    chips.push({ label: `Search: "${activeSearch}"`, keys: ["search"] });
  if (activeCategory)
    chips.push({
      label: `Category: ${activeCategory}`,
      keys: ["category", "subCategory"],
    });
  if (activeSub)
    chips.push({ label: `Sub: ${activeSub}`, keys: ["subCategory"] });
  if (activeBrand)
    chips.push({ label: `Brand: ${activeBrand}`, keys: ["brand"] });
  if (activeMin) chips.push({ label: `Min: $${activeMin}`, keys: ["minPrice"] });
  if (activeMax) chips.push({ label: `Max: $${activeMax}`, keys: ["maxPrice"] });

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form onSubmit={handleSearchSubmit} className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-stone-400" />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products, brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-stone-200 bg-white py-2 pl-10 pr-24 text-sm text-[#141413] shadow-2xs transition focus:border-[#141413] focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="sort-select"
            className="text-xs font-semibold uppercase tracking-wider text-stone-500"
          >
            Sort
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-[#141413] shadow-2xs transition focus:border-[#141413] focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => removeParam(chip.keys)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-medium text-[#141413] transition hover:border-rose-400 hover:text-rose-700"
            >
              <span className="capitalize">{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              router.push("/products");
            }}
            className="text-xs font-semibold text-stone-500 underline hover:text-[#141413]"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}

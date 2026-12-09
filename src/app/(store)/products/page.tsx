import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { Sparkles, PackageSearch, ArrowRight } from "lucide-react";
import { getProducts } from "@/lib/services/product.service";
import { productQuerySchema } from "@/lib/validations/product";
import { ProductCard } from "@/components/store/ProductCard";
import { ProductSearchAndSort } from "@/components/store/ProductSearchAndSort";
import { RecentlyViewedSection } from "@/components/store/RecentlyViewedSection";

type SearchParamsPromise = Promise<Record<string, string | string[] | undefined>>;

function normalizeParams(
  raw: Record<string, string | string[] | undefined>
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string" && v.trim() !== "") {
      out[k] = v;
    }
  }
  return out;
}

async function ProductsList({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  await connection();
  const raw = normalizeParams(await searchParams);
  const parsed = productQuerySchema.safeParse(raw);
  const query = parsed.success
    ? parsed.data
    : { page: 1, limit: 12, sort: "newest" as const };

  const { products, pagination } = await getProducts(query);

  const buildPageHref = (pageNum: number) => {
    const params = new URLSearchParams(raw);
    params.set("page", String(pageNum));
    return `/products?${params.toString()}`;
  };

  const pageTitle = raw.category
    ? `${raw.category}${raw.subCategory ? ` / ${raw.subCategory}` : ""}`
    : raw.search
      ? `Results for "${raw.search}"`
      : "Shop All Products";

  const quickShortcuts = [
    { label: "All", href: "/products", active: !raw.sort && !raw.maxPrice },
    {
      label: "Top Rated",
      href: "/products?sort=rating",
      active: raw.sort === "rating",
    },
    {
      label: "Newest",
      href: "/products?sort=newest",
      active: raw.sort === "newest",
    },
    {
      label: "Under $50",
      href: "/products?maxPrice=50",
      active: raw.maxPrice === "50",
    },
    {
      label: "Under $100",
      href: "/products?maxPrice=100",
      active: raw.maxPrice === "100",
    },
  ];

  const pageNumbers = Array.from(
    { length: pagination.totalPages },
    (_, i) => i + 1
  );

  return (
    <div className="space-y-6">
      <div className="animate-fade-up relative overflow-hidden rounded-3xl border border-stone-200/90 bg-gradient-to-br from-white via-[#FAF8F5] to-amber-50/60 p-6 shadow-xs sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-900">
              <Sparkles className="h-3 w-3 text-amber-600" />
              NovaMart Storefront
            </span>
            <h1 className="mt-2.5 text-2xl font-bold capitalize tracking-tight text-[#141413] sm:text-3xl">
              {pageTitle}
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Showing{" "}
              <span className="font-semibold tabular-nums text-[#141413]">
                {products.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold tabular-nums text-[#141413]">
                {pagination.total}
              </span>{" "}
              curated products &middot; Cash on Delivery available
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {quickShortcuts.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  item.active
                    ? "bg-[#141413] text-white shadow-xs"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <ProductSearchAndSort />

      {products.length === 0 ? (
        <div className="animate-fade-up rounded-3xl border border-stone-200/80 bg-white p-14 text-center shadow-2xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-[#141413]">
            <PackageSearch className="h-5 w-5" />
          </div>
          <p className="mt-4 text-lg font-bold text-[#141413]">
            No matching products found
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Try clearing some filters or searching for a different keyword.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
            >
              Reset all filters
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#141413] transition hover:border-[#141413]"
            >
              Browse Categories
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="animate-fade-up grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
              {pagination.page > 1 && (
                <Link
                  href={buildPageHref(pagination.page - 1)}
                  className="rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
                >
                  Previous
                </Link>
              )}

              {pageNumbers.map((num) => (
                <Link
                  key={num}
                  href={buildPageHref(num)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition ${
                    num === pagination.page
                      ? "bg-[#141413] text-white shadow-xs"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-[#141413]"
                  }`}
                >
                  {num}
                </Link>
              ))}

              {pagination.page < pagination.totalPages && (
                <Link
                  href={buildPageHref(pagination.page + 1)}
                  className="rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      )}

      <RecentlyViewedSection />
    </div>
  );
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-2xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      }
    >
      <ProductsList searchParams={searchParams} />
    </Suspense>
  );
}

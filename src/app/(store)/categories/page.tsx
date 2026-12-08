import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { getCategories, getProducts } from "@/lib/services/product.service";

async function getCachedCategoriesData() {
  "use cache";
  cacheLife({ revalidate: 60 });

  const [categories, allRes] = await Promise.all([
    getCategories(),
    getProducts({ limit: 24 }),
  ]);

  const categoryImages: Record<string, string> = {};
  for (const prod of allRes.products) {
    if (!categoryImages[prod.category] && prod.images[0]) {
      categoryImages[prod.category] = prod.images[0];
    }
  }

  return { categories, categoryImages, totalProducts: allRes.pagination.total };
}

export default async function CategoriesPage() {
  const { categories, categoryImages, totalProducts } =
    await getCachedCategoriesData();

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="animate-fade-up relative overflow-hidden rounded-3xl border border-stone-200/90 bg-gradient-to-br from-white via-[#FAF8F5] to-amber-50/70 p-7 shadow-sm sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-900">
              <Layers className="h-3.5 w-3.5 text-amber-600" />
              {categories.length} Departments &middot; {totalProducts} Products
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
              Explore by{" "}
              <span className="font-editorial font-normal italic text-amber-700">
                Department.
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Browse curated collections across every category, or jump straight
              into a specific subcategory below.
            </p>
          </div>

          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            View All Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, idx) => (
          <div
            key={cat.category}
            className={`animate-fade-up stagger-${(idx % 4) + 1} group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-stone-900/5`}
          >
            <Link
              href={`/categories/${cat.category}`}
              className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone-100"
            >
              <Image
                src={
                  categoryImages[cat.category] ||
                  "https://picsum.photos/seed/category/600/400"
                }
                alt={cat.category}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#141413] backdrop-blur-xs">
                <Sparkles className="h-3 w-3 text-amber-600" />
                {cat.count} {cat.count === 1 ? "item" : "items"}
              </span>
            </Link>

            <div className="mt-4 flex items-center justify-between gap-2 px-1">
              <Link
                href={`/categories/${cat.category}`}
                className="text-xl font-bold capitalize tracking-tight text-[#141413] transition group-hover:text-amber-700"
              >
                {cat.category}
              </Link>
              <Link
                href={`/categories/${cat.category}`}
                aria-label={`Browse ${cat.category}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition group-hover:bg-[#141413] group-hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 px-1 pb-1">
              {cat.subCategories.map((sub) => (
                <Link
                  key={sub}
                  href={`/categories/${cat.category}/${sub}`}
                  className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium capitalize text-stone-700 transition hover:border-[#141413] hover:bg-[#141413] hover:text-white"
                >
                  {sub}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

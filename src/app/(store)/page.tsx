import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  CheckCircle2,
  PackageCheck,
  Flame,
  Quote,
} from "lucide-react";
import { getCategories, getProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";
import { QuickAddButton } from "@/components/cart/QuickAddButton";
import { NewsletterSignup } from "@/components/store/NewsletterSignup";
import { DealOfTheDay } from "@/components/store/DealOfTheDay";
import { HomeProductShowcase } from "@/components/store/HomeProductShowcase";
import { RecentlyViewedSection } from "@/components/store/RecentlyViewedSection";

async function getHomeData() {
  "use cache";
  cacheLife({ revalidate: 60 });

  const [featuredRes, newestRes, under100Res, allRes, categories] =
    await Promise.all([
      getProducts({ sort: "rating", limit: 4 }),
      getProducts({ sort: "newest", limit: 4 }),
      getProducts({ maxPrice: 100, sort: "rating", limit: 4 }),
      getProducts({ limit: 24 }),
      getCategories(),
    ]);

  const categoryImages: Record<string, string> = {};
  for (const prod of allRes.products) {
    if (!categoryImages[prod.category] && prod.images[0]) {
      categoryImages[prod.category] = prod.images[0];
    }
  }

  return {
    featured: featuredRes.products,
    newest: newestRes.products,
    under100: under100Res.products,
    categories,
    categoryImages,
  };
}

const marqueeItems = [
  "Curated Everyday Essentials",
  "Free Doorstep Delivery Over $100",
  "100% Cash on Delivery",
  "7-Day Hassle-Free Returns",
  "Verified Buyer Reviews Only",
  "New Drops Every Week",
];

export default async function HomePage() {
  const { featured, newest, under100, categories, categoryImages } =
    await getHomeData();
  const spotlight = featured[0];
  const secondaryPicks = featured.slice(1, 3);
  const dealProduct = featured[1] || featured[0];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141413] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
        >
          <Tag className="h-3.5 w-3.5 text-amber-300" />
          All Products
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.category}
            href={`/categories/${cat.category}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-semibold capitalize text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
          >
            <span>{cat.category}</span>
            <span className="rounded-full bg-stone-100 px-1.5 py-0.5 text-[10px] tabular-nums text-stone-500">
              {cat.count}
            </span>
          </Link>
        ))}
      </div>

      <section className="animate-fade-up relative overflow-hidden rounded-3xl border border-stone-200/90 bg-gradient-to-br from-white via-[#FAF8F5] to-amber-50/70 p-6 shadow-xl shadow-stone-900/5 sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-emerald-200/25 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-800">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              Cash on Delivery &middot; Free Shipping $100+
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#141413] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
              Everything you love,{" "}
              <span className="font-editorial font-normal italic text-amber-700">
                delivered to your door.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-600 sm:text-base">
              Discover handpicked electronics, modern lifestyle gear, and home
              essentials. Order in seconds and pay only when it arrives.
            </p>

            <form
              action="/products"
              method="GET"
              className="relative mt-6 max-w-md"
            >
              <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-stone-400" />
              <input
                type="search"
                name="search"
                aria-label="Search store products"
                placeholder="Search headphones, watches, home..."
                className="w-full rounded-full border border-stone-300 bg-white py-3 pl-11 pr-28 text-sm text-[#141413] shadow-xs transition focus:border-[#141413] focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
              >
                Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-stone-500">
                <Flame className="h-3.5 w-3.5 text-amber-600" />
                Trending:
              </span>
              {["Headphones", "Watch", "Backpack", "Lamp"].map((term) => (
                <Link
                  key={term}
                  href={`/products?search=${encodeURIComponent(term)}`}
                  className="rounded-full border border-stone-200 bg-white/80 px-2.5 py-0.5 font-medium text-stone-600 transition hover:border-[#141413] hover:text-[#141413]"
                >
                  {term}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-amber-700"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop All Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/products?sort=rating"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#141413] transition hover:border-[#141413] hover:bg-stone-50"
              >
                Top Rated
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-5 text-xs text-stone-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <strong className="text-[#141413]">4.8/5</strong> Verified
                Ratings
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                100% Pay on Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <RotateCcw className="h-3.5 w-3.5 text-amber-700" />
                7-Day Easy Returns
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {spotlight && (
                <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:col-span-2">
                  <div className="grid items-center gap-4 sm:grid-cols-2">
                    <Link
                      href={`/products/${spotlight._id}`}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100"
                    >
                      <Image
                        src={
                          spotlight.images[0] ||
                          "https://picsum.photos/seed/spotlight/600/600"
                        }
                        alt={spotlight.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority
                      />
                      <span className="animate-float-slow absolute left-2.5 top-2.5 rounded-full bg-[#141413]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
                        #1 Bestseller
                      </span>
                    </Link>

                    <div className="flex flex-col justify-between py-1">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
                          {spotlight.brand} &middot; {spotlight.category}
                        </p>
                        <Link
                          href={`/products/${spotlight._id}`}
                          className="mt-1.5 line-clamp-2 block text-lg font-bold tracking-tight text-[#141413] transition hover:text-amber-700"
                        >
                          {spotlight.name}
                        </Link>
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-xs">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          <span className="font-semibold tabular-nums text-[#141413]">
                            {spotlight.rating.toFixed(1)}
                          </span>
                          <span className="text-stone-400">
                            ({spotlight.numReviews})
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                        <span className="text-xl font-extrabold tabular-nums text-[#141413]">
                          ${spotlight.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <QuickAddButton product={spotlight} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {secondaryPicks.map((item) => (
                <Link
                  key={item._id}
                  href={`/products/${item._id}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                    <Image
                      src={
                        item.images[0] ||
                        "https://picsum.photos/seed/pick/300/300"
                      }
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                      {item.brand}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-sm font-semibold text-[#141413] group-hover:text-amber-700">
                      {item.name}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-sm font-bold tabular-nums text-[#141413]">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-stone-500">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden rounded-full border border-stone-200/80 bg-white py-2.5 shadow-2xs">
        <div className="animate-marquee flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-stone-600">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span key={idx} className="inline-flex shrink-0 items-center gap-2">
              <Sparkles className="h-3 w-3 text-amber-600" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <section className="animate-fade-up stagger-1">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              Browse Departments
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="group inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
          >
            All Categories
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.category}
              href={`/categories/${cat.category}`}
              className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-3.5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-stone-900/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src={
                    categoryImages[cat.category] ||
                    "https://picsum.photos/seed/category/600/400"
                  }
                  alt={cat.category}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#141413] backdrop-blur-xs">
                  {cat.count} {cat.count === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between px-1">
                <div>
                  <p className="text-base font-bold capitalize tracking-tight text-[#141413] group-hover:text-amber-700">
                    {cat.category}
                  </p>
                  <p className="text-xs text-stone-500">Explore collection</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition-colors group-hover:bg-[#141413] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <HomeProductShowcase
        featured={featured}
        newest={newest}
        under100={under100}
      />

      {dealProduct && <DealOfTheDay product={dealProduct} />}

      <section className="animate-fade-up stagger-2">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Curated Edits
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Explore by Lifestyle
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              tag: "Tech & Audio",
              title: "Work From Anywhere",
              desc: "Wireless headphones, crisp displays, and desk essentials built for focus.",
              href: "/categories/electronics",
              bg: "from-stone-900 to-stone-800 text-white",
              pill: "bg-white/15 text-amber-300",
            },
            {
              tag: "Style Edit",
              title: "Everyday Wardrobe",
              desc: "Minimalist apparel, versatile bags, and accessories that move with you.",
              href: "/categories/fashion",
              bg: "from-amber-900 to-stone-900 text-white",
              pill: "bg-white/15 text-amber-200",
            },
            {
              tag: "Living Spaces",
              title: "Modern Home",
              desc: "Warm lighting, clean organization, and tactile pieces for calm rooms.",
              href: "/categories/home",
              bg: "from-emerald-950 to-stone-900 text-white",
              pill: "bg-white/15 text-emerald-300",
            },
          ].map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${col.bg}`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${col.pill}`}
                >
                  {col.tag}
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-tight">
                  {col.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {col.desc}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition group-hover:translate-x-1">
                Shop Edit
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="animate-fade-up stagger-3 overflow-hidden rounded-3xl bg-[#141413] p-7 text-white shadow-xl sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              <Truck className="h-3.5 w-3.5" />
              Doorstep Convenience
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Zero upfront risk with{" "}
              <span className="font-editorial font-normal italic text-amber-300">
                Cash on Delivery.
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-300">
              Inspect your package at delivery and pay only when it reaches your
              hands. Orders above $100 ship completely free.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141413] transition hover:bg-amber-300"
              >
                Start Shopping
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/orders"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Track Your Orders
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            {[
              {
                icon: ShoppingBag,
                step: "01",
                title: "Order in Seconds",
                desc: "Add items & confirm address",
              },
              {
                icon: PackageCheck,
                step: "02",
                title: "Fast Dispatch",
                desc: "Live order status timeline",
              },
              {
                icon: CheckCircle2,
                step: "03",
                title: "Pay at Door",
                desc: "Cash on delivery + 7-day return",
              },
            ].map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between">
                  <step.icon className="h-5 w-5 text-amber-300" />
                  <span className="font-mono text-xs font-semibold text-stone-400">
                    {step.step}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {step.title}
                </p>
                <p className="mt-1 text-xs text-stone-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="animate-fade-up stagger-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Just Landed
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="group inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#141413] hover:text-[#141413]"
          >
            View Newest
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Trusted by Shoppers
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Why Customers Love NovaMart
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              quote:
                "Super smooth Cash on Delivery experience. Ordered wireless headphones and got real-time status updates until it reached my door.",
              author: "Aarav M.",
              tag: "Verified COD Buyer",
            },
            {
              quote:
                "Clean storefront, accurate stock counts, and fast dispatch. The 7-day return option gave me full peace of mind.",
              author: "Priya S.",
              tag: "Repeat Customer",
            },
            {
              quote:
                "Love that only verified buyers can leave reviews — helped me pick the right desk lamp on the first try.",
              author: "Rohan K.",
              tag: "Verified COD Buyer",
            },
          ].map((item) => (
            <div
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-stone-300" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-stone-100 pt-3">
                <p className="text-sm font-bold text-[#141413]">
                  {item.author}
                </p>
                <p className="text-[11px] font-medium text-emerald-700">
                  {item.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NewsletterSignup />

      <RecentlyViewedSection title="Continue Where You Left Off" />
    </div>
  );
}

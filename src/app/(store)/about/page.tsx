import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  RotateCcw,
  Star,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="animate-fade-up relative overflow-hidden rounded-3xl bg-[#141413] p-8 text-white shadow-2xl shadow-stone-900/15 sm:p-14">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Our Story
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.08]">
            Shopping built on trust,{" "}
            <span className="font-editorial font-normal italic text-amber-300">
              not upfront risk.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
            NovaMart is a modern online storefront offering curated electronics,
            fashion, home decor, and everyday accessories — designed around
            transparent pricing, live order tracking, and Cash on Delivery.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#141413] transition hover:bg-amber-300"
            >
              Explore the Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { value: "100%", label: "Cash on Delivery" },
          { value: "$100+", label: "Free Doorstep Shipping" },
          { value: "7 Days", label: "Hassle-Free Returns" },
          { value: "4.8/5", label: "Verified Buyer Ratings" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-stone-200/80 bg-white p-6 text-center shadow-2xs"
          >
            <p className="text-2xl font-extrabold tabular-nums text-[#141413] sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium text-stone-500">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            What Sets Us Apart
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Three Pillars of NovaMart
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: "Curated Quality",
              desc: "Every item is selected for everyday durability, thoughtful design, and honest pricing.",
            },
            {
              icon: ShieldCheck,
              title: "Pay at Your Door",
              desc: "Shop with confidence using Cash on Delivery — no card details required online.",
            },
            {
              icon: Star,
              title: "Verified Reviews Only",
              desc: "Only shoppers who have actually received an item can review it, keeping ratings authentic.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-[#141413]">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#141413]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-2xs sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              How It Works
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413]">
              From Cart to Doorstep
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold text-[#141413] underline hover:text-amber-700"
          >
            Start browsing &rarr;
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: Truck,
              step: "Step 01",
              title: "Browse & Order",
              desc: "Pick your favorites, choose variants, and confirm your shipping address in seconds.",
            },
            {
              icon: CheckCircle2,
              step: "Step 02",
              title: "Track Live Updates",
              desc: "Follow every stage from Confirmed to Shipped and Delivered inside My Orders.",
            },
            {
              icon: RotateCcw,
              step: "Step 03",
              title: "Pay Cash & Relax",
              desc: "Pay in cash on delivery with a full 7-day return window if anything isn't right.",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-stone-100 bg-stone-50/70 p-5"
            >
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-amber-700" />
                <span className="font-mono text-xs font-semibold text-stone-400">
                  {s.step}
                </span>
              </div>
              <p className="mt-3 font-bold text-[#141413]">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

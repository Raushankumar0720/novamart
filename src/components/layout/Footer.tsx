import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-800 bg-[#141413] text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-stone-800 pb-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-bold tracking-tight text-white">
              NovaMart
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-400">
              Curated electronics, lifestyle essentials, and modern home goods.
              Crafted for effortless everyday living with trusted Cash on
              Delivery.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs text-stone-400">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-amber-400" />
                Free delivery over $100
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Pay on Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
                7-Day Returns
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Shop
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-white"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="transition hover:text-white"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/products?sort=rating"
                  className="transition hover:text-white"
                >
                  Top Rated
                </Link>
              </li>
              <li>
                <Link
                  href="/products?sort=newest"
                  className="transition hover:text-white"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Company
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-white">
                  Terms &amp; COD Policy
                </Link>
              </li>
              <li>
                <Link href="/orders" className="transition hover:text-white">
                  Track Orders
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>&copy; 2026 NovaMart. All rights reserved.</p>
          <p>Cash on Delivery Store &middot; Curated Everyday Essentials</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ShoppingBag,
  Heart,
  Package,
  Shield,
  Sparkles,
  Search,
  ArrowRight,
  Loader2,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth-helpers";
import type { ProductDTO } from "@/types";
import { CartBadge } from "@/components/cart/CartBadge";
import { WishlistBadge } from "@/components/cart/WishlistBadge";
import { CartSync } from "@/components/cart/CartSync";
import { CartDrawer } from "@/components/cart/CartDrawer";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function getFirstInitial(name?: string, email?: string) {
  const firstWord = name?.trim().split(/\s+/)[0];
  const letter = firstWord?.[0] || email?.[0] || "U";
  return letter.toUpperCase();
}

export function NavbarClient({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ProductDTO[]>([]);
  const [searching, setSearching] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const initial = user ? getFirstInitial(user.name, user.email) : "";

  useEffect(() => {
    const q = searchQuery.trim();
    if (!searchOpen || q.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/products?search=${encodeURIComponent(q)}&limit=5`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setSuggestions(Array.isArray(data.products) ? data.products : []);
        }
      } catch {
        // aborted or network error
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, searchOpen]);

  function handleQuickSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <>
      <header className="sticky top-0 z-40">
        <CartSync userId={user?.id ?? null} />

        <div className="bg-[#141413] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-stone-200 sm:text-xs">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-amber-400" />
            Free shipping on orders over $100 &middot; Pay via Cash on Delivery
            &middot; Use code <strong className="text-amber-300">WELCOME10</strong> for 10% off
          </span>
        </div>

        <div className="border-b border-stone-200/80 bg-[#FAF8F5]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center transition-opacity hover:opacity-85"
              >
                <Image
                  src="/images/logo.svg"
                  alt="NovaMart"
                  width={144}
                  height={32}
                  priority
                />
              </Link>

              <nav className="hidden items-center gap-1 md:flex">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                        active
                          ? "bg-[#141413] text-white shadow-xs"
                          : "text-stone-600 hover:bg-stone-200/60 hover:text-[#141413]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search products"
                className={`rounded-full p-2 transition ${
                  searchOpen
                    ? "bg-[#141413] text-white"
                    : "text-stone-600 hover:bg-stone-200/60 hover:text-[#141413]"
                }`}
              >
                <Search className="h-[18px] w-[18px]" />
              </button>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative rounded-full p-2 text-stone-600 transition hover:bg-stone-200/60 hover:text-[#141413]"
              >
                <Heart className="h-[18px] w-[18px]" />
                <WishlistBadge />
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Open Cart"
                className="relative rounded-full p-2 text-stone-600 transition hover:bg-stone-200/60 hover:text-[#141413]"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                <CartBadge />
              </button>

              <div className="hidden items-center gap-2 pl-2 md:flex">
                {user ? (
                  <>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-700"
                      >
                        <Shield className="h-3.5 w-3.5" />
                        Admin
                      </Link>
                    )}
                    <Link
                      href="/orders"
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-stone-50"
                    >
                      <Package className="h-3.5 w-3.5" />
                      Orders
                    </Link>
                    <Link
                      href="/account"
                      aria-label="Profile"
                      title="Profile"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141413] text-xs font-bold text-white ring-2 ring-stone-200 transition hover:bg-stone-800"
                    >
                      {initial}
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="rounded-full px-3.5 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-200/60 hover:text-[#141413]"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      className="rounded-full bg-[#141413] px-4 py-1.5 text-sm font-medium text-white shadow-xs transition hover:bg-stone-800"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="rounded-full p-2 text-stone-700 transition hover:bg-stone-200/60 md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="animate-fade-up border-t border-stone-200 bg-white px-4 py-3.5">
              <div className="relative mx-auto max-w-2xl">
                <form
                  onSubmit={handleQuickSearch}
                  className="flex items-center gap-2"
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-stone-400" />
                    <input
                      type="search"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSearchQuery(val);
                        if (val.trim().length < 2) {
                          setSuggestions([]);
                          setSearching(false);
                        }
                      }}
                      placeholder="Search products, brands, or categories..."
                      className="w-full rounded-full border border-stone-300 bg-stone-50 py-2 pl-10 pr-9 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
                    />
                    {searching && (
                      <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-stone-400" />
                    )}
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#141413] px-5 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="rounded-full p-2 text-stone-500 hover:bg-stone-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </form>

                {searchQuery.trim().length >= 2 && (
                  <div className="mt-2.5 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
                    {suggestions.length > 0 ? (
                      <>
                        <div className="divide-y divide-stone-100">
                          {suggestions.map((item) => (
                            <Link
                              key={item._id}
                              href={`/products/${item._id}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-stone-50"
                            >
                              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-stone-100">
                                <Image
                                  src={
                                    item.images[0] ||
                                    "https://picsum.photos/seed/placeholder/100/100"
                                  }
                                  alt={item.name}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-[#141413]">
                                  {item.name}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  {item.brand} &middot;{" "}
                                  <span className="capitalize">
                                    {item.category}
                                  </span>
                                </p>
                              </div>
                              <span className="text-sm font-bold tabular-nums text-[#141413]">
                                ${item.price.toFixed(2)}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href={`/products?search=${encodeURIComponent(searchQuery.trim())}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-center gap-1.5 border-t border-stone-100 bg-stone-50 py-2.5 text-xs font-semibold text-[#141413] transition hover:bg-stone-100"
                        >
                          View all results for &ldquo;{searchQuery.trim()}&rdquo;
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </>
                    ) : !searching ? (
                      <p className="px-4 py-3 text-center text-xs text-stone-500">
                        No products matching &ldquo;{searchQuery.trim()}&rdquo;.
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            </div>
          )}

          {mobileOpen && (
            <div className="animate-fade-up border-t border-stone-200 bg-[#FAF8F5] px-4 py-4 md:hidden">
              <nav className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive(link.href)
                        ? "bg-[#141413] text-white"
                        : "text-stone-700 hover:bg-stone-200/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-stone-200" />
                {user ? (
                  <>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-xl bg-amber-600 px-3.5 py-2.5 text-sm font-semibold text-white"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <Link
                      href="/orders"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-200/60"
                    >
                      My Orders
                    </Link>
                    <Link
                      href="/account"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-200/60"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#141413] text-xs font-bold text-white">
                        {initial}
                      </span>
                      Profile
                    </Link>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-center text-sm font-medium text-stone-800"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl bg-[#141413] px-3 py-2.5 text-center text-sm font-medium text-white"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        isLoggedIn={Boolean(user)}
      />
    </>
  );
}

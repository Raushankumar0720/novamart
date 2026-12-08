"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { X, ShoppingBag, Trash2, ArrowRight, Sparkles } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/lib/stores/cart.store";

export function CartDrawer({
  open,
  onClose,
  isLoggedIn,
}: {
  open: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  if (!open) return null;

  const subtotal = hydrated
    ? items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : 0;
  const freeThreshold = 100;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeThreshold) * 100);
  const totalCount = hydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  function handleCheckout() {
    onClose();
    if (!isLoggedIn) {
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    router.push("/checkout");
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-label="Shopping Cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#141413]" />
            <h2 className="text-base font-bold text-[#141413]">
              Your Cart ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {hydrated && items.length > 0 && (
          <div className="border-b border-stone-200 bg-white px-5 py-3">
            <div className="flex items-center justify-between text-xs font-medium text-stone-700">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                {remaining === 0 ? (
                  <span className="font-semibold text-emerald-700">
                    Unlocked Free COD Shipping!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="tabular-nums text-[#141413]">
                      ${remaining.toFixed(2)}
                    </strong>{" "}
                    for Free Shipping
                  </span>
                )}
              </span>
              <span className="tabular-nums text-stone-400">
                {Math.round(progressPct)}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  remaining === 0 ? "bg-emerald-600" : "bg-amber-500"
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!hydrated ? (
            <div className="space-y-3">
              <div className="h-20 animate-pulse rounded-xl bg-white" />
              <div className="h-20 animate-pulse rounded-xl bg-white" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-200/70 text-[#141413]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-bold text-[#141413]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-stone-500">
                Add items from the store and pay effortlessly with Cash on
                Delivery.
              </p>
              <Link
                href="/products"
                onClick={onClose}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
              >
                Explore Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variant}`}
                  className="flex gap-3 rounded-2xl border border-stone-200/80 bg-white p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                    <Image
                      src={
                        item.image ||
                        "https://picsum.photos/seed/placeholder/200/200"
                      }
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.productId}`}
                        onClick={onClose}
                        className="line-clamp-1 text-sm font-semibold text-[#141413] hover:text-amber-700"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.variant)}
                        aria-label={`Remove ${item.name}`}
                        className="text-stone-400 transition hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {item.variant && (
                      <p className="text-[11px] text-stone-500">
                        {item.variant}
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-stone-200 bg-stone-50">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.productId, item.variant)
                          }
                          disabled={item.quantity <= 1}
                          className="px-2 py-0.5 text-xs font-semibold disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.productId, item.variant)
                          }
                          disabled={item.quantity >= item.stock}
                          className="px-2 py-0.5 text-xs font-semibold disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-bold tabular-nums text-[#141413]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {hydrated && items.length > 0 && (
          <div className="border-t border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-600">Subtotal</span>
              <span className="text-lg font-bold tabular-nums text-[#141413]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-stone-400">
              Shipping calculated at checkout &middot; Pay via Cash on Delivery
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={onClose}
                className="rounded-full border border-stone-300 bg-white py-2.5 text-center text-xs font-semibold text-[#141413] transition hover:border-[#141413]"
              >
                View Cart
              </Link>
              <button
                type="button"
                onClick={handleCheckout}
                className="inline-flex items-center justify-center gap-1 rounded-full bg-[#141413] py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
              >
                Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

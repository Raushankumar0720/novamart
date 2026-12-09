"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2, ShoppingBag, ArrowRight, Sparkles, Tag, X } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/lib/stores/cart.store";
import { evaluatePromoCode, PROMO_CODES } from "@/lib/promo";

export function CartClient({ isLoggedIn }: { isLoggedIn: boolean }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const setPromoCode = useCartStore((s) => s.setPromoCode);
  const clearPromoCode = useCartStore((s) => s.clearPromoCode);
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState("");

  if (!hydrated) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-stone-200 bg-white" />
    );
  }

  if (items.length === 0) {
    return (
      <div className="animate-fade-up rounded-2xl border border-stone-200/80 bg-white p-14 text-center shadow-2xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-[#141413]">
          <ShoppingBag className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#141413]">
          Your cart is empty
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Explore our curated collection and add items to get started.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Browse Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const freeShippingThreshold = 100;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const baseShippingFee = subtotal >= freeShippingThreshold ? 0 : 10;

  const promoEval = evaluatePromoCode(promoCode, subtotal, baseShippingFee);
  const shippingFee = promoEval.shippingFee;
  const discount = promoEval.discount;
  const total = Math.max(0, subtotal - discount + shippingFee);

  function applyPromo(codeToApply: string) {
    const res = evaluatePromoCode(codeToApply, subtotal, baseShippingFee);
    if (!res.valid) {
      setPromoMsg(res.error || "Invalid promo code");
      return;
    }
    setPromoCode(res.code);
    setPromoInput("");
    setPromoMsg("");
  }

  function handlePromoSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!promoInput.trim()) return;
    applyPromo(promoInput);
  }

  function handleCheckout() {
    if (!isLoggedIn) {
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    router.push("/checkout");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-stone-700">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              {remainingForFree === 0 ? (
                <span className="font-semibold text-emerald-700">
                  You unlocked Free Cash on Delivery Shipping!
                </span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="tabular-nums text-[#141413]">
                    ${remainingForFree.toFixed(2)}
                  </strong>{" "}
                  more for Free Shipping
                </span>
              )}
            </span>
            <span className="tabular-nums text-stone-400">
              {Math.round(progressPct)}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                remainingForFree === 0 ? "bg-emerald-600" : "bg-amber-500"
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {items.map((item) => (
          <div
            key={`${item.productId}-${item.variant}`}
            className="flex flex-col gap-4 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs transition hover:border-stone-300 sm:flex-row sm:items-center"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
              <Image
                src={
                  item.image ||
                  "https://picsum.photos/seed/placeholder/200/200"
                }
                alt={item.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${item.productId}`}
                className="font-semibold text-[#141413] transition hover:text-amber-700"
              >
                {item.name}
              </Link>
              {item.variant && (
                <p className="mt-0.5 text-xs text-stone-500">
                  Variant: {item.variant}
                </p>
              )}
              <p className="mt-1 text-sm font-medium tabular-nums text-stone-600">
                ${item.price.toFixed(2)} each
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-stone-300 bg-stone-50/50">
                <button
                  type="button"
                  onClick={() =>
                    decreaseQuantity(item.productId, item.variant)
                  }
                  disabled={item.quantity <= 1}
                  className="px-3 py-1 text-sm font-semibold text-stone-700 disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    increaseQuantity(item.productId, item.variant)
                  }
                  disabled={item.quantity >= item.stock}
                  className="px-3 py-1 text-sm font-semibold text-stone-700 disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <span className="w-20 text-right text-sm font-bold tabular-nums text-[#141413]">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

              <button
                type="button"
                onClick={() => removeItem(item.productId, item.variant)}
                aria-label={`Remove ${item.name}`}
                className="rounded-full p-2 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold uppercase tracking-wider text-rose-600 transition hover:text-rose-700"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <div className="h-fit space-y-5 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs lg:sticky lg:top-24">
        <h2 className="text-lg font-bold tracking-tight text-[#141413]">
          Order Summary
        </h2>

        <div className="space-y-2.5 border-b border-stone-100 pb-4">
          <form onSubmit={handlePromoSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code"
                aria-label="Promo code"
                className="w-full rounded-full border border-stone-300 bg-stone-50/70 py-2 pl-8 pr-3 text-xs font-medium uppercase text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
            >
              Apply
            </button>
          </form>

          {promoMsg && (
            <p className="text-xs text-rose-600">{promoMsg}</p>
          )}

          {promoEval.valid ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
              <span>
                <strong>{promoEval.code}</strong> &middot; {promoEval.label}
              </span>
              <button
                type="button"
                onClick={clearPromoCode}
                aria-label="Remove promo code"
                className="text-emerald-700 hover:text-emerald-950"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {PROMO_CODES.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => applyPromo(p.code)}
                  className="rounded-full border border-dashed border-stone-300 bg-stone-50 px-2.5 py-0.5 text-[10px] font-semibold text-stone-600 transition hover:border-[#141413] hover:text-[#141413]"
                >
                  {p.code}
                </button>
              ))}
            </div>
          )}
        </div>

        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-600">Subtotal</dt>
            <dd className="font-semibold tabular-nums text-[#141413]">
              ${subtotal.toFixed(2)}
            </dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Promo Discount ({promoEval.code})</dt>
              <dd className="font-semibold tabular-nums">
                -${discount.toFixed(2)}
              </dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-stone-600">Shipping</dt>
            <dd className="font-semibold tabular-nums text-[#141413]">
              {shippingFee === 0 ? (
                <span className="text-emerald-700">Free</span>
              ) : (
                `$${shippingFee.toFixed(2)}`
              )}
            </dd>
          </div>
          <div className="flex justify-between border-t border-stone-200 pt-3.5 text-base font-bold text-[#141413]">
            <dt>Total</dt>
            <dd className="tabular-nums">${total.toFixed(2)}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleCheckout}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
        >
          Proceed to Checkout
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-center text-xs text-stone-400">
          Cash on Delivery &middot; Pay when your order arrives
        </p>
      </div>
    </div>
  );
}

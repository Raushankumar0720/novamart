"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Tag, X, Check } from "lucide-react";
import {
  checkoutAddressSchema,
  type CheckoutAddressFormValues,
} from "@/lib/validations/order";
import { placeOrderAction } from "@/actions/order.actions";
import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/lib/stores/cart.store";
import { evaluatePromoCode, PROMO_CODES } from "@/lib/promo";
import type { SavedAddressDTO } from "@/types";

export function CheckoutForm({
  defaultName,
  savedAddresses = [],
}: {
  defaultName: string;
  savedAddresses?: SavedAddressDTO[];
}) {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const setPromoCode = useCartStore((s) => s.setPromoCode);
  const clearPromoCode = useCartStore((s) => s.clearPromoCode);

  const [serverError, setServerError] = useState("");
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutAddressFormValues>({
    resolver: zodResolver(checkoutAddressSchema),
    defaultValues: {
      name: defaultName,
      phone: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      country: "India",
      saveAddress: false,
      addressLabel: "Home",
    },
  });

  const saveAddressChecked = watch("saveAddress");

  if (!hydrated) {
    return (
      <div className="h-72 animate-pulse rounded-2xl border border-stone-200 bg-white" />
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-stone-200/80 bg-white p-10 text-center shadow-2xs">
        <p className="text-base font-semibold text-[#141413]">
          Your cart is empty
        </p>
        <p className="mt-1 text-sm text-stone-600">
          Add products to your cart before proceeding to checkout.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const baseShippingFee = subtotal >= 100 ? 0 : 10;
  const promoEval = evaluatePromoCode(promoCode, subtotal, baseShippingFee);
  const shippingFee = promoEval.shippingFee;
  const discount = promoEval.discount;
  const total = Math.max(0, subtotal - discount + shippingFee);

  function fillSavedAddress(addr: SavedAddressDTO) {
    setSelectedAddressId(addr._id);
    setValue("name", addr.name, { shouldValidate: true });
    setValue("phone", addr.phone, { shouldValidate: true });
    setValue("address", addr.address, { shouldValidate: true });
    setValue("city", addr.city, { shouldValidate: true });
    setValue("state", addr.state, { shouldValidate: true });
    setValue("postalCode", addr.postalCode, { shouldValidate: true });
    setValue("country", addr.country, { shouldValidate: true });
    setValue("saveAddress", false);
  }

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

  async function onSubmit(values: CheckoutAddressFormValues) {
    setServerError("");
    const result = await placeOrderAction({
      ...values,
      promoCode: promoEval.valid ? promoEval.code : undefined,
    });
    if (result && !result.success) {
      setServerError(result.message);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs lg:col-span-2"
      >
        {savedAddresses.length > 0 && (
          <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600">
              <MapPin className="h-3.5 w-3.5 text-amber-700" />
              Saved Addresses (1-Click Fill)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {savedAddresses.map((addr) => {
                const active = selectedAddressId === addr._id;
                return (
                  <button
                    key={addr._id}
                    type="button"
                    onClick={() => fillSavedAddress(addr)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-left text-xs transition ${
                      active
                        ? "border-[#141413] bg-[#141413] text-white shadow-xs"
                        : "border-stone-200 bg-white text-stone-700 hover:border-[#141413]"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-amber-300" />}
                    <span className="font-bold">{addr.label}</span>
                    <span className="opacity-75">
                      &middot; {addr.city}, {addr.postalCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <h2 className="text-lg font-bold tracking-tight text-[#141413]">
          Shipping Address
        </h2>

        {serverError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {serverError}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-name"
              className="block text-sm font-medium text-stone-800"
            >
              Full Name
            </label>
            <input
              id="checkout-name"
              type="text"
              {...register("name")}
              aria-describedby={errors.name ? "checkout-name-err" : undefined}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.name && (
              <p
                id="checkout-name-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-phone"
              className="block text-sm font-medium text-stone-800"
            >
              Phone Number
            </label>
            <input
              id="checkout-phone"
              type="tel"
              {...register("phone")}
              aria-describedby={errors.phone ? "checkout-phone-err" : undefined}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.phone && (
              <p
                id="checkout-phone-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-address"
            className="block text-sm font-medium text-stone-800"
          >
            Address Line
          </label>
          <input
            id="checkout-address"
            type="text"
            {...register("address")}
            aria-describedby={
              errors.address ? "checkout-address-err" : undefined
            }
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
          />
          {errors.address && (
            <p
              id="checkout-address-err"
              role="alert"
              className="mt-1 text-xs text-rose-600"
            >
              {errors.address.message}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-city"
              className="block text-sm font-medium text-stone-800"
            >
              City
            </label>
            <input
              id="checkout-city"
              type="text"
              {...register("city")}
              aria-describedby={errors.city ? "checkout-city-err" : undefined}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.city && (
              <p
                id="checkout-city-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.city.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-state"
              className="block text-sm font-medium text-stone-800"
            >
              State
            </label>
            <input
              id="checkout-state"
              type="text"
              {...register("state")}
              aria-describedby={errors.state ? "checkout-state-err" : undefined}
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.state && (
              <p
                id="checkout-state-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-postal"
              className="block text-sm font-medium text-stone-800"
            >
              Pincode / Postal Code
            </label>
            <input
              id="checkout-postal"
              type="text"
              {...register("postalCode")}
              aria-describedby={
                errors.postalCode ? "checkout-postal-err" : undefined
              }
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.postalCode && (
              <p
                id="checkout-postal-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.postalCode.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-country"
              className="block text-sm font-medium text-stone-800"
            >
              Country
            </label>
            <input
              id="checkout-country"
              type="text"
              {...register("country")}
              aria-describedby={
                errors.country ? "checkout-country-err" : undefined
              }
              className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#141413] focus:outline-none"
            />
            {errors.country && (
              <p
                id="checkout-country-err"
                role="alert"
                className="mt-1 text-xs text-rose-600"
              >
                {errors.country.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-stone-200 bg-stone-50/60 p-3.5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              {...register("saveAddress")}
              className="h-4 w-4 rounded border-stone-300 accent-[#141413]"
            />
            Save this address for future orders
          </label>

          {saveAddressChecked && (
            <input
              type="text"
              placeholder="Label (e.g. Home, Office)"
              {...register("addressLabel")}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          )}
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="text-sm font-semibold text-emerald-950">
            Payment Method: Cash on Delivery (COD)
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Pay safely with cash when your order arrives at your doorstep.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#141413] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Placing Order..." : "Place Order (Cash on Delivery)"}
        </button>
      </form>

      <div className="h-fit space-y-5 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs lg:sticky lg:top-24">
        <h2 className="text-lg font-bold tracking-tight text-[#141413]">
          Order Summary
        </h2>

        <ul className="divide-y divide-stone-100 text-sm">
          {items.map((item) => (
            <li
              key={`${item.productId}-${item.variant}`}
              className="flex justify-between py-2"
            >
              <span className="text-stone-700">
                {item.name} &times; {item.quantity}
              </span>
              <span className="font-medium tabular-nums text-[#141413]">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 border-y border-stone-100 py-3.5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code"
                aria-label="Promo code"
                className="w-full rounded-full border border-stone-300 bg-stone-50/70 py-1.5 pl-8 pr-3 text-xs font-medium uppercase text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => applyPromo(promoInput)}
              className="rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
            >
              Apply
            </button>
          </div>
          {promoMsg && <p className="text-xs text-rose-600">{promoMsg}</p>}
          {promoEval.valid ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
              <span>
                <strong>{promoEval.code}</strong> &middot; {promoEval.label}
              </span>
              <button
                type="button"
                onClick={clearPromoCode}
                aria-label="Remove promo code"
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
                  className="rounded-full border border-dashed border-stone-300 bg-stone-50 px-2.5 py-0.5 text-[10px] font-semibold text-stone-600 transition hover:border-[#141413]"
                >
                  {p.code}
                </button>
              ))}
            </div>
          )}
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-600">Subtotal</dt>
            <dd className="font-medium tabular-nums">${subtotal.toFixed(2)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Discount ({promoEval.code})</dt>
              <dd className="font-semibold tabular-nums">
                -${discount.toFixed(2)}
              </dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-stone-600">Shipping</dt>
            <dd className="font-medium tabular-nums">
              {shippingFee === 0 ? (
                <span className="text-emerald-700">Free</span>
              ) : (
                `$${shippingFee.toFixed(2)}`
              )}
            </dd>
          </div>
          <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold">
            <dt>Total</dt>
            <dd className="tabular-nums">${total.toFixed(2)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

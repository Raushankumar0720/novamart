import { Suspense } from "react";
import { connection } from "next/server";
import connectDB from "@/lib/mogodb";
import User from "@/models/User";
import { requireUserOrRedirect } from "@/lib/auth-helpers";
import { CheckoutForm } from "@/components/orders/CheckoutForm";
import type { SavedAddressDTO } from "@/types";

async function CheckoutContent() {
  await connection();
  const user = await requireUserOrRedirect("/checkout");
  await connectDB();

  const dbUser = await User.findById(user.id).lean();
  const savedAddresses: SavedAddressDTO[] = (dbUser?.savedAddresses ?? []).map(
    (a) => ({
      _id: String(a._id),
      label: a.label,
      name: a.name,
      phone: a.phone,
      address: a.address,
      city: a.city,
      state: a.state,
      postalCode: a.postalCode,
      country: a.country,
    })
  );

  return (
    <CheckoutForm defaultName={user.name} savedAddresses={savedAddresses} />
  );
}

export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Cash on Delivery
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#141413]">
          Checkout
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="h-72 animate-pulse rounded-2xl border border-stone-200 bg-white" />
        }
      >
        <CheckoutContent />
      </Suspense>
    </div>
  );
}

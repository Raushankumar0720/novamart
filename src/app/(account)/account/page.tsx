import { Suspense } from "react";
import { connection } from "next/server";
import connectDB from "@/lib/mogodb";
import User from "@/models/User";
import { requireUserOrRedirect } from "@/lib/auth-helpers";
import { ProfileClient } from "@/components/account/ProfileClient";
import type { SavedAddressDTO, UserRole } from "@/types";

async function ProfileContent() {
  await connection();
  const sessionUser = await requireUserOrRedirect("/account");
  await connectDB();

  const dbUser = await User.findById(sessionUser.id).lean();
  const createdAt =
    dbUser && "createdAt" in dbUser && dbUser.createdAt
      ? new Date(String(dbUser.createdAt)).toISOString()
      : new Date().toISOString();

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
    <ProfileClient
      profile={{
        name: dbUser?.name ?? sessionUser.name,
        email: dbUser?.email ?? sessionUser.email,
        role: (dbUser?.role ?? sessionUser.role) as UserRole,
        createdAt,
      }}
      initialAddresses={savedAddresses}
    />
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-2xl border border-stone-200 bg-white" />
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

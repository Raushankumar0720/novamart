"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, Pencil, MapPin, Plus, Trash2 } from "lucide-react";
import { updateProfileAction } from "@/actions/auth.actions";
import {
  saveAddressAction,
  deleteAddressAction,
} from "@/actions/address.actions";
import { useCartStore } from "@/lib/stores/cart.store";
import type { ActionResult, SavedAddressDTO, UserRole } from "@/types";

interface ProfileProps {
  profile: {
    name: string;
    email: string;
    role: UserRole;
    createdAt: string;
  };
  initialAddresses?: SavedAddressDTO[];
}

const initialState: ActionResult = { success: false, message: "" };

export function ProfileClient({
  profile,
  initialAddresses = [],
}: ProfileProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    initialState
  );

  const [addresses, setAddresses] =
    useState<SavedAddressDTO[]>(initialAddresses);
  const [addingAddr, setAddingAddr] = useState(false);
  const [addrMsg, setAddrMsg] = useState("");
  const [addrSaving, setAddrSaving] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: "Home",
    name: profile.name,
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [state.success, router]);

  const initial = (
    profile.name.trim().split(/\s+/)[0]?.[0] ||
    profile.email[0] ||
    "U"
  ).toUpperCase();

  async function handleLogout() {
    useCartStore.getState().clearCart();
    sessionStorage.removeItem("novamart-cart-synced-user");
    await signOut({ callbackUrl: "/" });
  }

  async function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    setAddrSaving(true);
    setAddrMsg("");
    const res = await saveAddressAction(addrForm);
    setAddrSaving(false);
    setAddrMsg(res.message);
    if (res.success && res.data) {
      setAddresses(res.data);
      setAddingAddr(false);
      setAddrForm({
        label: "Home",
        name: profile.name,
        phone: "",
        address: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
      });
    }
  }

  async function handleDeleteAddress(id: string) {
    const res = await deleteAddressAction(id);
    if (res.success && res.data) {
      setAddresses(res.data);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#141413] text-xl font-bold text-white">
              {initial}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#141413]">
                {profile.name}
              </h1>
              <p className="text-sm text-stone-500">{profile.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setNameInput(profile.name);
              setEditing((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-[#141413] transition hover:border-[#141413] hover:bg-stone-50"
          >
            <Pencil className="h-3.5 w-3.5" />
            {editing ? "Close Edit" : "Edit Profile"}
          </button>
        </div>

        {state.message && (
          <div
            role="alert"
            className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
              state.success
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {state.message}
          </div>
        )}

        {editing ? (
          <form action={formAction} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="profile-name"
                className="block text-sm font-medium text-stone-800"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                aria-describedby={
                  state.fieldErrors?.name ? "profile-name-err" : undefined
                }
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
              />
              {state.fieldErrors?.name && (
                <p
                  id="profile-name-err"
                  role="alert"
                  className="mt-1 text-xs text-rose-600"
                >
                  {state.fieldErrors.name[0]}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isPending}
                className="rounded-full bg-[#141413] px-5 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
              >
                {isPending ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full border border-stone-300 px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-stone-500">Full Name</dt>
              <dd className="mt-0.5 font-semibold text-[#141413]">
                {profile.name}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Email Address</dt>
              <dd className="mt-0.5 font-semibold text-[#141413]">
                {profile.email}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Account Role</dt>
              <dd className="mt-0.5 inline-block rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-800">
                {profile.role}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Member Since</dt>
              <dd className="mt-0.5 font-semibold text-[#141413]">
                {new Date(profile.createdAt).toLocaleDateString()}
              </dd>
            </div>
          </dl>
        )}

        <div className="mt-8 border-t border-stone-200 pt-6">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-700" />
            <h2 className="text-lg font-bold tracking-tight text-[#141413]">
              Saved Shipping Addresses
            </h2>
          </div>
          {addresses.length < 5 && (
            <button
              type="button"
              onClick={() => setAddingAddr((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
            >
              <Plus className="h-3.5 w-3.5" />
              {addingAddr ? "Cancel" : "Add Address"}
            </button>
          )}
        </div>

        {addrMsg && (
          <p className="mt-3 text-xs font-medium text-amber-800">{addrMsg}</p>
        )}

        {addingAddr && (
          <form
            onSubmit={handleAddAddress}
            className="mt-4 grid gap-3 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 sm:grid-cols-2"
          >
            <input
              type="text"
              required
              placeholder="Label (Home, Office)"
              value={addrForm.label}
              onChange={(e) =>
                setAddrForm({ ...addrForm, label: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Full Name"
              value={addrForm.name}
              onChange={(e) =>
                setAddrForm({ ...addrForm, name: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number"
              value={addrForm.phone}
              onChange={(e) =>
                setAddrForm({ ...addrForm, phone: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Street Address"
              value={addrForm.address}
              onChange={(e) =>
                setAddrForm({ ...addrForm, address: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="City"
              value={addrForm.city}
              onChange={(e) =>
                setAddrForm({ ...addrForm, city: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="State"
              value={addrForm.state}
              onChange={(e) =>
                setAddrForm({ ...addrForm, state: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Postal Code"
              value={addrForm.postalCode}
              onChange={(e) =>
                setAddrForm({ ...addrForm, postalCode: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Country"
              value={addrForm.country}
              onChange={(e) =>
                setAddrForm({ ...addrForm, country: e.target.value })
              }
              className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={addrSaving}
                className="rounded-full bg-[#141413] px-5 py-2 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:opacity-60"
              >
                {addrSaving ? "Saving..." : "Save Address"}
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 space-y-3">
          {addresses.length === 0 ? (
            <p className="text-sm text-stone-500">
              No saved addresses yet. Add one here or check &ldquo;Save this
              address&rdquo; during checkout.
            </p>
          ) : (
            addresses.map((addr) => (
              <div
                key={addr._id}
                className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 p-4"
              >
                <div className="text-sm">
                  <p className="font-bold text-[#141413]">
                    {addr.label} &middot;{" "}
                    <span className="font-medium">{addr.name}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {addr.address}, {addr.city}, {addr.state} {addr.postalCode},{" "}
                    {addr.country}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">{addr.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAddress(addr._id)}
                  aria-label={`Delete ${addr.label} address`}
                  className="rounded-full p-2 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

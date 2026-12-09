"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mogodb";
import User from "@/models/User";
import { requireUser } from "@/lib/auth-helpers";
import { checkoutAddressSchema } from "@/lib/validations/order";
import type { ActionResult, SavedAddressDTO } from "@/types";

export async function saveAddressAction(input: {
  label: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}): Promise<ActionResult<SavedAddressDTO[]>> {
  const user = await requireUser();
  const parsed = checkoutAddressSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fill in all address fields",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await connectDB();
  const dbUser = await User.findById(user.id);
  if (!dbUser) {
    return { success: false, message: "User not found" };
  }

  const label = (input.label || "Home").trim().slice(0, 30) || "Home";
  const current = dbUser.savedAddresses ?? [];
  if (current.length >= 5) {
    return {
      success: false,
      message: "You can save up to 5 addresses. Delete one to add another.",
    };
  }

  current.push({
    label,
    name: parsed.data.name,
    phone: parsed.data.phone,
    address: parsed.data.address,
    city: parsed.data.city,
    state: parsed.data.state,
    postalCode: parsed.data.postalCode,
    country: parsed.data.country,
  });

  dbUser.savedAddresses = current;
  await dbUser.save();

  revalidatePath("/account");
  revalidatePath("/checkout");

  const serialized: SavedAddressDTO[] = dbUser.savedAddresses.map((a) => ({
    _id: String(a._id),
    label: a.label,
    name: a.name,
    phone: a.phone,
    address: a.address,
    city: a.city,
    state: a.state,
    postalCode: a.postalCode,
    country: a.country,
  }));

  return {
    success: true,
    message: "Address saved to your address book.",
    data: serialized,
  };
}

export async function deleteAddressAction(
  addressId: string
): Promise<ActionResult<SavedAddressDTO[]>> {
  const user = await requireUser();
  await connectDB();

  const dbUser = await User.findById(user.id);
  if (!dbUser) {
    return { success: false, message: "User not found" };
  }

  dbUser.savedAddresses = (dbUser.savedAddresses ?? []).filter(
    (a) => String(a._id) !== addressId
  );
  await dbUser.save();

  revalidatePath("/account");
  revalidatePath("/checkout");

  const serialized: SavedAddressDTO[] = dbUser.savedAddresses.map((a) => ({
    _id: String(a._id),
    label: a.label,
    name: a.name,
    phone: a.phone,
    address: a.address,
    city: a.city,
    state: a.state,
    postalCode: a.postalCode,
    country: a.country,
  }));

  return {
    success: true,
    message: "Address removed.",
    data: serialized,
  };
}

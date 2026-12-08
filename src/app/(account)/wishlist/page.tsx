import { WishlistClient } from "@/components/cart/WishlistClient";

export default function WishlistPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Saved Items
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#141413]">
          My Wishlist
        </h1>
      </div>
      <WishlistClient />
    </div>
  );
}

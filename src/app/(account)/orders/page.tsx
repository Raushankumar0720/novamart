import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { requireUserOrRedirect } from "@/lib/auth-helpers";
import { getUserOrders } from "@/lib/services/order.service";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";

const filterTabs = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
  { key: "returns", label: "Returns" },
];

async function OrdersListContent({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await connection();
  const user = await requireUserOrRedirect("/orders");
  const { status = "all" } = await searchParams;
  const orders = await getUserOrders(user.id, status);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "all" ? "/orders" : `/orders?status=${tab.key}`}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              status === tab.key
                ? "bg-[#141413] text-white shadow-xs"
                : "border border-stone-200 bg-white text-stone-700 hover:border-[#141413]"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-stone-200/80 bg-white p-12 text-center shadow-2xs">
          <p className="text-base font-semibold text-[#141413]">
            No orders found
          </p>
          <p className="mt-1 text-sm text-stone-500">
            You haven&apos;t placed any orders in this category yet.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-stone-400 hover:shadow-md sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-zinc-900">
                  {order.orderNumber}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {new Date(order.createdAt).toLocaleDateString()} &middot;{" "}
                  {order.items.reduce((s, i) => s + i.quantity, 0)} items
                </p>
              </div>

              <div className="flex items-center gap-4">
                <OrderStatusBadge status={order.status} />
                <span className="text-base font-bold text-zinc-900">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900">My Orders</h1>
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-xl border border-zinc-200 bg-white" />
        }
      >
        <OrdersListContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

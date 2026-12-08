export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-stone-200/80 bg-white p-8 shadow-2xs sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Store Policies
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#141413]">
          Terms &amp; COD Policy
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          All orders placed on NovaMart are fulfilled via Cash on Delivery.
          Please review our ordering, cancellation, and return terms below.
        </p>

        <div className="mt-8 space-y-6 border-t border-stone-100 pt-6 text-sm text-stone-600">
          <div>
            <h2 className="font-bold text-[#141413]">
              1. Cash on Delivery &amp; Shipping
            </h2>
            <p className="mt-1 leading-relaxed">
              Payment is collected in cash upon delivery. Orders of $100 or more
              qualify for free shipping; orders below $100 carry a flat $10
              shipping fee.
            </p>
          </div>
          <div>
            <h2 className="font-bold text-[#141413]">2. Order Cancellations</h2>
            <p className="mt-1 leading-relaxed">
              You may cancel an order directly from your Orders page while its
              status is Pending or Confirmed.
            </p>
          </div>
          <div>
            <h2 className="font-bold text-[#141413]">3. 7-Day Returns</h2>
            <p className="mt-1 leading-relaxed">
              Delivered orders are eligible for a return request within 7 days of
              delivery via your order details page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

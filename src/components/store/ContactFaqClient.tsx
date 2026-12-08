"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does Cash on Delivery (COD) work?",
    a: "Place your order online with zero upfront payment. You pay in cash directly when your package arrives at your doorstep.",
  },
  {
    q: "When is shipping free?",
    a: "All orders of $100 or more qualify for free shipping automatically. Orders under $100 have a flat $10 shipping fee.",
  },
  {
    q: "How do I cancel or return an order?",
    a: "You can cancel Pending or Confirmed orders from My Orders. Delivered orders can be requested for return within 7 days of delivery.",
  },
  {
    q: "Who can leave a product review?",
    a: "Only customers with a Delivered order containing that product can submit, edit, or delete a verified review.",
  },
];

export function ContactFaqClient() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs">
      <h2 className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Frequently Asked Questions
      </h2>
      <div className="mt-4 divide-y divide-stone-100">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="py-3 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-[#141413] transition hover:text-amber-700"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-stone-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#141413]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-2 text-xs leading-relaxed text-stone-600">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

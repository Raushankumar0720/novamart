"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-[#FAF8F5] to-white p-7 shadow-sm sm:p-12">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber-300/25 blur-3xl" />

      <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            NovaMart Insider Club
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Get early access to{" "}
            <span className="font-editorial font-normal italic text-amber-700">
              new drops &amp; curated deals.
            </span>
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Join shoppers who receive weekly curated picks, restock alerts, and
            priority Cash on Delivery perks. No spam, ever.
          </p>
        </div>

        <div className="w-full max-w-md">
          {joined ? (
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-bold">Welcome to the Insider Club!</p>
                <p className="text-xs text-emerald-700">
                  Watch your inbox for our next curated product drop.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email for newsletter"
                placeholder="Enter your email address"
                className="flex-1 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm text-[#141413] shadow-2xs focus:border-[#141413] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
              >
                Join Free
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

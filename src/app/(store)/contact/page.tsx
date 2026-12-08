import { Mail, Clock, MessageSquareHeart } from "lucide-react";
import { ContactFormClient } from "@/components/store/ContactFormClient";
import { ContactFaqClient } from "@/components/store/ContactFaqClient";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="animate-fade-up relative overflow-hidden rounded-3xl border border-stone-200/90 bg-gradient-to-br from-white via-[#FAF8F5] to-amber-50/70 p-7 shadow-sm sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-900">
            <MessageSquareHeart className="h-3.5 w-3.5 text-amber-600" />
            Customer Care
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
            We&apos;re here to{" "}
            <span className="font-editorial font-normal italic text-amber-700">
              help you fast.
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Questions about Cash on Delivery, shipping, or a 7-day return? Pick
            a quick answer below or send us a direct message.
          </p>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-[#141413]">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#141413]">Email Support</p>
                <p className="mt-0.5 text-sm text-stone-600">
                  support@novamart.example
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-[#141413]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#141413]">Support Hours</p>
                <p className="mt-0.5 text-sm text-stone-600">
                  Mon &ndash; Sat, 9:00 AM &ndash; 7:00 PM IST
                </p>
              </div>
            </div>
          </div>

          <ContactFaqClient />
        </div>

        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const topics = [
  "Order Status",
  "Return Request",
  "Product Question",
  "General",
];

export function ContactFormClient() {
  const [topic, setTopic] = useState("Order Status");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setOrderNumber("");
    setMessage("");
  }

  return (
    <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-[#141413]">
        Send us a message
      </h2>
      <p className="mt-1 text-sm text-stone-500">
        Select a topic below and our support team will reply within 24 hours.
      </p>

      {submitted && (
        <div
          role="status"
          className="animate-fade-up mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <div>
            <p className="font-semibold">Message received!</p>
            <p className="mt-0.5 text-xs">
              Thank you for reaching out about <strong>{topic}</strong>. Our
              team will get back to you shortly.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
            Topic
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {topics.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  topic === item
                    ? "bg-[#141413] text-white shadow-xs"
                    : "border border-stone-200 bg-stone-50 text-stone-700 hover:border-[#141413]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-order"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
          >
            Order Number (Optional)
          </label>
          <input
            id="contact-order"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="e.g. ORD-2026-0001"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
      </form>
    </div>
  );
}

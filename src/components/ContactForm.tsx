"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong — please try again.",
      );
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(212,168,87,0.10) 0%, transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
            Check Your Date
          </p>
          <h2 className="mt-3 font-display text-4xl text-brand-cream sm:text-5xl">
            Let's make your night unforgettable.
          </h2>
          <p className="mt-5 text-lg text-brand-cream/70">
            Tell us about your event and we'll get back to you within one
            business day. Prefer to talk?{" "}
            <a href={site.phoneHref} className="text-brand-gold hover:underline">
              {site.phone}
            </a>
            .
          </p>
        </div>

        {status === "success" ? (
          <div className="mt-12 rounded-2xl border border-brand-gold/40 bg-brand-gold/10 p-8 text-center">
            <p className="font-display text-2xl text-brand-cream">
              Got it — thank you.
            </p>
            <p className="mt-2 text-brand-cream/80">
              Ben will be in touch within one business day. If your date is
              urgent, give us a ring at{" "}
              <a href={site.phoneHref} className="text-brand-gold hover:underline">
                {site.phone}
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-12 grid gap-5 rounded-2xl border border-brand-cream/10 bg-brand-cream/[0.03] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                placeholder="Optional"
              />
              <Field label="Event date" name="event_date" type="date" required />
              <Field
                label="Venue / city"
                name="venue"
                placeholder="e.g. Statler City, Buffalo"
              />
              <Field
                label="Estimated guest count"
                name="guests"
                type="number"
                placeholder="120"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-cream/80">
                Event type
              </label>
              <select
                name="event_type"
                required
                className="mt-2 w-full rounded-lg border border-brand-cream/15 bg-brand-ink px-4 py-3 text-brand-cream focus:border-brand-gold focus:outline-none"
                defaultValue="wedding"
              >
                <option value="wedding">Wedding</option>
                <option value="corporate">Corporate / Gala</option>
                <option value="private">Private Party</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-cream/80">
                Tell us about your event
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Vibe, must-play songs, special moments, questions..."
                className="mt-2 w-full rounded-lg border border-brand-cream/15 bg-brand-ink px-4 py-3 text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-gold focus:outline-none"
              />
            </div>
            {/* honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-full bg-brand-gold px-8 py-3.5 text-base font-semibold text-brand-ink shadow-xl shadow-brand-gold/20 transition hover:bg-brand-gold/90 disabled:opacity-60"
            >
              {status === "submitting" ? "Sending..." : "Send Inquiry →"}
            </button>
            {status === "error" && error ? (
              <p className="text-sm text-red-300">{error}</p>
            ) : null}
            <p className="text-center text-xs text-brand-cream/50">
              No spam. We respond personally to every inquiry.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-brand-cream/80">
        {label}
        {required ? <span className="text-brand-gold"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-brand-cream/15 bg-brand-ink px-4 py-3 text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-gold focus:outline-none"
      />
    </div>
  );
}

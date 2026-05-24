const items = [
  {
    title: "Ceremony Music",
    body: "Acoustic, classical, or a custom song for the aisle — live, beautifully arranged, and on cue.",
  },
  {
    title: "Cocktail Hour",
    body: "Jazz combo or strolling horn trio to set the mood while you take photos and your guests mingle.",
  },
  {
    title: "Reception Headliner",
    body: "The full 9-piece show — choreographed horns, lead vocals, rhythm section, the works.",
  },
  {
    title: "DJ Mixing & MC",
    body: "Seamless transitions between live sets and DJ. One vendor, one vibe, all night.",
  },
  {
    title: "Custom First Dance",
    body: "We'll learn your song — arranged for the band, rehearsed, and performed live.",
  },
  {
    title: "Travel-Ready Production",
    body: "Full PA, lighting, and logistics. We've played coast to coast and internationally.",
  },
];

export function WhatYouGet() {
  return (
    <section id="what-you-get" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
            What you actually get
          </p>
          <h2 className="mt-3 font-display text-4xl text-brand-cream sm:text-5xl">
            One band. The whole day.
          </h2>
          <p className="mt-5 text-lg text-brand-cream/70">
            We're not "just the reception band." We handle every musical moment
            from "I do" to last call — so your day flows seamlessly and your
            guests never sit down.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-brand-cream/10 bg-brand-cream/[0.02] p-7 transition hover:border-brand-gold/40 hover:bg-brand-cream/[0.04]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/40 text-brand-gold">
                ♬
              </div>
              <h3 className="mt-5 font-display text-2xl text-brand-cream">
                {item.title}
              </h3>
              <p className="mt-2 text-brand-cream/70">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

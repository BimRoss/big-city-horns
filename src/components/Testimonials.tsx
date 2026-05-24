const reviews = [
  {
    quote:
      "Our guests are STILL talking about the band. The dance floor never emptied — not once. Worth every penny and then some.",
    name: "Lauren & Mike",
    event: "Wedding · Statler City, Buffalo",
  },
  {
    quote:
      "Choreographed horn section, an American Idol-caliber vocalist, and a sound that fills the room without overpowering it. They are the real deal.",
    name: "Corporate Events Director",
    event: "Annual Gala · Niagara Falls",
  },
  {
    quote:
      "They learned our first dance song from scratch and made it sound better than the recording. Cried-laughed-danced kind of night.",
    name: "Priya & Daniel",
    event: "Wedding · Toronto",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-y border-brand-cream/10 bg-gradient-to-b from-brand-burgundy/10 to-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
            Rave Reviews
          </p>
          <h2 className="mt-3 font-display text-4xl text-brand-cream sm:text-5xl">
            The dance floor is the review.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote
              key={r.name}
              className="flex h-full flex-col rounded-2xl border border-brand-cream/10 bg-brand-cream/[0.03] p-7"
            >
              <div className="text-brand-gold" aria-hidden>
                ★★★★★
              </div>
              <p className="mt-4 flex-1 text-brand-cream/85">
                &ldquo;{r.quote}&rdquo;
              </p>
              <footer className="mt-6 text-sm">
                <div className="font-semibold text-brand-cream">{r.name}</div>
                <div className="text-brand-cream/60">{r.event}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

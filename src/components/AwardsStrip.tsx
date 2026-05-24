const awards = [
  { label: "WeddingWire", sub: "Top 5% Nationally" },
  { label: "The Knot", sub: "Couples' Choice" },
  { label: "9 Pieces", sub: "Full Production" },
  { label: "Booked", sub: "Across 3 Countries" },
];

export function AwardsStrip() {
  return (
    <section className="border-y border-brand-cream/10 bg-black/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-brand-cream/10 md:grid-cols-4">
        {awards.map((a) => (
          <div
            key={a.label}
            className="bg-brand-ink px-6 py-8 text-center"
          >
            <div className="font-display text-2xl text-brand-gold">
              {a.label}
            </div>
            <div className="mt-1 text-xs uppercase tracking-widest text-brand-cream/60">
              {a.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

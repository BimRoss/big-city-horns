const tiles = [
  { label: "Choreographed Horn Line", tone: "from-brand-burgundy/40" },
  { label: "Packed Dance Floor", tone: "from-brand-gold/30" },
  { label: "Ceremony Strings", tone: "from-brand-cream/10" },
  { label: "Vocalist Spotlight", tone: "from-brand-burgundy/50" },
  { label: "Corporate Gala Stage", tone: "from-brand-gold/20" },
  { label: "Encore", tone: "from-brand-burgundy/30" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
              Media
            </p>
            <h2 className="mt-3 font-display text-4xl text-brand-cream sm:text-5xl">
              See the show before you book it.
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden text-sm text-brand-gold hover:underline sm:inline"
          >
            Want a full set list and clips? →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <figure
              key={t.label}
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border border-brand-cream/10 bg-gradient-to-br ${t.tone} via-brand-ink to-black ${
                i === 0 ? "lg:row-span-2 lg:aspect-[4/9]" : ""
              }`}
            >
              <div className="absolute inset-0 flex items-end p-5">
                <figcaption className="text-sm font-medium uppercase tracking-wider text-brand-cream/90">
                  {t.label}
                </figcaption>
              </div>
              <div className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-cream/80 backdrop-blur">
                Live
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

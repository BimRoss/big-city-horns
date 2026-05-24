const buckets = [
  {
    label: "Motown & Soul",
    songs: [
      "September — Earth, Wind & Fire",
      "Signed, Sealed, Delivered",
      "Ain't No Mountain High Enough",
      "Superstition",
    ],
  },
  {
    label: "Pop & Dance",
    songs: [
      "Uptown Funk",
      "Levitating",
      "Treasure",
      "Can't Stop the Feeling",
    ],
  },
  {
    label: "Classic Rock",
    songs: [
      "Don't Stop Believin'",
      "Livin' on a Prayer",
      "Sweet Caroline",
      "Mr. Brightside",
    ],
  },
  {
    label: "First Dance Ready",
    songs: [
      "At Last — Etta James",
      "Perfect — Ed Sheeran",
      "Make You Feel My Love",
      "Custom — bring us yours",
    ],
  },
];

export function SongList() {
  return (
    <section id="songs" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
            A Taste of the Setlist
          </p>
          <h2 className="mt-3 font-display text-4xl text-brand-cream sm:text-5xl">
            300+ songs. Built around your crowd.
          </h2>
          <p className="mt-5 text-lg text-brand-cream/70">
            We tailor the set to your guests — not the other way around. Below
            is a small slice. Ask for the full songbook when you reach out.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {buckets.map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-brand-cream/10 bg-brand-cream/[0.02] p-6"
            >
              <h3 className="font-display text-xl text-brand-gold">
                {b.label}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-brand-cream/80">
                {b.songs.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span className="text-brand-gold/60">♬</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

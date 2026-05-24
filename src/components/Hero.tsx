import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden grain">
      {/* Background gradient */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(212,168,87,0.18) 0%, transparent 60%), linear-gradient(180deg, #0B0B12 0%, #16121A 60%, #0B0B12 100%)",
        }}
      />
      {/* Faux video frame */}
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-40 text-center sm:pt-48 lg:pb-32">
        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-brand-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
          Top 5% Nationally · Couples' Choice
        </div>
        <h1 className="mx-auto max-w-4xl font-display text-5xl leading-[1.05] text-brand-cream sm:text-7xl">
          {site.tagline.replace(".", "")}
          <span className="text-brand-gold">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-cream/75 sm:text-xl">
          {site.subtagline} Choreographed horns, world-class vocals, and a
          dance floor that doesn't empty until the lights come on.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-brand-gold px-7 py-3.5 text-base font-semibold text-brand-ink shadow-xl shadow-brand-gold/20 transition hover:bg-brand-gold/90 sm:w-auto"
          >
            Check Our Availability
          </a>
          <a
            href="#gallery"
            className="w-full rounded-full border border-brand-cream/20 px-7 py-3.5 text-base font-semibold text-brand-cream transition hover:border-brand-gold hover:text-brand-gold sm:w-auto"
          >
            ▶  Watch the Band
          </a>
        </div>
        <p className="mt-6 text-sm text-brand-cream/50">
          Or call{" "}
          <a href={site.phoneHref} className="text-brand-gold hover:underline">
            {site.phone}
          </a>{" "}
          · Serving {site.serviceArea.slice(0, 4).join(" · ")} · Available
          worldwide
        </p>

        {/* Video placeholder card */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-brand-gold/20 bg-gradient-to-br from-brand-burgundy/40 via-brand-ink to-black shadow-2xl shadow-black/60">
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                aria-label="Play sizzle reel"
                className="group flex h-20 w-20 items-center justify-center rounded-full bg-brand-gold text-brand-ink shadow-2xl shadow-brand-gold/40 transition hover:scale-105"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-8 w-8"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-left">
              <p className="text-xs uppercase tracking-widest text-brand-gold">
                90-Second Sizzle
              </p>
              <p className="mt-1 font-display text-2xl text-brand-cream">
                See What a Big City Horns Night Looks Like
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

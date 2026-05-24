import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-block h-8 w-8 rounded-full border border-brand-gold/60 bg-brand-gold/10"
          />
          <span className="font-display text-xl text-brand-cream sm:text-2xl">
            Big City <span className="text-brand-gold">Horns</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-brand-cream/80 md:flex">
          <a href="#what-you-get" className="hover:text-brand-gold">
            What You Get
          </a>
          <a href="#gallery" className="hover:text-brand-gold">
            Media
          </a>
          <a href="#testimonials" className="hover:text-brand-gold">
            Reviews
          </a>
          <a href="#songs" className="hover:text-brand-gold">
            Songs
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-brand-gold px-5 py-2.5 text-sm font-semibold text-brand-ink shadow-lg shadow-brand-gold/20 transition hover:bg-brand-gold/90"
        >
          Check Your Date
        </a>
      </div>
    </header>
  );
}

import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-cream/10 bg-black/40 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-3">
        <div>
          <div className="font-display text-2xl text-brand-cream">
            Big City <span className="text-brand-gold">Horns</span>
          </div>
          <p className="mt-2 text-sm text-brand-cream/60">{site.subtagline}</p>
        </div>
        <div className="text-sm text-brand-cream/70">
          <div className="font-semibold uppercase tracking-widest text-brand-cream/90">
            Contact
          </div>
          <div className="mt-3 space-y-1">
            <div>
              <a className="hover:text-brand-gold" href={site.phoneHref}>
                {site.phone}
              </a>
            </div>
            <div>
              <a className="hover:text-brand-gold" href={site.emailHref}>
                {site.email}
              </a>
            </div>
            <div>
              {site.city}, {site.region}
            </div>
          </div>
        </div>
        <div className="text-sm text-brand-cream/70">
          <div className="font-semibold uppercase tracking-widest text-brand-cream/90">
            Service Area
          </div>
          <div className="mt-3 text-brand-cream/60">
            {site.serviceArea.join(" · ")}
          </div>
          <div className="mt-4 flex gap-4">
            <a className="hover:text-brand-gold" href={site.social.instagram}>
              Instagram
            </a>
            <a className="hover:text-brand-gold" href={site.social.facebook}>
              Facebook
            </a>
            <a className="hover:text-brand-gold" href={site.social.youtube}>
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-brand-cream/10 pt-6 text-center text-xs text-brand-cream/40">
        © {new Date().getFullYear()} Big City Horns · All rights reserved
      </div>
    </footer>
  );
}

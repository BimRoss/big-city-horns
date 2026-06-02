import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-29N1GMQ3NE";

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: {
    default: `${site.name} — Premier 9-Piece Wedding & Event Band | Buffalo, NY`,
    template: `%s | ${site.name}`,
  },
  description:
    "Big City Horns is a top-5% nationally ranked 9-piece wedding & event band based in Western New York. Choreographed horn section, full ceremony-to-reception production, available nationwide.",
  keywords: [
    "Buffalo wedding band",
    "Western New York wedding band",
    "9-piece wedding band",
    "horn section wedding band",
    "Rochester wedding band",
    "corporate event band Buffalo",
  ],
  openGraph: {
    title: `${site.name} — Premier Wedding & Event Band`,
    description:
      "9-piece wedding band serving Buffalo, WNY, and beyond. Top 5% nationally. We Bring the Party.",
    url: site.baseUrl,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: `${site.name} — live wedding & event band`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description:
      "Top-5% nationally ranked 9-piece wedding band. Buffalo, NY → anywhere.",
    images: ["/og.svg"],
  },
  alternates: { canonical: site.baseUrl },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: site.name,
  url: site.baseUrl,
  telephone: site.phone,
  email: site.email,
  genre: ["Wedding Band", "R&B", "Funk", "Pop", "Soul", "Dance"],
  numberOfMembers: 9,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "US",
  },
  areaServed: site.serviceArea.map((a) => ({ "@type": "Place", name: a })),
  sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
  award: site.awards,
  slogan: site.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {GA_MEASUREMENT_ID ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');

// Synthetic health event: one non-interaction ping per browser session.
try {
  var gaHealthKey = 'ga_health_ping_sent';
  if (!sessionStorage.getItem(gaHealthKey)) {
    var gaDebug = window.location.search.indexOf('ga_debug=1') !== -1;
    gtag('event', 'ga_health_ping', {
      event_category: 'observability',
      event_label: 'frontend_boot',
      non_interaction: true,
      debug_mode: gaDebug
    });
    sessionStorage.setItem(gaHealthKey, '1');
  }
} catch (err) {
  // Ignore storage restrictions in private/locked-down browser contexts.
}
`,
              }}
            />
          </>
        ) : null}
      </head>
      <body>{children}</body>
    </html>
  );
}

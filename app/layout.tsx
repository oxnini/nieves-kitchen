import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import SiteGround from '@/components/SiteGround';

// Served from app/fonts, cut to the letters and weights the site uses
// (scripts/subset-fonts.py): a third of the weight of Google's files. Nothing is
// fetched from Google at build time: that failed often enough to block updates.
// Only the two faces every page opens with are preloaded.

// Body / UI face, with the weight axis so in-between weights render true (the
// navbar links are 450).
const hanken = localFont({
  src: './fonts/hanken-grotesk.woff2',
  weight: '400 800',
  variable: '--font-hanken',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

// The display face, Newsreader, is declared in globals.css: roman and italic
// have to share one family, and here that would preload both.
const DISPLAY_FACE = '/fonts/v1/newsreader.woff2';

const cutiveMono = localFont({
  src: './fonts/cutive-mono.woff2',
  weight: '400',
  variable: '--font-cutive',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

// The cancellation face (Courier Prime) is not here: it loads only on the
// routes that draw postmarks (lib/fonts.ts, audit F21).

// Share image, favicon and apple icon come from the file conventions beside
// this layout (opengraph-image.jpg, icon.png, favicon.ico, apple-icon.png);
// recipes override the share image with their own dish photo.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Halal recipes from around the world · ${SITE_NAME}`,
  description: SITE_DESCRIPTION,
  // Lets Google show dish photos at full size.
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
  // Proves to Pinterest that this site is ours. Keep it, or the claim lapses.
  other: { 'p:domain_verify': '04e836c6733dd4c39393f13679dffa97' },
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${hanken.variable} ${cutiveMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" href={DISPLAY_FACE} as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('nieves-theme')==='sepia')document.documentElement.dataset.theme='sepia'}catch(e){}`,
          }}
        />
      </head>
      {/* relative + isolate: the frosted ground (SiteGround, z -1) paints
          above the body's own page colour and below everything else, and by
          day stretches down the whole page. flex-col + a growing <main> keep
          the footer on the floor of short pages (empty /saved). */}
      <body className="relative isolate flex flex-col min-h-[100dvh] bg-parchment overflow-x-hidden overscroll-none">
        <SiteGround />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-terracotta focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-medium focus:shadow-lg"
          >
            Skip to content
          </a>
          <Navbar builtAt={Date.now()} />
          {/* Top padding clears the fixed Courtyard nav band on routes whose
              content starts at the top of <main>. --nav-h (globals.css) is
              the band's 64px on mobile plus room (4.5rem, which also matches
              the WorldMapMobile chrome offset) and 80px (5rem) from sm up.
              The home hero pulls itself back up by the same amount so it runs
              under the navbar. The atlas page (/atlas) uses position:fixed
              for its WorldMap, so the padding is invisible there. */}
          <main id="main" className="flex-1 pt-[var(--nav-h)]">
            {children}
          </main>
          <Footer />
          {modal}
        </Providers>
        {/* Anonymous visit counts: no cookies, nothing kept on the device. Only
            on Vercel, which serves the script. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}

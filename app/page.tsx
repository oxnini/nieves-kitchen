import PaintedHero from '@/components/home/PaintedHero';
import SentenceFinder from '@/components/home/SentenceFinder';
import TonightsDish from '@/components/home/TonightsDish';
import RamadanLink from '@/components/home/RamadanLink';
import CookSomethingNew from '@/components/home/CookSomethingNew';
import FirstTimeShelf from '@/components/home/FirstTimeShelf';
import WaysIn from '@/components/home/WaysIn';
import { RuleDiamond } from '@/components/courtyard';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import CatalogueBoundary from '@/components/CatalogueBoundary';
import { landedPantryEntries } from '@/lib/pantry/landed';

/** Tells Google the site's name, so results say it instead of the address. */
const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'Nieves Kitchen',
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

/**
 * Home (spec 2026-09-25 §6, order from spec 2026-12-23): painted hero, the
 * sentence finder, tonight's dish, the newest recipes, first-time dishes, a
 * section break, and the three collections. Nothing sits between the hero and
 * the finder on purpose.
 *
 * Static, rebuilt at most every CATALOGUE_REVALIDATE seconds: every section is
 * in the HTML (audit F5). `builtAt` lets the browser notice when that HTML is
 * from before midnight (useToday).
 */
export const metadata = { alternates: { canonical: '/' } };
export const revalidate = 300; // = CATALOGUE_REVALIDATE (segment config must be a literal)

export default function HomePage() {
  const builtAt = Date.now();
  return (
    <div className="pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }} />
      <PaintedHero />
      <CatalogueBoundary>
        <SentenceFinder builtAt={builtAt} />
        <TonightsDish builtAt={builtAt} />
        <RamadanLink builtAt={builtAt} />
        <CookSomethingNew />
        <FirstTimeShelf />
        <div className="mx-auto max-w-[1160px] px-4 sm:px-10"><RuleDiamond /></div>
        <WaysIn pantrySunnah={landedPantryEntries().filter((e) => e.prophetic).length} />
      </CatalogueBoundary>
    </div>
  );
}

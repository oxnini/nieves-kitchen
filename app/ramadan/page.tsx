import Link from 'next/link';
import CatalogueBoundary from '@/components/CatalogueBoundary';
import { pageMeta } from '@/lib/seo';
import { RAMADAN } from '@/lib/ramadan';
import { firstFastLine } from '@/lib/ramadan-season';
import RamadanLists from './RamadanLists';

export const metadata = pageMeta('/ramadan', 'Ramadan recipes for iftar and suhoor',
  'Halal dishes for iftar and suhoor, meals to make ahead and freeze, and food for a full table. Each with a step-by-step method.');
export const revalidate = 300; // = CATALOGUE_REVALIDATE (segment config must be a literal)

const link = 'text-teal underline decoration-teal/30 underline-offset-2 hover:decoration-teal/60 transition-colors';

export default function RamadanPage() {
  const firstFast = firstFastLine(new Date());
  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-10 pt-6 pb-14 sm:pt-10 sm:pb-20">
      <header className="max-w-3xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-brown-dark tracking-tight leading-[1.1] text-balance">
          Cooking through Ramadan
        </h1>
        <p className="mt-4 max-w-[60ch] font-body text-base sm:text-lg leading-relaxed text-brown-dark">
          What to cook for iftar and suhoor, what to make ahead, and what to put out when everyone comes round.
          {firstFast && ` ${firstFast}`}
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-body text-[15px] font-semibold">
          {RAMADAN.map((s) => <a key={s.id} href={`#${s.id}`} className={`py-1.5 ${link}`}>{s.title}</a>)}
          <a href="#prophets-table" className={`py-1.5 ${link}`}>From the Prophet’s ﷺ table</a>
        </nav>
      </header>
      <CatalogueBoundary>
        <RamadanLists />
      </CatalogueBoundary>
      {/* Last on purpose, like the Sunnah collection everywhere else. */}
      <section id="prophets-table" aria-labelledby="prophets-table-heading" className="scroll-mt-[calc(var(--nav-h)+1rem)] pt-12 sm:pt-16 md:grid md:grid-cols-12 md:gap-10">
        <h2 id="prophets-table-heading" className="md:col-span-4 font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.4] text-brown-dark">
          From the Prophet’s&nbsp;ﷺ table
        </h2>
        <div className="mt-6 border-t border-brown-dark pt-5 font-body text-base sm:text-lg leading-relaxed text-brown-dark md:col-span-8 md:mt-2">
          <p className="max-w-[60ch]">
            Dates, barley, honey, pumpkin and more: the <Link href="/pantry?show=sunnah" className={link}>Sunnah foods in the pantry</Link> each
            come with their source. The dishes made from them are gathered on <Link href="/recipes?collection=sunnah" className={link}>a shelf of their own</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';
import CatalogueBoundary from '@/components/CatalogueBoundary';
import { pageMeta } from '@/lib/seo';
import { firstFastLine, RAMADAN } from '@/lib/ramadan';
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
        <p className="mt-3 max-w-[60ch] font-body text-base sm:text-lg leading-relaxed text-brown-dark">
          Stocking up on dates? They have <Link href="/pantry?entry=dates" className={link}>their own place in the pantry</Link>, with the hadith about them and their sources.
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-body text-[15px] font-semibold">
          {RAMADAN.map((s) => <a key={s.id} href={`#${s.id}`} className={`py-1.5 ${link}`}>{s.title}</a>)}
        </nav>
      </header>
      <CatalogueBoundary>
        <RamadanLists />
      </CatalogueBoundary>
    </div>
  );
}

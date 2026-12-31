'use client';

import Link from 'next/link';
import { isRamadanSeason } from '@/lib/ramadan-season';
import { useToday } from './useToday';

/** A ruled line on home that leads to /ramadan, only in the weeks around it. */
export default function RamadanLink({ builtAt }: { builtAt: number }) {
  if (!isRamadanSeason(useToday(builtAt))) return null;
  return (
    <section className="mx-auto max-w-[1160px] px-4 sm:px-10 py-6 sm:py-8" aria-labelledby="ramadan-link-heading">
      <Link
        href="/ramadan"
        className="group flex flex-col gap-2 border-y border-brown-dark py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <div>
          <h2 id="ramadan-link-heading" className="font-heading font-normal text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight text-brown-dark transition-colors group-hover:text-teal">
            Getting ready for Ramadan
          </h2>
          <p className="mt-1 font-body text-[16px] leading-relaxed text-brown-medium">
            Iftar, suhoor, and what to put in the freezer now.
          </p>
        </div>
        <span className="shrink-0 font-body text-[15px] font-semibold text-teal">See the dishes <span aria-hidden="true">→</span></span>
      </Link>
    </section>
  );
}

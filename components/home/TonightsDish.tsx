'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/courtyard';
import OpeningSheet from '@/components/recipe/OpeningSheet';
import { useRecipes } from '@/hooks/useRecipes';
import { dealAnother, londonWeekday, tonight } from '@/lib/tonight';
import MetaLine from './MetaLine';
import { useToday } from './useToday';

const SIZES = '(max-width: 767px) 100vw, (max-width: 1160px) 50vw, 530px';

/** Fades in once loaded. The day's own photo is in the first HTML and shows at
    once; only dealt ones fade. */
function Plate({ src, fade }: { src: string; fade: boolean }) {
  const [loaded, setLoaded] = useState(!fade);
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={SIZES}
      loading={fade ? 'eager' : 'lazy'}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

/**
 * One dish a day, the same for everyone, with "Show me another" to deal a
 * different one (audit N5; the choosing is in lib/tonight.ts). Laid out as a
 * spread, photo beside text, between the two rows of cards. The buttons are
 * pinned to the foot of the column so they stay put under the thumb while the
 * dishes change.
 */
export default function TonightsDish({ builtAt }: { builtAt: number }) {
  const { data: recipes = [], isLoading } = useRecipes();
  const today = useToday(builtAt);
  /** Slugs dealt by "Show me another", oldest first. */
  const [dealt, setDealt] = useState<string[]>([]);
  /** The next photo is fetched once there is a sign it will be wanted. */
  const [warm, setWarm] = useState(false);

  if (isLoading) {
    return (
      <section className="mx-auto max-w-[1160px] px-4 sm:px-10 py-8 sm:py-14" aria-busy="true">
        <div className="grid animate-pulse gap-6 md:grid-cols-12 md:gap-10">
          <div className="aspect-[3/2] bg-parchment-dark md:col-span-6" />
          <div className="h-[260px] border-t border-brown-dark pt-4 md:col-span-6 md:h-auto">
            <div className="h-8 w-3/4 rounded bg-parchment-dark" />
          </div>
        </div>
      </section>
    );
  }

  const daily = tonight(recipes, today);
  if (!daily) return null;

  const dish = recipes.find((r) => r.id === dealt.at(-1)) ?? daily;
  const isDaily = dish.id === daily.id;
  const seen = [daily.id, ...dealt];
  // All seen: start round again, without repeating the one on show.
  const next = dealAnother(recipes, seen) ?? dealAnother(recipes, [dish.id]);
  const startsAgain = dealAnother(recipes, seen) === null;

  const deal = () => {
    if (!next) return;
    setWarm(true);
    setDealt(startsAgain ? [next.id] : [...dealt, next.id]);
  };

  const href = `/recipes/${encodeURIComponent(dish.id)}`;
  const blurb = dish.description ?? dish.quote;

  return (
    <section className="mx-auto max-w-[1160px] px-4 sm:px-10 py-8 sm:py-14" aria-labelledby="tonight-heading">
      <div className="grid gap-5 md:grid-cols-12 md:gap-10">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[3/2] overflow-hidden bg-parchment-dark md:col-span-6"
        >
          <Plate key={dish.id} src={dish.image} fade={dealt.length > 0} />
          {warm && next && next.id !== dish.id && (
            <Image src={next.image} alt="" fill sizes={SIZES} loading="eager" className="invisible" />
          )}
          <OpeningSheet recipe={dish} />
        </Link>

        <div className="flex flex-col border-t border-brown-dark pt-3.5 md:col-span-6">
          <h2 id="tonight-heading" className="leading-none">
            {/* A span: globals.css sets h2 in the display face. */}
            <span className="font-body text-[14px] font-semibold leading-snug text-terracotta">
              {isDaily ? `${londonWeekday(today)}’s dish` : 'Another idea'}
            </span>
          </h2>
          {/* Room for a two-line title and blurb, so a short name does not pull
              the buttons up. On phones the longest names are set smaller to fit
              those two lines. */}
          <div className="min-h-[168px] md:min-h-[197px] lg:min-h-0">
            <h3 className={`mt-2 line-clamp-3 font-heading font-normal ${dish.name.length > 48 ? 'text-[1.35rem]' : 'text-[1.65rem]'} leading-[1.12] tracking-[-0.01em] text-brown-dark text-balance md:text-[clamp(1.65rem,3.2vw,2.6rem)]`}>
              <Link href={href} className="transition-colors hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal">
                {dish.name}
                <OpeningSheet recipe={dish} />
              </Link>
            </h3>
            <MetaLine recipe={dish} className="mt-3 text-[14px]" />
            {blurb && (
              <p className="mt-3 line-clamp-2 max-w-[46ch] font-body text-[15.5px] leading-relaxed text-brown-medium">
                {blurb}
              </p>
            )}
          </div>
          <div className="mt-5 flex flex-wrap gap-3 md:mt-auto md:pt-5">
            <Button variant="primary" className="max-md:min-h-11" href={href} aria-label={`Cook this: ${dish.name}`}>Cook this<OpeningSheet recipe={dish} /></Button>
            {next && next.id !== dish.id && (
              <span onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
                <Button variant="secondary" className="max-md:min-h-11" onClick={deal}>Show me another</Button>
              </span>
            )}
          </div>
          <p aria-live="polite" className="sr-only">{dealt.length > 0 ? `Now showing ${dish.name}` : ''}</p>
        </div>
      </div>
    </section>
  );
}

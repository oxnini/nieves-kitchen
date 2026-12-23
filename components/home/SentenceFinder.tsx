'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import RecipeCard from '@/components/RecipeCard';
import { Button } from '@/components/courtyard';
import { useRecipes } from '@/hooks/useRecipes';
import { useFavorites } from '@/hooks/useFavorites';
import { useCookedRecipeSlugs } from '@/hooks/useCookedRecipeSlugs';
import { applyFilters } from '@/lib/filters';
import {
  ANYTHING, bothMoods, defaultChoice, finderFilters, finderHref, finderMoods, finderTimes, nearestTime, pickDishes, secondMoods,
} from '@/lib/finder';
import { compareNewest } from '@/lib/recipes/newest';
import { FIRST_TIME } from '@/lib/first-time';
import { tonight } from '@/lib/tonight';
import { useToday } from './useToday';

const SECTION = 'mx-auto max-w-[1160px] px-4 sm:px-10 pt-8 pb-8 sm:pt-14 sm:pb-12';
const SENTENCE =
  'max-w-[24ch] font-heading font-normal text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.55] tracking-[-0.015em] text-brown-dark sm:max-w-none text-pretty';
const GRID =
  "mt-2 grid sm:mt-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-4";

const NO_SECOND = 'none';

/** One word of the sentence. The word you see is text, so it sits on the
    line, keeps its descenders and is exactly as wide as itself; the native
    select lies over it, invisible, so phones open their own picker. */
function Blank({ label, value, options, onChange, shown }: {
  label: string;
  /** Stands in for the chosen option's own label. */
  shown?: string;
  value: string;
  options: readonly { id: string; label: string }[];
  onChange: (id: string) => void;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap rounded-sm italic text-terracotta transition-colors hover:text-paprika has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-teal">
      <span aria-hidden="true" className="underline decoration-[1.5px] underline-offset-[0.16em] [text-decoration-skip-ink:auto]">
        {shown ?? options.find((o) => o.id === value)?.label}
      </span>
      {/* Hangs from the underline, so it says "menu" without opening a gap
          before the full stop. */}
      <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute left-1/2 top-[1.31em] w-[11px] -translate-x-1/2 sm:w-[13px]">
        <path d="M1.5 1.5 6 6l4.5-4.5" />
      </svg>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        className="absolute inset-0 h-full w-full cursor-pointer appearance-none text-[16px] not-italic opacity-0"
      >
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </span>
  );
}

/** Glides from the old height to the new when the answer changes, so the page
    below does not snap. */
function useGlide(key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const height = useRef<number | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const next = el.getBoundingClientRect().height;
    const prev = height.current;
    height.current = next;
    if (prev === null || Math.abs(prev - next) < 2 || !el.animate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.style.overflow = 'clip';
    const anim = el.animate([{ height: `${prev}px` }, { height: `${next}px` }], { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    const done = () => { el.style.overflow = ''; };
    anim.onfinish = done;
    anim.oncancel = done;
    return () => anim.cancel();
  }, [key]);
  return ref;
}

/**
 * "I have 30 minutes and I want something vegetarian and cheap to make." The first thing under the
 * hero (audit N5): a few words to change, and the dishes that fit, with no
 * filter drawer. The counts and the link come from the same filters /recipes
 * uses (lib/finder.ts).
 */
export default function SentenceFinder({ builtAt }: { builtAt: number }) {
  const { data: recipes = [], isLoading } = useRecipes();
  const [favorites] = useFavorites();
  const cookedRecipeSlugs = useCookedRecipeSlugs();
  const today = useToday(builtAt);
  const [timeId, setTimeId] = useState<string | null>(null);
  const [moodId, setMoodId] = useState<string | null>(null);
  const [secondId, setSecondId] = useState<string>(NO_SECOND);

  const times = useMemo(() => finderTimes(recipes), [recipes]);
  const moods = useMemo(() => finderMoods(recipes), [recipes]);
  const opening = useMemo(() => defaultChoice(recipes), [recipes]);
  const time = times.find((t) => t.id === timeId) ?? opening?.time;
  const first = moods.find((m) => m.id === moodId) ?? opening?.mood;
  const seconds = useMemo(() => (first ? secondMoods(recipes, first) : []), [recipes, first]);
  // Falls away by itself when the first word changes to one it cannot join.
  const second = seconds.find((m) => m.id === secondId);
  const mood = first && second ? bothMoods(first, second) : first;

  const tonightId = tonight(recipes, today)?.id;
  // Shown further down the page, so other dishes go first here.
  const elsewhere = useMemo(
    () => [...[...recipes].sort(compareNewest).slice(0, 3).map((r) => r.id), ...FIRST_TIME.map((f) => f.slug)],
    [recipes],
  );
  const answer = useGlide(`${time?.id}/${mood?.id}`);

  if (isLoading) {
    return (
      <section className={SECTION} aria-busy="true">
        <p className={SENTENCE}>What do you want to cook?</p>
        <div className="mt-5 h-6 w-32 animate-pulse rounded bg-parchment-dark" />
        <div className={GRID}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex animate-pulse gap-3.5 py-3.5 sm:block sm:py-0">
              <div className="aspect-square w-[120px] shrink-0 bg-parchment-dark sm:aspect-[3/2] sm:w-auto" />
              <div className="mt-2 h-5 w-1/2 rounded bg-parchment-dark sm:mt-6 sm:w-3/4" />
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (!time || !first || !mood) return null;

  const filters = finderFilters(time, mood);
  const fits = applyFilters(recipes, filters);
  const shown = pickDishes(fits, { tonight: tonightId, elsewhere });
  const near = fits.length === 0 ? nearestTime(recipes, time, mood) : null;
  const dishes = (n: number) => (n === 1 ? '1 dish fits' : `${n} dishes fit`);

  return (
    <section className={SECTION} aria-labelledby="finder-heading">
      <h2 id="finder-heading" className="sr-only">Find something to cook</h2>
      <p className={SENTENCE}>
        I have <Blank label="How long you have" value={time.id} options={times} onChange={setTimeId} /> and I want
        {first.id === ANYTHING ? ' ' : ' something '}
        <span className="whitespace-nowrap">
          <Blank label="What you want" value={first.id} options={moods} onChange={setMoodId} />
          {seconds.length === 0 && '.'}
        </span>
        {seconds.length > 0 && (
          <>
            {second && ' and'}{' '}
            <span className="whitespace-nowrap">
              <Blank
                label="And what else"
                value={second?.id ?? NO_SECOND}
                shown={second ? undefined : 'and…'}
                options={[{ id: NO_SECOND, label: 'nothing else' }, ...seconds]}
                onChange={setSecondId}
              />
              {second && '.'}
            </span>
          </>
        )}
      </p>

      <div ref={answer}>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-3 sm:mt-5">
          <p aria-live="polite" className="max-w-[72ch] font-body text-[16px] leading-relaxed text-brown-dark">
            {fits.length > 0
              ? `${dishes(fits.length)}.`
              : `Nothing ${mood.label} is ready in ${time.label} yet.${near ? ` If you have ${near.time.label}, ${dishes(near.count)}.` : ''}`}
          </p>
          {fits.length > shown.length && (
            <Link
              href={finderHref(filters)}
              className="-my-2.5 ml-auto shrink-0 py-2.5 font-body text-[15px] font-semibold text-teal underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            >
              See all {fits.length} <span aria-hidden="true">→</span>
            </Link>
          )}
          {near && (
            <Button variant="secondary" size="sm" className="max-md:min-h-11" onClick={() => setTimeId(near.time.id)}>
              Make it {near.time.label}
            </Button>
          )}
        </div>
        {shown.length > 0 && (
          <div className={GRID}>
            {shown.map((recipe) => (
              /* Four across leaves no room for calories: they fell onto a line
                 of their own and knocked the titles out of step. */
              <RecipeCard hideCalories
                key={recipe.id}
                recipe={recipe}
                listOnPhone
                isFavorited={favorites.has(recipe.id)}
                isCooked={cookedRecipeSlugs.has(recipe.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

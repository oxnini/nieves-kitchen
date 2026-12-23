import type { RecipeSummary } from './types';

/* One dish a day, the same for everybody, changing at midnight in London.

   Nothing is stored: the day's dish is worked out by replaying a queue from
   EPOCH. Each day the dish at the front is served and goes to the back, so
   every dish has its turn before any repeats. A recipe published later joins
   the back on the day it was created, so adding one leaves the running order
   of everything already waiting as it was. ("Day number modulo how many
   dishes" would jump to a different place each time the count changed.) A
   photo landing on an older recipe does nudge the order: the database does not
   record when that happened. */

const DAY_MS = 86_400_000;
const EPOCH = Date.UTC(2026, 11, 23) / DAY_MS;

const LONDON_DATE = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London', year: 'numeric', month: 'numeric', day: 'numeric',
});
const LONDON_WEEKDAY = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long' });

/** Whole days since 1970 on London's calendar. NaN for an invalid date. */
export function londonDay(date: Date): number {
  if (Number.isNaN(date.getTime())) return NaN;
  const part = Object.fromEntries(LONDON_DATE.formatToParts(date).map((p) => [p.type, Number(p.value)]));
  return Date.UTC(part.year, part.month - 1, part.day) / DAY_MS;
}

export function londonWeekday(date: Date): string {
  return LONDON_WEEKDAY.format(date);
}

/** FNV-1a: a fixed shuffle that depends on nothing but the slug. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

const shuffled = (recipes: RecipeSummary[], salt: string) =>
  recipes
    .map((r) => ({ r, h: hash(salt + r.id) }))
    .sort((a, b) => a.h - b.h || a.r.id.localeCompare(b.r.id))
    .map(({ r }) => r);

const servable = (recipes: RecipeSummary[]) => recipes.filter((r) => r.category === 'main' && r.image);

export function tonight(recipes: RecipeSummary[], date: Date): RecipeSummary | null {
  const today = londonDay(date);
  const dishes = shuffled(servable(recipes), 'tonight:');
  if (dishes.length === 0 || Number.isNaN(today)) return null;

  const joins = new Map<number, RecipeSummary[]>();
  const queue: RecipeSummary[] = [];
  for (const r of dishes) {
    const created = londonDay(new Date(r.createdAt));
    if (created > EPOCH && created <= today) joins.set(created, [...(joins.get(created) ?? []), r]);
    else if (!(created > today)) queue.push(r);
  }
  // Only dishes dated in the future (a wrong clock): better one than none.
  if (queue.length === 0 && joins.size === 0) return dishes[0];

  const days = today - EPOCH;
  if (days < 0) return queue[((days % queue.length) + queue.length) % queue.length];
  let served: RecipeSummary | null = null;
  for (let day = EPOCH; day <= today; day++) {
    queue.push(...(joins.get(day) ?? []));
    served = queue.shift() ?? null;
    if (served) queue.push(served);
  }
  return served;
}

/**
 * The next dish for "Show me another": never one in `seen`, and null once all
 * have been seen. It runs in its own order, starting from the first one seen,
 * so it does not simply read out the coming days.
 */
export function dealAnother(recipes: RecipeSummary[], seen: string[]): RecipeSummary | null {
  const dishes = shuffled(servable(recipes), 'deal:');
  const start = dishes.findIndex((r) => r.id === seen[0]) + 1;
  return [...dishes.slice(start), ...dishes.slice(0, start)].find((r) => !seen.includes(r.id)) ?? null;
}

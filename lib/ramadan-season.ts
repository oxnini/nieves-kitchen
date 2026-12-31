/* When to point at /ramadan. Apart from lib/ramadan.ts because the navbar loads
   this on every page and needs none of the dish lists. */

/** Expected dates, which the moon decides. Set the next year's here. */
const FIRST_FAST = Date.UTC(2027, 1, 8);
const SEASON_FROM = Date.UTC(2026, 11, 28);
const SEASON_UNTIL = Date.UTC(2027, 2, 10);

/** Whether home and the menu should point at the page: the weeks before, and the month. */
export const isRamadanSeason = (now: Date) => +now >= SEASON_FROM && +now < SEASON_UNTIL;

/** "The first fast is expected around 8 February 2027…", until that day. */
export function firstFastLine(now: Date): string | null {
  if (+now >= FIRST_FAST) return null;
  const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(FIRST_FAST);
  return `The first fast is expected around ${day}, depending on the moon.`;
}

/** A search the page answers, at any time of year: "iftar ideas", "quick suhoor". */
export const asksAboutRamadan = (query: string) => /\b(?:ramadh?an|ramzan|iftaa?r|suh(?:oo|u)r|sahur|sehri)\b/i.test(query);

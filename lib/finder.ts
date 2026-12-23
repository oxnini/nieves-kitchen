import { PROTEIN_CHIP_THRESHOLD } from './collections';
import { applyFilters, countWith, DEFAULT_FILTERS } from './filters';
import { writeFilters } from './filters-url';
import type { Filters, RecipeSummary } from './types';

/* "I have [30 minutes] and I want something [comforting]." Each word is a
   filter /recipes already understands, so the link under the sentence always
   opens exactly the dishes that were counted (spec 2026-12-23, rule 1). */

export interface FinderTime {
  id: string;
  /** User-facing. Reads after "I have" and "ready in". */
  label: string;
  /** Null: no limit. */
  maxTime: number | null;
}

export interface FinderMood {
  id: string;
  /** User-facing. Reads after "something" and "Nothing". */
  label: string;
  patch: Partial<Filters>;
}

/** Shortest first. */
export const FINDER_TIMES: readonly FinderTime[] = [
  { id: '15', label: '15 minutes', maxTime: 15 },
  { id: '30', label: '30 minutes', maxTime: 30 },
  { id: '60', label: 'an hour', maxTime: 60 },
  { id: 'any', label: 'all afternoon', maxTime: null },
];

/** The one mood that is not "something". */
export const ANYTHING = 'anything';

export const FINDER_MOODS: readonly FinderMood[] = [
  { id: ANYTHING, label: 'anything', patch: {} },
  { id: 'comforting', label: 'comforting', patch: { tags: ['comfort food'] } },
  { id: 'easy', label: 'easy', patch: { easy: true } },
  { id: 'spicy', label: 'spicy', patch: { tags: ['spicy'] } },
  { id: 'light', label: 'light', patch: { maxCalories: 500 } },
  { id: 'sweet', label: 'sweet', patch: { mealType: 'dessert' } },
  { id: 'vegetarian', label: 'vegetarian', patch: { diets: ['vegetarian'] } },
  { id: 'protein', label: 'high in protein', patch: { minProtein: PROTEIN_CHIP_THRESHOLD } },
  { id: 'cheap', label: 'cheap to make', patch: { tags: ['budget-friendly'] } },
  { id: 'one-pot', label: 'made in one pot', patch: { tags: ['one-pot'] } },
  { id: 'dairy-free', label: 'dairy-free', patch: { diets: ['dairy-free'] } },
  { id: 'gluten-free', label: 'gluten-free', patch: { diets: ['gluten-free'] } },
];

/** Two moods as one: "vegetarian and cheap to make". A dish has to be both. */
export function bothMoods(a: FinderMood, b: FinderMood): FinderMood {
  const patch: Partial<Filters> = { ...a.patch, ...b.patch };
  if (a.patch.tags && b.patch.tags) patch.tags = [...a.patch.tags, ...b.patch.tags];
  if (a.patch.diets && b.patch.diets) patch.diets = [...a.patch.diets, ...b.patch.diets];
  return { id: `${a.id}+${b.id}`, label: `${a.label} and ${b.label}`, patch };
}

/** What can follow "and": the moods some dish shares with the first. */
export function secondMoods(recipes: RecipeSummary[], first: FinderMood): FinderMood[] {
  if (first.id === ANYTHING) return [];
  return FINDER_MOODS.filter((m) =>
    m.id !== ANYTHING && m.id !== first.id && countWith(recipes, DEFAULT_FILTERS, bothMoods(first, m).patch) > 0);
}

export function finderFilters(time: FinderTime, mood: FinderMood): Filters {
  return { ...DEFAULT_FILTERS, ...mood.patch, maxTime: time.maxTime };
}

export function finderHref(filters: Filters): string {
  const qs = writeFilters(new URLSearchParams(), filters).toString();
  return qs ? `/recipes?${qs}` : '/recipes';
}

/** Only the times and moods that lead to at least one dish. */
export function finderTimes(recipes: RecipeSummary[]): FinderTime[] {
  return FINDER_TIMES.filter((t) => countWith(recipes, DEFAULT_FILTERS, { maxTime: t.maxTime }) > 0);
}

export function finderMoods(recipes: RecipeSummary[]): FinderMood[] {
  return FINDER_MOODS.filter((m) => countWith(recipes, DEFAULT_FILTERS, m.patch) > 0);
}

/** How the sentence opens: a weeknight, wanting anything, which has the most
    photographed dishes to show. Falls back to the shortest time that fits. */
export function defaultChoice(recipes: RecipeSummary[]): { time: FinderTime; mood: FinderMood } | null {
  const times = finderTimes(recipes);
  if (times.length === 0) return null;
  return { time: times.find((t) => t.id === '30') ?? times[0], mood: FINDER_MOODS[0] };
}

/** For a sentence with no dishes: the shortest longer time that has some. */
export function nearestTime(recipes: RecipeSummary[], from: FinderTime, mood: FinderMood): { time: FinderTime; count: number } | null {
  for (const time of FINDER_TIMES.slice(FINDER_TIMES.indexOf(from) + 1)) {
    const count = applyFilters(recipes, finderFilters(time, mood)).length;
    if (count > 0) return { time, count };
  }
  return null;
}

/** The few dishes to show: photographed first, those already elsewhere on the
    page after them, and tonight's dish only if there is still room. */
export function pickDishes(
  fits: RecipeSummary[],
  { tonight, elsewhere = [], limit = 4 }: { tonight?: string; elsewhere?: string[]; limit?: number },
): RecipeSummary[] {
  const rank = (r: RecipeSummary) => {
    if (r.id === tonight) return 3;
    if (!r.image) return 2;
    return elsewhere.includes(r.id) ? 1 : 0;
  };
  return [...fits].sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

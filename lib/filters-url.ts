import { ALL_TAGS, DEFAULT_FILTERS, DIETS } from './filters';
import { CULINARY_REGION_ORDER, type CulinaryRegion, type Diet, type Filters, type MealFilter } from './types';

/* Filters in the address bar, so they survive a reload, a trip to another page
   and being sent to a friend. Defaults are left out. Anything unrecognised is
   ignored: a mangled link shows more dishes, never none. */

const MEALS: readonly MealFilter[] = ['main', 'breakfast', 'dessert', 'drink', 'side'];
const KEYS = ['meal', 'protein', 'kcal', 'time', 'easy', 'diet', 'region', 'tags'] as const;

/** The parts of URLSearchParams both it and Next's read-only version have. */
type ReadableParams = { get(name: string): string | null };

function positive(value: string | null): number | null {
  if (!value || !/^\d{1,5}$/.test(value)) return null;
  return Number(value) || null;
}

function list<T extends string>(value: string | null, allowed: readonly T[]): T[] {
  if (!value) return [];
  const wanted = new Set(value.split(','));
  return allowed.filter((v) => wanted.has(v));
}

export function filtersFromParams(params: ReadableParams): Filters {
  const meal = params.get('meal') as MealFilter | null;
  return {
    mealType: meal && MEALS.includes(meal) ? meal : DEFAULT_FILTERS.mealType,
    minProtein: positive(params.get('protein')) ?? 0,
    maxCalories: positive(params.get('kcal')),
    maxTime: positive(params.get('time')),
    easy: params.get('easy') === '1',
    diets: list<Diet>(params.get('diet'), DIETS),
    regions: list<CulinaryRegion>(params.get('region'), CULINARY_REGION_ORDER),
    tags: list<string>(params.get('tags'), ALL_TAGS),
  };
}

/** A copy of `params` holding `filters`; every other param is untouched. */
export function writeFilters(params: URLSearchParams, filters: Filters): URLSearchParams {
  const next = new URLSearchParams(params.toString());
  KEYS.forEach((k) => next.delete(k));
  if (filters.mealType !== 'all') next.set('meal', filters.mealType);
  if (filters.minProtein > 0) next.set('protein', String(filters.minProtein));
  if (filters.maxCalories !== null) next.set('kcal', String(filters.maxCalories));
  if (filters.maxTime !== null) next.set('time', String(filters.maxTime));
  if (filters.easy) next.set('easy', '1');
  if (filters.diets.length) next.set('diet', filters.diets.join(','));
  if (filters.regions.length) next.set('region', filters.regions.join(','));
  if (filters.tags.length) next.set('tags', filters.tags.join(','));
  return next;
}

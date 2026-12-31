import { isMeal } from './meals';
import type { Diet, Filters, RecipeSummary } from './types';

export const TAG_GROUPS = [
  {
    label: 'Balance',
    tags: ['high-protein', 'treat', 'low-carb', 'keto-friendly'],
    visibleCount: 2,
  },
  {
    label: 'Style',
    tags: ['quick', 'one-pot', 'comfort food', 'spicy', 'fusion', 'baking'],
    visibleCount: 4,
  },
  {
    label: 'Occasion',
    tags: ['budget-friendly', 'meal-prep friendly', 'single-serving', 'weekend feast'],
    visibleCount: 2,
  },
] as const;

export const ALL_TAGS: readonly string[] = TAG_GROUPS.flatMap(g => g.tags);

/**
 * What a reader sees for each stored tag. The stored values stay as they are
 * (they live in Supabase rows and filter state); only the words change.
 * `single-serving` reads as an occasion, not a limit: the servings stepper
 * still scales the recipe up. `baking` is the baker's craft (breads, pastry,
 * cakes, biscuits), not anything that sees an oven: a lasagna is not a bake.
 * User-facing: no em dashes.
 */
const TAG_LABELS: Record<string, string> = {
  vegetarian: 'Vegetarian',
  'high-protein': 'High protein',
  treat: 'A treat',
  'low-carb': 'Low carb',
  'keto-friendly': 'Keto friendly',
  quick: 'Quick',
  'one-pot': 'One pot',
  'comfort food': 'Comfort food',
  spicy: 'Spicy',
  fusion: 'Fusion',
  baking: 'Baking',
  'budget-friendly': 'Budget friendly',
  'meal-prep friendly': 'Good for meal prep',
  'single-serving': 'Cooking for one',
  'weekend feast': 'Weekend feast',
};

/** A stored tag as a reader sees it. Unknown tags get sentence case. */
export function tagLabel(tag: string): string {
  const known = TAG_LABELS[tag];
  if (known) return known;
  const words = tag.replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const DIETS: readonly Diet[] = ['vegetarian', 'vegan', 'gluten-free', 'dairy-free'];

/** User-facing. */
export const DIET_LABELS: Record<Diet, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-free',
  'dairy-free': 'Dairy-free',
};

/** The recipe's own flags, not its tags. Vegan implies vegetarian and dairy-free. */
export function fitsDiet(r: Pick<RecipeSummary, 'isVegan' | 'isVegetarian' | 'isGlutenFree' | 'isDairyFree'>, diet: Diet): boolean {
  switch (diet) {
    case 'vegan': return r.isVegan;
    case 'vegetarian': return r.isVegetarian || r.isVegan;
    case 'dairy-free': return r.isDairyFree || r.isVegan;
    case 'gluten-free': return r.isGlutenFree;
  }
}

/** The calorie slider's ends. Its top stop means "Any" (`maxCalories: null`). */
export const CALORIE_MIN = 100;
export const CALORIE_MAX = 1200;

/** Hides nothing: a recipe must never vanish because of a filter nobody set. */
export const DEFAULT_FILTERS: Filters = {
  mealType: 'all',
  minProtein: 0,
  maxCalories: null,
  maxTime: null,
  regions: [],
  tags: [],
  diets: [],
  easy: false,
};

/** Everything narrows: tags and diets combine as "and". Regions are "or",
    since a dish has only one. */
export function applyFilters<T extends RecipeSummary>(allRecipes: T[], filters: Filters): T[] {
  return allRecipes.filter(r => {
    if (!isMeal(r, filters.mealType)) return false;
    if (r.nutrition.protein < filters.minProtein) return false;
    if (filters.maxCalories !== null && r.nutrition.calories > filters.maxCalories) return false;
    if (filters.maxTime !== null && r.time.total > filters.maxTime) return false;
    if (filters.easy && r.difficulty !== 'Easy') return false;
    if (filters.regions.length > 0 && (r.region === null || !filters.regions.includes(r.region))) return false;
    if (!filters.diets.every(d => fitsDiet(r, d))) return false;
    if (!filters.tags.every(tag => r.tags.includes(tag))) return false;
    return true;
  });
}

/** How many dishes would be left if `patch` were chosen on top of `filters`. */
export function countWith(recipes: RecipeSummary[], filters: Filters, patch: Partial<Filters>): number {
  return applyFilters(recipes, { ...filters, ...patch }).length;
}

export function countActiveFilters(filters: Filters): number {
  let count = 0;
  if (filters.mealType !== 'all') count++;
  if (filters.minProtein > 0) count++;
  if (filters.maxCalories !== null) count++;
  if (filters.maxTime !== null) count++;
  if (filters.easy) count++;
  count += filters.diets.length;
  count += filters.regions.length;
  count += filters.tags.length;
  return count;
}

import type { MealFilter, RecipeSummary } from './types';

/* Which meal a dish belongs to. Each recipe has one category, but some mains
   (shakshuka) and puddings (french toast) are breakfast as well, so those are
   named here. A dish whose category is `breakfast` needs no entry. */

const ALSO_BREAKFAST = ['halal-full-english', 'french-toast', 'shakshuka', 'turkish-eggs', 'congee'];

type Meal = Pick<RecipeSummary, 'id' | 'category'>;

export const isBreakfast = (r: Meal) => r.category === 'breakfast' || ALSO_BREAKFAST.includes(r.id);

export const isMeal = (r: Meal, meal: MealFilter) =>
  meal === 'all' || (meal === 'breakfast' ? isBreakfast(r) : r.category === meal);

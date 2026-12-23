import type { Recipe, RecipeSummary } from '@/lib/types';
import { formatMinutes } from './format';

/* The recipe header's lines. The facts are shared with the sheet that stands in
   for a recipe while it loads (components/recipe/OpeningSheet.tsx). */

/** "A Nieves's Kitchen take · Inspired by Turkey, Mexico", or ''. */
export function attributionOf(recipe: Pick<Recipe, 'attribution' | 'inspiredBy'>): string {
  return [
    recipe.attribution?.trim() || null,
    recipe.inspiredBy && recipe.inspiredBy.length > 0 ? `Inspired by ${recipe.inspiredBy.join(', ')}` : null,
  ].filter(Boolean).join(' · ');
}

export function factsOf(recipe: Pick<RecipeSummary, 'time' | 'difficulty'>): { label: string; value: string }[] {
  return [
    { label: 'Total', value: formatMinutes(recipe.time.total) },
    { label: 'Active', value: formatMinutes(recipe.time.active) },
    ...(recipe.time.resting && recipe.time.resting > 0 ? [{ label: 'Rest', value: formatMinutes(recipe.time.resting) }] : []),
    { label: 'Difficulty', value: recipe.difficulty },
  ];
}

import 'server-only';
import { QUESTIONS } from '@/data/questions';
import { landedPantryPlates } from '@/lib/pantry/landed';
import { dbToRecipe } from '@/lib/types';
import { getCatalogue } from './catalogue';
import { getRecipe } from './get';
import { getRatings } from './ratings';
import { relatedTo } from './related';

/** Everything `RecipeDetail` needs, for the full page and the overlay alike.
    Null when there is no such recipe. */
export async function recipePageData(slug: string) {
  const [row, catalogue, ratings] = await Promise.all([getRecipe(slug), getCatalogue(), getRatings(slug)]);
  if (!row) return null;
  const recipe = dbToRecipe(row);
  return {
    recipe,
    pantry: landedPantryPlates(recipe.featuredIngredients),
    ratings,
    questions: QUESTIONS[slug] ?? [],
    related: catalogue ? relatedTo(catalogue, slug) : undefined,
  };
}

/** Every recipe's slug, so the pages are built ahead of the first visit. A
    recipe seeded later is built on its first visit and kept. */
export async function recipeSlugs(): Promise<{ slug: string }[]> {
  return ((await getCatalogue()) ?? []).map((r) => ({ slug: r.id }));
}

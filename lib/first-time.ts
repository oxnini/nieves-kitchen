import type { RecipeSummary } from './types';

/**
 * "First time cooking?": the dishes to hand someone who has never cooked,
 * simplest first. Chosen by reading the methods, not by a rule: short active
 * time, no deep frying, no raw meat to judge, and room to get it slightly
 * wrong. `why` must stay true to the recipe. User-facing: no em dashes.
 */
export const FIRST_TIME: { slug: string; why: string }[] = [
  { slug: 'french-toast', why: 'The first batch is your practice run, and you still get to eat it.' },
  { slug: 'hot-honey-halloumi', why: 'One pack of cheese and one frying pan. When it turns golden, it is ready.' },
  { slug: 'spaghetti-aglio-e-olio', why: 'Pasta, garlic and good oil. Keep the heat low and dinner is 25 minutes away.' },
  { slug: 'shakshuka', why: 'One pan of eggs and tomatoes. The sauce will happily wait while you get the eggs ready.' },
  { slug: 'banana-bread', why: 'Two bowls and no mixer, and the oven does most of the work.' },
];

const SLUGS = new Set(FIRST_TIME.map((f) => f.slug));

export const isFirstTime = (r: Pick<RecipeSummary, 'id'>) => SLUGS.has(r.id);

/** In the order above. A dish no longer in the catalogue is left out. */
export function firstTimeRecipes(recipes: RecipeSummary[]): { recipe: RecipeSummary; why: string }[] {
  return FIRST_TIME.flatMap(({ slug, why }) => {
    const recipe = recipes.find((r) => r.id === slug);
    return recipe ? [{ recipe, why }] : [];
  });
}

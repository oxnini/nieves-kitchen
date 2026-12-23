// lib/recipe-companions.ts
//
// Sister recipes: two versions of one dish that point at each other from just
// under the introduction ("Short on time? Try the ..."). Keyed by slug, and the
// link names the other recipe by slug, so `seed:recipes` checks both ends
// exist in data/recipes/ and aborts on a dangling link (see scripts/seed-recipes.ts).
//
// Code, not a DB column: a handful of pairs doesn't earn a schema migration.
// Add the pair in both directions.

export interface RecipeCompanion {
  /** Slug of the recipe this line points to. */
  slug: string;
  /** Text before the link, e.g. "Short on time? Try the". */
  lead: string;
  /** The link text: the other recipe's title. */
  title: string;
  /** Text after the link, including the closing full stop. */
  tail: string;
}

export const RECIPE_COMPANIONS: Record<string, RecipeCompanion> = {
  'gochujang-fried-chicken': {
    slug: 'air-fryer-gochujang-chicken',
    lead: 'Short on time? Try the',
    title: 'Crispy Air-Fryer Gochujang Chicken',
    tail: '.',
  },
  'air-fryer-gochujang-chicken': {
    slug: 'gochujang-fried-chicken',
    lead: 'Got more time? Try the',
    title: 'Gochujang Double-Fried Chicken',
    tail: ' for a crunchier crust and a cooked garlic-ginger glaze.',
  },
};

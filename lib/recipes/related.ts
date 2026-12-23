import { cookNext, type CookNextPick } from '@/lib/cook-next';
import { recipeNav, type RecipeNav, type RecipeNeighbour } from '@/lib/recipe-nav';
import type { RecipeSummary } from '@/lib/types';

/** What a link to another dish shows, so a page need not carry its summary. */
export type DishCard = Pick<RecipeSummary, 'id' | 'name' | 'image' | 'country' | 'region' | 'time' | 'difficulty'>;

/** Where to go after a recipe: up to three dishes to cook next, and its
    neighbours in the atlas walk. */
export interface Related {
  cookNext: CookNextPick<DishCard>[];
  nav: RecipeNav<DishCard> | null;
}

const card = ({ id, name, image, country, region, time, difficulty }: RecipeSummary): DishCard =>
  ({ id, name, image, country, region, time, difficulty });

/** Worked out on the server, so the links are in the page's first HTML and
    search engines can walk from dish to dish. */
export function relatedTo(catalogue: RecipeSummary[], id: string): Related {
  const nav = recipeNav(catalogue, id);
  const step = (n: RecipeNeighbour): RecipeNeighbour<DishCard> => ({ ...n, recipe: card(n.recipe) });
  return {
    cookNext: cookNext(catalogue, id).map((p) => ({ ...p, recipe: card(p.recipe) })),
    nav: nav && { ...nav, prev: nav.prev && step(nav.prev), next: step(nav.next) },
  };
}

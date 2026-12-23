'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import RecipeCard from '@/components/RecipeCard';
import { useRecipes } from '@/hooks/useRecipes';
import { useFavorites } from '@/hooks/useFavorites';
import { useCookedRecipeSlugs } from '@/hooks/useCookedRecipeSlugs';
import { compareNewest } from '@/lib/recipes/newest';

/**
 * "Cook something new" — the three newest recipes, newest first, under a
 * plain heading and a "Browse all N recipes" link. Replaces the old
 * ThisWeek mosaic (spec 2026-09-25 §6.2). On phones the newest is a full card
 * and the other two are rows, so the page stays short.
 */
export default function CookSomethingNew() {
  const { data: recipes = [], isLoading } = useRecipes();
  const [favorites] = useFavorites();
  const cookedRecipeSlugs = useCookedRecipeSlugs();

  const latest = useMemo(
    () => [...recipes].sort(compareNewest),
    [recipes],
  );
  const countryCount = useMemo(
    () => new Set(recipes.map((r) => r.country).filter((c): c is string => Boolean(c))).size,
    [recipes],
  );

  if (isLoading) {
    return (
      <section className="mx-auto max-w-[1160px] px-4 sm:px-10 py-10 sm:py-16" aria-busy="true">
        <h2 className="font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-brown-dark">
          Cook something new
        </h2>
        <div className="mt-8 grid gap-x-7 gap-y-8 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[3/2] bg-parchment-dark" />
              <div className="mt-3.5 border-t border-brown-dark pt-2.5">
                <div className="h-3 w-1/3 rounded bg-parchment-dark" />
              </div>
              <div className="mt-2 h-5 w-3/4 rounded bg-parchment-dark" />
              <div className="mt-2 h-3.5 w-full rounded bg-parchment-dark" />
              <div className="mt-1.5 h-3.5 w-2/3 rounded bg-parchment-dark" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (latest.length === 0) return null;

  const featured = latest.slice(0, 3);
  const recipeNoun = recipes.length === 1 ? 'recipe' : 'recipes';
  const countryNoun = countryCount === 1 ? 'country' : 'countries';

  return (
    <section className="mx-auto max-w-[1160px] px-4 sm:px-10 py-10 sm:py-16" aria-labelledby="cook-something-new-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-6">
        <div>
          <h2
            id="cook-something-new-heading"
            className="font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-brown-dark"
          >
            Cook something new
          </h2>
          <p className="mt-2 max-w-[56ch] font-body text-[16px] leading-relaxed text-brown-medium">
            {countryCount > 0
              ? `${recipes.length} ${recipeNoun} from ${countryCount} ${countryNoun}.`
              : `${recipes.length} ${recipeNoun}.`}
          </p>
        </div>
        <Link
          href="/recipes"
          className="font-body text-[15px] font-semibold text-teal shrink-0 transition-colors hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
        >
          Browse all {recipes.length} {recipeNoun}
        </Link>
      </div>

      <div className="mt-8 grid gap-x-7 max-sm:[&>:first-child]:mb-2 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-3">
        {featured.map((recipe, i) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            listOnPhone={i > 0}
            isFavorited={favorites.has(recipe.id)}
            isCooked={cookedRecipeSlugs.has(recipe.id)}
          />
        ))}
      </div>
    </section>
  );
}

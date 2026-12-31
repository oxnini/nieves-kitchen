'use client';

import { useRecipes } from '@/hooks/useRecipes';
import { firstTimeRecipes } from '@/lib/first-time';
import DishRow from './DishRow';

/**
 * "First time cooking?" (audit N9): a handful of hand-picked dishes, each with
 * the reason it is a good first one. A ruled contents list rather than a third
 * row of cards.
 */
export default function FirstTimeShelf() {
  const { data: recipes = [] } = useRecipes();
  const dishes = firstTimeRecipes(recipes);
  if (dishes.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1160px] px-4 sm:px-10 pt-6 pb-12 sm:pt-8 sm:pb-20" aria-labelledby="first-time-heading">
      <div className="md:grid md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2
            id="first-time-heading"
            className="font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-brown-dark text-balance"
          >
            First time cooking?
          </h2>
          <p className="mt-2 max-w-[34ch] font-body text-[16px] leading-relaxed text-brown-medium">
            Start with any of these. They are kind to beginners, and good enough to make for years.
          </p>
        </div>
        <ul className="mt-6 border-t border-brown-dark md:col-span-8 md:mt-2">
          {dishes.map(({ recipe, why }) => <DishRow key={recipe.id} recipe={recipe} why={why} />)}
        </ul>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { Minus, Plus, X } from 'lucide-react';
import OpeningSheet from '@/components/recipe/OpeningSheet';
import { MAX_SERVINGS, MIN_SERVINGS, shoppingStore } from '@/hooks/useShoppingList';
import type { RecipeSummary } from '@/lib/types';

const ROUND =
  'flex h-11 w-11 sm:h-[30px] sm:w-[30px] items-center justify-center rounded-full text-brown-dark hover:bg-parchment-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent';

/** The dishes being shopped for, each with the recipe page's servings pill. */
export default function ListedRecipes({
  listed,
  onRemove,
}: {
  listed: { recipe: RecipeSummary; servings: number }[];
  onRemove: (slug: string) => void;
}) {
  return (
    <ul className="border-t border-brown-dark print:border-0">
      {listed.map(({ recipe, servings }) => (
        <li
          key={recipe.id}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line py-2.5 print:border-0 print:py-0"
        >
          <Link
            href={`/recipes/${recipe.id}`}
            className="min-w-0 basis-full rounded-sm font-heading text-[19px] leading-snug text-brown-dark hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal print:basis-auto"
          >
            {recipe.name}
            <OpeningSheet recipe={recipe} />
          </Link>
          <span className="hidden text-sm print:inline">for {servings}</span>
          <div
            role="group"
            aria-label={`Servings of ${recipe.name}`}
            className="inline-flex items-center gap-1 rounded-full p-0.5 text-sm ring-1 ring-inset ring-line print:hidden"
          >
            <button
              type="button"
              aria-label="Decrease servings"
              disabled={servings <= MIN_SERVINGS}
              onClick={() => shoppingStore.setServings(recipe.id, servings - 1)}
              className={ROUND}
            >
              <Minus size={14} aria-hidden="true" />
            </button>
            <span aria-live="polite" className="min-w-[5em] text-center text-brown-dark tabular-nums">
              Serves <span className="font-semibold">{servings}</span>
            </span>
            <button
              type="button"
              aria-label="Increase servings"
              disabled={servings >= MAX_SERVINGS}
              onClick={() => shoppingStore.setServings(recipe.id, servings + 1)}
              className={ROUND}
            >
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            aria-label={`Take ${recipe.name} off the list`}
            onClick={() => onRemove(recipe.id)}
            className="ml-auto flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full text-brown-medium hover:bg-parchment-dark hover:text-brown-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal print:hidden"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}

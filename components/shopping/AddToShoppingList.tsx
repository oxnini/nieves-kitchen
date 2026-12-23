'use client';

import Link from 'next/link';
import { Check, ListPlus } from 'lucide-react';
import { shoppingStore, useShoppingList } from '@/hooks/useShoppingList';
import type { RecipeSummary } from '@/lib/types';

const TEXT_BUTTON =
  'inline-flex min-h-11 sm:min-h-6 items-center gap-1.5 text-sm rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta';

/**
 * A quiet text button beside "Copy ingredients". It takes the servings the
 * cook has set, and offers to update the list when the two drift apart.
 */
export default function AddToShoppingList({ recipe, servings }: { recipe: RecipeSummary; servings: number }) {
  const { recipes } = useShoppingList();
  const onList = recipes.find((r) => r.slug === recipe.id);
  const inStep = onList?.servings === servings;

  // One button throughout, so keyboard focus stays put when the words change.
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 print:hidden">
      <button
        type="button"
        aria-disabled={inStep || undefined}
        onClick={() => { if (!inStep) shoppingStore.add(recipe.id, servings); }}
        className={`${TEXT_BUTTON} transition-colors ${
          inStep ? 'cursor-default text-brown-medium' : 'text-teal hover:text-teal/70'
        }`}
      >
        {inStep ? <Check size={16} aria-hidden="true" /> : <ListPlus size={16} aria-hidden="true" />}
        <span aria-live="polite">
          {!onList
            ? 'Add to shopping list'
            : inStep
              ? 'On your list'
              : `Update to ${servings} serving${servings === 1 ? '' : 's'}`}
        </span>
      </button>
      {onList && (
        <Link href="/shopping" className={`${TEXT_BUTTON} text-teal underline underline-offset-4 decoration-line hover:decoration-teal`}>
          Open list
        </Link>
      )}
    </span>
  );
}

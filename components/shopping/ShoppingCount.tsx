'use client';

import { useRecipes } from '@/hooks/useRecipes';
import { useShoppingList } from '@/hooks/useShoppingList';

/** Recipes on the list plus the cook's own items; for the link's label. */
export function useShoppingCount(): number {
  const { recipes, own } = useShoppingList();
  const { data: catalogue } = useRecipes();
  // A recipe that has left the site is not on the page, so it isn't counted.
  const known = catalogue ? recipes.filter((r) => catalogue.some((c) => c.id === r.slug)) : recipes;
  return known.length + own.filter((o) => !o.hidden).length;
}

/**
 * The navbar's count badge, drawn like the saved count. Put it inside a
 * `relative` link and say the number in the link's own label.
 */
export default function ShoppingCount() {
  const count = useShoppingCount();
  if (count === 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute right-0 top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-terracotta px-1 font-body text-[10px] font-semibold leading-none text-parchment tabular-nums"
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}

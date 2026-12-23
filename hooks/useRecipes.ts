'use client';

import { useQuery } from '@tanstack/react-query';
import type { RecipeSummary } from '@/lib/types';
import { recipesQueryKey } from './queryKeys';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true';

/**
 * Every recipe, as a summary (no method, tips or notes; see `RecipeSummary`).
 * On `/`, `/recipes` and `/atlas` the server has usually filled this cache
 * already (`CatalogueBoundary`, audit F5), so the first render has the
 * recipes and this queryFn only runs once that copy goes stale.
 */
export function useRecipes() {
  return useQuery<RecipeSummary[]>({
    queryKey: recipesQueryKey(),
    queryFn: async () => {
      if (USE_MOCK) {
        const { MOCK_RECIPES } = await import('@/lib/mock-recipes');
        return MOCK_RECIPES;
      }
      // Validated on the server (lib/recipes/catalogue.ts).
      const res = await fetch('/api/catalogue');
      if (!res.ok) throw new Error(`catalogue: ${res.status}`);
      return res.json();
    },
  });
}

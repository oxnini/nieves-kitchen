'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  computeTitle,
  summarizeStamps,
  type ExplorerTitle,
  type Stamp,
} from '@/lib/passport';
import type { CulinaryRegion, RecipeSummary } from '@/lib/types';
import { myRatingsKey, recipesQueryKey } from './queryKeys';

export type CookTier = 'new_country' | 'new_recipe' | 'repeat';

export interface CookResult {
  tier: CookTier;
  titleUnlocked: ExplorerTitle | null;
  newStamp: Stamp;
  cookCount: number;
}

export function useLogCook() {
  const queryClient = useQueryClient();

  const mutation = useMutation<CookResult, Error, RecipeSummary>({
    mutationFn: async (recipe) => {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('No session — please reload the page');

      const existing = (queryClient.getQueryData<Stamp[]>(['passport-stamps']) ?? []);
      const recipes = queryClient.getQueryData<RecipeSummary[]>(recipesQueryKey()) ?? [];

      const countryToRegion = new Map<string, CulinaryRegion>();
      for (const r of recipes) {
        if (r.country !== null && r.region !== null) countryToRegion.set(r.country, r.region);
      }

      const beforeSummary = summarizeStamps(existing, countryToRegion);
      const beforeTitle = beforeSummary.title;

      const hadCountry =
        recipe.country !== null && beforeSummary.uniqueCountries.has(recipe.country);
      const recipeCount = existing.filter(s => s.recipe_slug === recipe.id).length;

      const { data, error } = await supabase
        .from('passport_stamps')
        .insert({
          user_id: session.user.id,
          recipe_slug: recipe.id,
          recipe_country: recipe.country,
        })
        .select('id, recipe_slug, recipe_country, cooked_at')
        .single();

      if (error) throw error;
      const newStamp = data as Stamp;

      let tier: CookTier;
      if (recipe.country !== null && !hadCountry) tier = 'new_country';
      else if (recipeCount === 0) tier = 'new_recipe';
      else tier = 'repeat';

      const nextStamps = [...existing, newStamp];
      const afterSummary = summarizeStamps(nextStamps, countryToRegion);
      const titleUnlocked =
        afterSummary.title !== beforeTitle ? afterSummary.title : null;

      return {
        tier,
        titleUnlocked,
        newStamp,
        cookCount: recipeCount + 1,
      };
    },
    onSuccess: ({ newStamp, cookCount }) => {
      // Shown at once from what we just saved; the reloads only confirm it.
      queryClient.setQueryData<Stamp[]>(['passport-stamps'], (old) =>
        old && [...old.filter((s) => s.id !== newStamp.id), newStamp],
      );
      // A dish cooked for the first time cannot have a rating yet.
      if (cookCount === 1) {
        queryClient.setQueryData([...myRatingsKey, newStamp.recipe_slug], null);
        queryClient.invalidateQueries({ queryKey: myRatingsKey });
      }
      queryClient.invalidateQueries({ queryKey: ['passport-stamps'] });
    },
  });

  return mutation;
}

export function useUndoCook() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (stampId) => {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('No session — please reload the page');
      const { error } = await supabase
        .from('passport_stamps')
        .delete()
        .eq('id', stampId)
        .eq('user_id', session.user.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passport-stamps'] });
      // The database drops the rating with the last cook of a dish.
      queryClient.invalidateQueries({ queryKey: myRatingsKey });
    },
  });
}

export { computeTitle };

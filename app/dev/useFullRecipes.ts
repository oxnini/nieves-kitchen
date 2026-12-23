'use client';

import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { dbToRecipe, type DbRecipe, type Recipe } from '@/lib/types';

/** Whole recipes for the labs that render the recipe page. The live site
    reads summaries (`useRecipes`) and gets a full recipe from its own page. */
export function useFullRecipes() {
  return useQuery<Recipe[]>({
    queryKey: ['dev-full-recipes'],
    queryFn: async () => {
      const { data, error } = await createClient().from('recipes').select('*').order('title');
      if (error) throw error;
      return (data as DbRecipe[]).map(dbToRecipe);
    },
  });
}

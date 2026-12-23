import 'server-only';
import { cache } from 'react';
import { DbRecipeSchema } from '@/lib/recipe-schema';
import { createPublicClient } from '@/lib/supabase/public';
import type { DbRecipe } from '@/lib/types';

/**
 * One recipe by slug, for the recipe page, its metadata and its share image.
 * Wrapped in React `cache()` so they share one read.
 *
 * Null means the recipe does not exist (or its row is malformed) and the page
 * 404s. A failed read throws instead: recipe pages are static, and a throw
 * leaves the last good page up where a null would replace it with a 404.
 */
export const getRecipe = cache(async (slug: string): Promise<DbRecipe | null> => {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from('recipes').select('*').eq('slug', slug).maybeSingle();
  if (error) throw new Error(`[getRecipe] ${slug}: ${error.message}`);
  if (!data) return null;

  const parsed = DbRecipeSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getRecipe] schema mismatch for slug', slug, parsed.error.issues);
    return null;
  }
  return parsed.data;
});

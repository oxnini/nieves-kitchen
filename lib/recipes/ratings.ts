import 'server-only';
import { cache } from 'react';
import { parseRatings, type RecipeRatings } from '@/lib/ratings';
import { createPublicClient } from '@/lib/supabase/public';

/** A recipe's ratings for the server-rendered page, at most five minutes old.
    A failed read is null, never a throw: a page without its stars is still a
    good page. */
export const getRatings = cache(async (slug: string): Promise<RecipeRatings | null> => {
  const supabase = createPublicClient();
  if (!supabase) return null;
  // `get`, so the answer can sit in Next's data cache like the recipes do.
  const { data, error } = await supabase.rpc('recipe_ratings_public', { p_slug: slug }, { get: true });
  if (error) {
    console.error('[getRatings]', slug, error.message);
    return null;
  }
  return parseRatings(data);
});

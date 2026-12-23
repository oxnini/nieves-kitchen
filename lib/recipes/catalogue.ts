import 'server-only';
import { cache } from 'react';
import { DbRecipeSchema } from '@/lib/recipe-schema';
import { createPublicClient } from '@/lib/supabase/public';
import { dbToRecipe, type RecipeSummary } from '@/lib/types';
import { toSummary } from './summary';

/** The whole catalogue, validated and slimmed. Throws when it can't be read;
    null in mock mode and without Supabase keys (CI builds). */
export const loadCatalogue = cache(async (): Promise<RecipeSummary[] | null> => {
  if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true') return null;
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from('recipes').select('*').order('title');
  if (error) throw error;
  return (data ?? []).flatMap((row) => {
    const parsed = DbRecipeSchema.safeParse(row);
    if (parsed.success) return [toSummary(dbToRecipe(parsed.data))];
    console.error('[recipes] dropping malformed row', parsed.error.issues);
    return [];
  });
});

/**
 * The catalogue for pages rendered on each visit, and for extras a page can do
 * without. Null when there is nothing to hand over, a failed read included; the
 * page then renders without it and the browser asks /api/catalogue. A page that
 * is kept and refreshed uses loadCatalogue, so a failed read cannot replace a
 * good copy with an empty one.
 */
export async function getCatalogue(): Promise<RecipeSummary[] | null> {
  try {
    return await loadCatalogue();
  } catch (error) {
    console.error('[getCatalogue]', error);
    return null;
  }
}

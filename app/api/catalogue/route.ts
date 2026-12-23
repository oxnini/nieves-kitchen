import { loadCatalogue } from '@/lib/recipes/catalogue';

/**
 * The recipe summaries for `useRecipes`, on pages that did not ship them in
 * their HTML. Served from the CDN and rebuilt at most every five minutes, so
 * the browser needs neither the database client nor the full recipes.
 *
 * A failed rebuild throws, which keeps the last good copy in place.
 */
export const dynamic = 'force-static';
export const revalidate = 300; // = CATALOGUE_REVALIDATE (must be a literal)

export async function GET() {
  const recipes = await loadCatalogue();
  // No keys: a CI build, or a checkout without .env.local.
  if (!recipes) return Response.json({ error: 'no catalogue' }, { status: 503 });
  return Response.json(recipes);
}

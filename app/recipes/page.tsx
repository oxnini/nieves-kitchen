import type { Metadata } from 'next';
import { connection } from 'next/server';
import CatalogueBoundary from '@/components/CatalogueBoundary';
import { getCatalogue } from '@/lib/recipes/catalogue';
import { recipesPageMeta, type Query } from '@/lib/seo';
import RecipesBrowse from './RecipesBrowse';

/** A collection, a country or a diet is a page of its own in search. */
export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  return recipesPageMeta(await searchParams, (await getCatalogue()) ?? []);
}

/**
 * /recipes renders per request (audit F5). The browse UI reads the query
 * (?collection=, ?country=, ?q=), and a static page can't know it, so its
 * HTML used to stop at "Gathering recipes…". Rendered per request, the HTML
 * holds the cards already narrowed by the query. The catalogue itself comes
 * from Next's data cache (getCatalogue), not a Supabase call per visit.
 */
export default async function RecipesPage() {
  await connection();
  return (
    <CatalogueBoundary perRequest>
      <RecipesBrowse />
    </CatalogueBoundary>
  );
}

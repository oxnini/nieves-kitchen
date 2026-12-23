import { getCatalogue, loadCatalogue } from '@/lib/recipes/catalogue';
import CatalogueSeed from './CatalogueSeed';

/**
 * Server Component (the one exception in components/). Fetches the catalogue
 * on the server and seeds the browser's `useRecipes` cache with it, so the
 * recipes are in the page's first HTML instead of arriving after an
 * HTML → JS → Supabase round trip (audit F5). Search engines and link
 * previews see real recipes; people see cards instead of skeletons.
 *
 * With no catalogue (mock mode, CI builds) it renders its children untouched
 * and `useRecipes` fetches in the browser as before.
 *
 * On a page kept and refreshed (`revalidate`), a failed read throws, so the
 * last good copy stays up instead of being replaced by one with no recipes.
 * A page rendered on each visit has no copy to keep: it passes `perRequest`
 * and lets the browser fetch.
 */
export default async function CatalogueBoundary({ children, perRequest = false }: { children: React.ReactNode; perRequest?: boolean }) {
  const recipes = await (perRequest ? getCatalogue() : loadCatalogue());
  if (!recipes) return children;
  return (
    <CatalogueSeed recipes={recipes} fetchedAt={Date.now()}>
      {children}
    </CatalogueSeed>
  );
}

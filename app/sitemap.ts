import type { MetadataRoute } from 'next';
import { loadCatalogue } from '@/lib/recipes/catalogue';
import { listPages } from '@/lib/seo';
import { SITE_URL, absoluteUrl } from '@/lib/site';

// Rebuilt at most hourly, so a newly seeded recipe appears without a deploy.
export const revalidate = 3600;

const STATIC_ROUTES = ['', '/recipes', '/atlas', '/pantry', '/ramadan', '/promise', '/about', '/contact', '/privacy'];

/** Without a catalogue (CI builds have no keys) only the fixed pages. A failed
    read throws, which keeps the last good sitemap in place. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = (await loadCatalogue()) ?? [];
  return [
    ...STATIC_ROUTES.map((route) => ({ url: `${SITE_URL}${route}` })),
    ...listPages(recipes).map((path) => ({ url: `${SITE_URL}${path}`.replaceAll('&', '&amp;') })),
    ...recipes.map((r) => ({
      url: `${SITE_URL}/recipes/${r.id}`,
      lastModified: r.createdAt,
      images: r.image ? [absoluteUrl(r.image)] : undefined,
    })),
  ];
}

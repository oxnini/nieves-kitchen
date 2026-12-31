/**
 * Canonical origin for absolute URLs: share images, the sitemap, recipe
 * JSON-LD. Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the production domain
 * (the custom domain), so this follows the live site without a code change.
 * That setting exists only on the server: in the browser (the Share button)
 * and in local dev the address below is used, so it must be the real domain.
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://nieveskitchen.com';

export const SITE_NAME = "Nieves's Kitchen";

export const SITE_DESCRIPTION = 'Recipes from around the world, cooked at home. Every one halal.';

/** Where readers write. Cloudflare Email Routing passes it on. */
export const CONTACT_EMAIL = 'hello@nieveskitchen.com';

/** Absolute URL for a site path or an already-absolute (remote) URL. */
export function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : new URL(pathOrUrl, SITE_URL).toString();
}

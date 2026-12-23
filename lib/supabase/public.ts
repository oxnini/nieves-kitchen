import 'server-only';
import { createClient } from '@supabase/supabase-js';

/** Seconds a server copy of the recipes is reused, so a newly seeded recipe
    shows up within five minutes without a deploy. */
export const CATALOGUE_REVALIDATE = 300;

/**
 * Anonymous, cookieless client for the recipes, whose answers sit in Next's
 * data cache. Not lib/supabase/server: reading request cookies would make
 * every page that calls it render per visit. Null without keys (CI builds).
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: CATALOGUE_REVALIDATE } }),
    },
  });
}

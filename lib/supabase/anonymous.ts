import type { SupabaseClient } from '@supabase/supabase-js';

/** The browser's session, made now if there is none. `isNew` means the cook
    was created this moment, so they are known to have no stamps yet. */
export async function ensureAnonymousSession(
  client: SupabaseClient,
  captchaToken?: string,
) {
  const { data } = await client.auth.getSession();
  if (data.session) return { session: data.session, isNew: false };

  const { data: signed, error } = await client.auth.signInAnonymously(
    captchaToken ? { options: { captchaToken } } : undefined,
  );
  if (error) {
    console.error('Anonymous sign-in failed:', error.message);
    return null;
  }
  return signed.session && { session: signed.session, isNew: true };
}

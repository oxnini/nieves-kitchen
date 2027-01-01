import { SITE_URL } from '@/lib/site';

/* Counts what people do with a recipe, as daily totals and nothing else: no
   cookie, no id, nothing about who. The database function only adds one to a
   number (scripts/migrations/2026-12-31-breakfast-and-counts.sql), and
   `npm run site:counts` reads the numbers. */

export type CountName = 'recipe_open' | 'cook_start' | 'save' | 'share' | 'cooked' | 'search_miss';

/** Counted once per visit: opening a recipe twice is one person looking. */
const ONCE = new Set<CountName>(['recipe_open', 'cook_start', 'search_miss']);
const seen = new Set<string>();

/** Someone may type an email address or a phone number into any box. */
const PERSONAL = /@|\d{5,}/;

/** What to store for a search, or null for one that should not be kept. */
export function searchDetail(query: string): string | null {
  const q = query.trim().toLowerCase().replace(/\s+/g, ' ');
  return q.length < 3 || q.length > 60 || PERSONAL.test(q.replace(/[\s()+.-]/g, '')) ? null : q;
}

const OFF_KEY = 'nieves-count';

/** True in a browser that asked to be left out of every count, by opening any
    page with ?count=off. Meant for the cook's own devices. */
export function countingOff(): boolean {
  try {
    const asked = new URLSearchParams(window.location.search).get('count');
    if (asked === 'off') localStorage.setItem(OFF_KEY, 'off');
    if (asked === 'on') localStorage.removeItem(OFF_KEY);
    return localStorage.getItem(OFF_KEY) === 'off';
  } catch {
    return false; // storage is blocked
  }
}

export function count(name: CountName, detail: string): void {
  if (typeof window === 'undefined') return;
  // Only the real site: previews and local work would spoil the numbers.
  if (window.location.hostname !== new URL(SITE_URL).hostname || navigator.webdriver || countingOff()) return;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return;

  const id = `${name}:${detail}`;
  if (ONCE.has(name) && seen.has(id)) return;
  seen.add(id);

  // Never in the way: not waited for, and a failure is nobody's problem.
  void fetch(`${url}/rest/v1/rpc/count_event`, {
    method: 'POST',
    keepalive: true,
    credentials: 'omit',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_name: name, p_detail: detail }),
  }).catch(() => {});
}

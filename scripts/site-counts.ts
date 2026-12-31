// scripts/site-counts.ts
//
// npm run site:counts [-- days]   What visitors used, from public.site_counts.
// Reads only. 30 days unless told otherwise.
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';

config({ path: '.env.local' });

const DAYS = Number(process.argv[2]) || 30;
const LABELS = {
  recipe_open: 'Recipes opened', cook_start: 'Cooking started', cooked: 'Cooked', save: 'Saved', share: 'Shared',
  search_miss: 'Searches that found nothing',
} as const;

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  const db = createClient(url, key);
  const since = new Date(Date.now() - DAYS * 86_400_000).toISOString().slice(0, 10);

  const totals = new Map<string, Map<string, number>>();
  // Supabase hands back 1,000 rows at most.
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from('site_counts').select('name, detail, n').gte('day', since)
      .order('day').order('name').order('detail').range(from, from + 999);
    if (error) throw new Error(error.message);
    for (const { name, detail, n } of data) {
      const of = totals.get(name) ?? new Map<string, number>();
      totals.set(name, of.set(detail, (of.get(detail) ?? 0) + n));
    }
    if (data.length < 1000) break;
  }

  console.log(`Since ${since}`);
  for (const [name, label] of Object.entries(LABELS)) {
    const rows = [...(totals.get(name) ?? [])].sort((a, b) => b[1] - a[1]);
    console.log(`\n${label}: ${rows.reduce((sum, [, n]) => sum + n, 0)}`);
    for (const [detail, n] of rows.slice(0, 10)) console.log(`  ${String(n).padStart(5)}  ${detail}`);
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });

// npm run recipes:asked -- "halloumi" ["how to cook halloumi" ...]
//
// What people type into Google about a dish: its own search suggestions, for
// the dish after each common question opening. Nothing but the dish is sent.
// A starting list, not a verdict: the `searchready` skill says how to choose.
const OPENINGS = ['why is my', 'how to cook', 'how to make', 'how long', 'how to store', 'can you', 'can you freeze', 'can you reheat', 'what to serve with', 'is', 'do you'];
const ENDINGS = ['without', 'instead of', 'vs', 'in air fryer', 'halal', 'tips'];

async function suggest(q: string): Promise<string[]> {
  const url = `https://suggestqueries.google.com/complete/search?${new URLSearchParams({ client: 'firefox', hl: 'en', gl: 'uk', q })}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${res.status} for "${q}"`);
  const text = new TextDecoder('latin1').decode(await res.arrayBuffer());
  return (JSON.parse(text) as [string, string[]])[1];
}

async function main() {
  const dishes = process.argv.slice(2);
  if (!dishes.length) {
    console.error('Name the dish, and its main ingredient if people ask about that: npm run recipes:asked -- "hot honey halloumi" halloumi');
    process.exit(1);
  }
  const seen = new Set<string>();
  let failed = 0;
  for (const dish of dishes) {
    console.log(`\n# ${dish}`);
    for (const q of [...OPENINGS.map((o) => `${o} ${dish}`), ...ENDINGS.map((e) => `${dish} ${e}`)]) {
      try {
        const found = (await suggest(q)).filter((s) => s !== q && !seen.has(s));
        found.forEach((s) => seen.add(s));
        if (found.length) console.log(`${q}:\n${found.map((s) => `  ${s}`).join('\n')}`);
      } catch (e) {
        failed++;
        console.error(`  (no answer: ${(e as Error).message})`);
      }
      await new Promise((r) => setTimeout(r, 150)); // one at a time, gently
    }
  }
  if (failed) console.error(`\n${failed} lookups failed, so this list is incomplete.`);
}
main();

import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { WAITING } from '../data/questions-waiting';
import { SEARCH_NAMES } from '../data/search-names';
import { cookNext } from '../lib/cook-next';
import { isBreakfast } from '../lib/meals';
import { recipeTitle, TITLE_MAX } from '../lib/seo';
import { catalogue } from './catalogue';

const all = catalogue();
const byId = new Map(all.map((r) => [r.id, r]));

test('every title fits in a search result, and no two are the same', () => {
  const titles = all.map(recipeTitle);
  for (const t of titles) {
    assert.ok(t.length <= TITLE_MAX, `${t.length}: ${t}. Shorten it in data/search-names.ts`);
    assert.doesNotMatch(t, /Halal.*halal|Recipe.*recipe/i, t);
  }
  assert.equal(new Set(titles).size, titles.length);
});

test('"halal" is said where there is meat to ask about, and only there', () => {
  const t = (id: string) => recipeTitle(byId.get(id)!);
  assert.match(t('kung-pao-chicken'), /^Halal Kung Pao Chicken Recipe/);
  assert.match(t('lemon-loaf'), /^Lemon Loaf Recipe/);
  assert.match(t('halal-full-english'), /^Halal Full English/);
  assert.match(t('kuraci-rezen'), /^Kurací Rezeň \(Slovak Chicken Schnitzel\)/);
});

test('a search name promises nothing the recipe does not say', () => {
  for (const [slug, name] of Object.entries(SEARCH_NAMES)) {
    const r = byId.get(slug);
    assert.ok(r, slug);
    // The Breakfast filter is the site saying it too.
    const page = JSON.stringify(r).toLowerCase() + (isBreakfast(r) ? ' breakfast' : '');
    for (const w of name.toLowerCase().match(/[\p{L}-]{4,}/gu) ?? [])
      assert.ok(w === 'without' || page.includes(w.replace(/e?s$/, '')), `${slug}: "${w}"`);
  }
});

test('every recipe is linked from another, so search engines can walk to it', () => {
  const linked = new Set(all.flatMap((r) => cookNext(all, r.id).map((p) => p.recipe.id)));
  for (const r of all) assert.ok(linked.has(r.id), `nothing links to ${r.id}: add a pair in lib/cook-next.ts`);
});

test('questions belong to a real dish, read as questions, and follow the house rules', () => {
  for (const [slug, items] of Object.entries(QUESTIONS)) {
    assert.ok(byId.has(slug), slug);
    assert.ok(items.length <= 5, `${slug}: five at most, the ones people really ask`);
    assert.equal(new Set(items.map((i) => i.q)).size, items.length, slug);
    for (const { q, a } of items) {
      assert.match(q, /^[A-Z].*\?$/, q);
      assert.doesNotMatch(q + a, /—|yoghurt/i, q);
      for (const [, to] of a.matchAll(/\]\(\/recipes\/([^)]+)\)/g)) assert.ok(byId.has(to), `${q} -> ${to}`);
    }
  }
});

test('every recipe has had its questions looked at, or is on the list still to do', () => {
  const waiting = WAITING.flatMap((b) => b.slugs);
  assert.equal(new Set(waiting).size, waiting.length, 'a dish is listed twice');
  for (const s of waiting) {
    assert.ok(byId.has(s), s);
    assert.ok(!(s in QUESTIONS), `${s} is done: take it off data/questions-waiting.ts`);
  }
  for (const r of all)
    assert.ok(r.id in QUESTIONS || waiting.includes(r.id), `${r.id}: run the searchready skill and add it to data/questions.ts`);
});

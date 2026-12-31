import test from 'node:test';
import assert from 'node:assert/strict';
import { listPages, recipeDescription, recipesPageMeta, recipeTitle } from '../lib/seo';
import { toSummary } from '../lib/recipes/summary';
import { recipeJsonLd, breadcrumbJsonLd } from '../lib/recipes/jsonld';
import { photoShapes } from '../lib/recipes/photo-shapes';
import { DETAIL_ONLY } from '../lib/types';
import { catalogue } from './catalogue';

const all = catalogue();
const canonical = (q: Record<string, string>) => recipesPageMeta(q, all).alternates?.canonical;

test('a list with something in it is its own page in search', () => {
  assert.equal(canonical({ country: 'China' }), '/recipes?country=China');
  assert.equal(canonical({ collection: 'high-protein' }), '/recipes?collection=high-protein');
  assert.equal(canonical({ diet: 'vegetarian' }), '/recipes?diet=vegetarian');
  assert.match(String(recipesPageMeta({ country: 'China' }, all).title), /^Halal recipes from China/);
});

test('every other view points back to /recipes', () => {
  for (const q of [{}, { q: 'chicken' }, { country: 'Atlantis' }, { collection: 'nope' }, { country: 'China', diet: 'vegan' }, { time: '30' }])
    assert.equal(canonical(q as Record<string, string>), '/recipes', JSON.stringify(q));
  assert.doesNotThrow(() => recipesPageMeta({ country: ['China', 'Italy'] }, []));
});

test('a shared list always carries a preview picture', () => {
  for (const q of [{}, { country: 'China' }, { diet: 'vegan' }] as Record<string, string>[])
    assert.ok([recipesPageMeta(q, all).openGraph?.images].flat()[0], JSON.stringify(q));
});

test('the sitemap lists each such page once', () => {
  const pages = listPages(all);
  assert.ok(pages.length >= 6, String(pages.length));
  assert.equal(new Set(pages).size, pages.length);
});

test('titles and descriptions follow the house rules', () => {
  const lines = [...all.flatMap((r) => [recipeTitle(r), recipeDescription(r)]),
    ...listPages(all).map((p) => { const m = recipesPageMeta(Object.fromEntries(new URL(p, 'https://x').searchParams), all); return `${m.title} ${m.description}`; })];
  for (const l of lines) { assert.doesNotMatch(l, /—|undefined|NaN/); assert.doesNotMatch(l, /\.\.|\s{2}/, l); }
});

test('a summary drops what only the recipe page shows, and nothing else', () => {
  for (const r of all) {
    const s = toSummary(r) as Record<string, unknown>;
    for (const k of DETAIL_ONLY) assert.ok(!(k in s), k);
    assert.equal(s.name, r.name);
    assert.deepEqual(s.ingredients, r.ingredients);
    assert.ok(((s.description as string) ?? '').length <= 262, r.id);
  }
});

test('structured data holds what Google asks of a recipe', () => {
  for (const r of all) {
    const ld = recipeJsonLd(r, r.id);
    assert.ok(ld.name && ld.recipeIngredient.length && ld.recipeInstructions.length, r.id);
    assert.equal(ld.image === undefined, !r.image && !r.images?.length, r.id);
    assert.equal(breadcrumbJsonLd(r, r.id).itemListElement.at(-1)!.name, r.name);
  }
});

test('Google is told who, how long, how many and what meal', () => {
  const ld = (id: string) => recipeJsonLd(all.find((r) => r.id === id)!, id);
  for (const r of all) {
    const d = recipeJsonLd(r, r.id);
    assert.deepEqual([d.author['@type'], d.author.name], ['Person', 'Nieves']);
    assert.match(d.prepTime!, /^PT\d/); assert.match(d.cookTime!, /^PT\d/);
    assert.match(d.recipeYield, /^\d+ servings?$/);
  }
  assert.equal(ld('talbina').recipeCategory, 'Breakfast');
  assert.equal(ld('talbina').recipeYield, '1 serving');
  assert.deepEqual(ld('talbina').image!.slice(0, 3).map((u) => new URL(u).pathname),
    ['16x9', '4x3', '1x1'].map((s) => `/photos/${s}/talbina-hero.jpg`));
});

test('every dish photo on the site gets the three shapes', () => {
  for (const r of all.filter((x) => x.image)) assert.equal(photoShapes(r.image).length, 3, r.image);
  assert.deepEqual(photoShapes(''), []);
});

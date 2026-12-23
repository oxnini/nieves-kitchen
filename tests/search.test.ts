import test from 'node:test';
import assert from 'node:assert/strict';
import { searchRecipes } from '../lib/search/search';
import { catalogue } from './catalogue';

const all = catalogue();
const by = new Map(all.map((r) => [r.id, r]));
const find = (q: string) => searchRecipes(all, q).hits.map((h) => h.recipe.id);

test('searches that returned nothing in the December audit now find dishes', () => {
  for (const q of ['quick', 'easy', 'breakfast', 'shrimp', 'vegetarian', 'vegan', 'gluten free', 'dinner', 'dessert', 'spicy',
    'asian', 'italian', 'middle eastern', 'sunday roast', 'doner', 'kebab', 'gambas', 'egg fried rice', 'one pot', 'healthy',
    'lasagne', 'langos', 'cilantro', 'minced beef', 'ground beef', 'yoghurt', 'chiken', 'rice chicken'])
    assert.ok(find(q).length > 0, q);
});

test('facet words mean what they say', () => {
  const every = (q: string, ok: (r: (typeof all)[number]) => boolean) => {
    const hits = find(q);
    assert.ok(hits.length > 0, q);
    for (const id of hits) assert.ok(ok(by.get(id)!), `${q}: ${id}`);
  };
  every('vegetarian', (r) => r.isVegetarian || r.isVegan);
  every('gluten free', (r) => r.isGlutenFree);
  every('gluten-free', (r) => r.isGlutenFree);
  every('easy', (r) => r.difficulty === 'Easy');
  every('30 minutes', (r) => r.time.total <= 30);
  every('under 1 hour', (r) => r.time.total <= 60);
  every('dessert', (r) => r.category === 'dessert');
  every('quick vegetarian', (r) => (r.isVegetarian || r.isVegan) && (r.time.total <= 30 || r.tags.includes('quick')));
  every('no meat', (r) => r.isVegetarian || r.isVegan);
});

test('hyphens, accents and word order do not matter', () => {
  assert.ok(find('air fryer').includes('air-fryer-gochujang-chicken'));
  assert.ok(find('döner').includes('beef-doner') && find('doner').includes('beef-doner'));
  assert.deepEqual(find('rice chicken').sort(), find('chicken rice').sort());
});

test('UK and US words match each other', () => {
  assert.deepEqual(find('shrimp').sort(), find('prawns').sort());
  assert.deepEqual(find('cilantro').sort(), find('coriander').sort());
  assert.equal(find('lasagne')[0], find('lasagna')[0]);
});

test('names come before ingredients', () => {
  assert.equal(find('egg fried rice')[0], 'egg-fried-rice');
  assert.equal(find('sunday roast')[0], 'sunday-roast-chicken');
  assert.match(find('chicken')[0], /chicken/);
  assert.equal(find('brownies')[0], 'brown-butter-brownies');
});

test('a word is not matched inside another word', () => {
  assert.ok(!find('ham').includes('korean-smash-burger') || /\bham/i.test(JSON.stringify(by.get('korean-smash-burger'))));
  assert.equal(find('egg').every((id) => /\begg/i.test(JSON.stringify(by.get(id)))), true);
});

test('a typo is corrected only when the word itself matches nothing', () => {
  assert.equal(searchRecipes(all, 'chiken').corrected, 'chicken');
  assert.equal(searchRecipes(all, 'quick chiken').corrected, 'quick chicken');
  assert.equal(searchRecipes(all, 'chicken').corrected, null);
});

test('no match offers the closest dishes, and junk is safe', () => {
  const r = searchRecipes(all, 'chicken xylophone');
  assert.equal(r.hits.length, 0);
  assert.ok(r.closest.length > 0 && r.closest.length <= 6);
  for (const q of ['', '   ', '(((', '🍕', 'a', 'the', '\\', '%%%']) assert.doesNotThrow(() => searchRecipes(all, q));
  assert.equal(searchRecipes(all, '').hits.length, all.length);
  assert.equal(searchRecipes([], 'rice').hits.length, 0);
});

test('every hit says why, except when its name already does', () => {
  const r = searchRecipes(all, 'cumin');
  assert.ok(r.hits.length > 0);
  for (const h of r.hits) assert.ok(h.why || /cumin/i.test(h.recipe.name), h.recipe.id);
});

test('a two-word ingredient means that ingredient, not its two words apart', () => {
  assert.ok(!find('minced beef').includes('beef-chow-mein'));
  assert.ok(find('minced beef').includes('beef-cottage-pie'));
  assert.deepEqual(find('ground beef'), find('beef mince'));
  assert.ok(find('sweet potato').includes('harissa-chicken-cutlets-sweet-potatoes'));
  assert.ok(find('light soy sauce').length > 0);
  assert.equal(find('french toast')[0], 'french-toast');
});

test('a corrected search behaves exactly like the right spelling', () => {
  assert.deepEqual(find('swet potato'), find('sweet potato'));
  assert.equal(searchRecipes(all, 'swet potato').corrected, 'sweet potato');
});

test('halal describes everything here', () => {
  assert.equal(find('halal').length, all.length);
  assert.deepEqual(find('halal chicken').sort(), find('chicken').sort());
});

test('the reason names the ingredient, never a stray "or" or "and"', () => {
  for (const q of ['oil', 'air fryer', 'sujuk', 'gyros seasoning', 'banana shallots', 'panko']) {
    for (const h of searchRecipes(all, q).hits) assert.doesNotMatch(h.why ?? '', /Has (or|and)\b/, `${q}: ${h.why}`);
  }
});

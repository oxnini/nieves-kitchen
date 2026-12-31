import test from 'node:test';
import assert from 'node:assert/strict';
import { AIR_FRYER, EID, FREEZER, IFTAR, LEFTOVER_RICE, NEAREST, SUHOOR } from '../lib/search/concepts';
import { applyFilters, DEFAULT_FILTERS } from '../lib/filters';
import { searchRecipes } from '../lib/search/search';
import { catalogue } from './catalogue';
import type { RecipeSummary } from '../lib/types';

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
  const every = (q: string, ok: (r: RecipeSummary) => boolean) => {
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

/* Someone with an allergy may be reading, so a search that says "no X" either
   follows a checked diet flag or admits it cannot do it. Never a dish. */
test('leaving out something the diet flags do not cover finds nothing, and says so', () => {
  for (const q of ['no sesame', 'no soy', 'no onion', 'no sugar', 'no avocado', 'not egg', 'not chicken', 'no egg', 'no eggs', 'without egg',
    'egg free', 'egg-free', 'eggless', 'free from egg', 'peanut free', 'no peanuts', 'no nuts', 'nut free', 'nut allergy', 'allergic to nuts',
    'no prawns', 'no fish', "can't have nuts", 'don’t like fish', 'nothing with sesame', 'withot egg', 'no dairy or egg', 'no dairy, egg', 'no meat and nuts',
    'quick no egg', 'chicken without sesame', 'non spicy', 'minus the onion', 'sugar free']) {
    const r = searchRecipes(all, q);
    assert.deepEqual([r.hits.length, r.closest.length], [0, 0], `${q}: ${r.hits[0]?.recipe.id ?? r.closest[0]?.id}`);
    assert.ok(r.leftOut, q);
  }
});

test('leaving out meat, dairy or gluten follows the diet flags', () => {
  const ok = { veg: (r: RecipeSummary) => r.isVegetarian || r.isVegan, gf: (r: RecipeSummary) => r.isGlutenFree, df: (r: RecipeSummary) => r.isDairyFree || r.isVegan };
  const cases: [string, (keyof typeof ok)[]][] = [
    ['no meat', ['veg']], ['meat-free', ['veg']], ['meatless', ['veg']], ['no dairy', ['df']], ['free from dairy', ['df']], ['lactose free', ['df']], ['no milk', ['df']],
    ["can't have gluten", ['gf']], ['gluten intolerant', ['gf']], ['no gluten', ['gf']], ['no meat or dairy', ['veg', 'df']], ['quick no dairy', ['df']], ['gluten free sauce', ['gf']],
  ];
  for (const [q, flags] of cases) {
    const r = searchRecipes(all, q);
    assert.ok(r.hits.length > 0 || r.closest.length > 0, q);
    for (const x of [...r.hits.map((h) => h.recipe), ...r.closest]) for (const f of flags) assert.ok(ok[f](x), `${q}: ${x.id}`);
  }
  assert.equal(searchRecipes(all, "can't have gluten").corrected, null);
  assert.equal(find('no pork').length, all.length);
  // Near misses keep to the diet too.
  for (const r of searchRecipes(all, 'vegan xylofone').closest) assert.ok(r.isVegan, r.id);
  assert.ok(searchRecipes(all, 'free range chicken').hits.length >= 0 && searchRecipes(all, 'free range chicken').leftOut === null);
});

test('food groups find the dishes that hold them', () => {
  const nuts = find('nuts');
  for (const id of ['congee', 'kung-pao-chicken', 'prawn-summer-rolls', 'banana-bread', 'french-toast', 'talbina']) assert.ok(nuts.includes(id), id);
  assert.ok(!nuts.includes('thai-green-curry'), 'coconut is not a nut here');
  assert.ok(find('shellfish').includes('gambas-al-ajillo') && find('seafood').includes('yam-talay'));
  assert.ok(find('fish').includes('salmon-rice-bowl') && find('seafood').includes('salmon-rice-bowl'));
});

test('times are read whole', () => {
  const longest = (q: string) => Math.max(...searchRecipes(all, q).hits.map((h) => h.recipe.time.total));
  assert.ok(longest('1.5 hours') <= 90 && longest('1½ hours') <= 90 && longest('1 hour 30 minutes') <= 90 && longest('1 hour 30 minutes') > 60);
  assert.ok(longest('2.5 hours') <= 150 && longest('half an hour') <= 30 && longest('an hour') <= 60);
});

test('the reason shows the word that was searched for', () => {
  const why = (q: string, id: string) => searchRecipes(all, q).hits.find((h) => h.recipe.id === id)?.why;
  assert.match(why('honey', 'shakshuka') ?? '', /honey/);
  assert.match(why('banana', 'french-toast') ?? '', /banana/);
});

test('a word is not found inside a different food', () => {
  assert.ok(find('bacon').includes('halal-full-english') && !find('bacon').includes('prawn-summer-rolls'));
  assert.doesNotMatch(searchRecipes(all, 'lemon').hits.map((h) => h.why).join(), /lemongrass/);
  assert.doesNotMatch(searchRecipes(all, 'mince').hits.map((h) => h.why).join(), /garlic/i);
  assert.ok(find('lemongrass').length > 0);
});

test('a food we do not have is not taken for a typo of one we do', () => {
  for (const q of ['chickpeas', 'chickpea', 'garbanzo beans', 'pear']) {
    const r = searchRecipes(all, q);
    assert.equal(r.corrected, null, q);
    assert.equal(r.hits.length, 0, q);
  }
  assert.equal(searchRecipes(all, 'chiken').corrected, 'chicken');
});

test('cheese finds every dish made with one', () => {
  const hits = find('cheese');
  for (const id of ['hot-honey-halloumi', 'classic-lasagna', 'smash-beef-tacos']) assert.ok(hits.includes(id), id);
  assert.deepEqual(find('cheesy'), hits);
  assert.ok(find('no cheese').every((id) => by.get(id)!.isDairyFree || by.get(id)!.isVegan));
});

test('calories are read as a limit per serving', () => {
  const want = all.filter((r) => r.nutrition.calories <= 500).map((r) => r.id).sort();
  for (const q of ['under 500 calories', '500 kcal', '500kcal', 'less than 500 cals']) assert.deepEqual(find(q).sort(), want, q);
  assert.ok(find('under 1,000 calories').length > want.length);
  assert.ok(find('quick under 500 calories').every((id) => want.includes(id)));
});

test('an air fryer search finds dishes whose method has one', () => {
  const method = new Map(all.map((r) => [r.id, JSON.stringify(r)]));
  for (const id of AIR_FRYER) assert.match(method.get(id) ?? '', /air.?fr/i, id);
  for (const q of ['air fryer', 'airfryer', 'air-fryer']) {
    const { hits } = searchRecipes(all, q);
    assert.deepEqual(hits.map((h) => h.recipe.id).sort(), [...AIR_FRYER].sort(), q);
    assert.ok(hits.every((h) => h.why === 'Works in an air fryer'), q);
  }
});

test('Ramadan, freezer, family and ingredient-count searches find dishes', () => {
  for (const q of ['iftar', 'suhoor', 'ramadan', 'eid', 'ramadan recipes', 'freezer', 'family', 'kids', 'kid friendly', '5 ingredients', 'leftover rice', 'day old rice'])
    assert.ok(find(q).length > 0, q);
  assert.equal(find('suhoor').includes('talbina'), true);
  assert.deepEqual(find('leftover rice').sort(), [...LEFTOVER_RICE].sort());
  assert.ok(find('vegetarian iftar').every((id) => by.get(id)!.isVegetarian));
});

test('the hand-made lists name real dishes, and tell the truth about them', () => {
  for (const id of [...IFTAR, ...SUHOOR, ...EID, ...FREEZER, ...LEFTOVER_RICE, ...Object.values(NEAREST).flat()]) assert.ok(by.has(id), id);
  for (const id of FREEZER) assert.match((by.get(id) as unknown as { storage: string }).storage, /fr(?:ee|o)z/i, id);
});

test('a dish that is not here yet says so, and offers the nearest', () => {
  for (const q of ['biryani', 'butter chicken', 'samosa', 'lentil', 'lentils', 'chickpeas', 'slow cooker', 'lentil soup', 'chicken biryani']) {
    const r = searchRecipes(all, q);
    assert.deepEqual(r.hits, [], q);
    assert.equal(r.corrected, null, q);
    assert.ok(r.closest.length > 0, q);
  }
  assert.equal(searchRecipes(all, 'butter chicken').closest[0].id, 'thai-green-curry');
  assert.ok(searchRecipes(all, 'vegan biryani').closest.every((r) => r.isVegan));
  assert.ok(find('butter').length > 0 && find('beans').length > 0);
});

test('a time on its own is a limit, never words in an ingredient', () => {
  assert.ok(find('15 minutes').length > 0);
  for (const id of find('15 minutes')) assert.ok(by.get(id)!.time.total <= 15, id);
});

test('talbina is breakfast, not dessert', () => {
  assert.ok(find('breakfast').includes('talbina'));
  assert.ok(!find('dessert').includes('talbina'));
  const breakfast = applyFilters(all, { ...DEFAULT_FILTERS, mealType: 'breakfast' }).map((r) => r.id);
  assert.ok(breakfast.includes('talbina') && breakfast.includes('shakshuka'));
});

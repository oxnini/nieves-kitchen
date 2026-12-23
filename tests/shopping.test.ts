import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildShoppingList, lineAmount, listAsText, PANTRY_AISLE, type ShoppingLine } from '../lib/shopping';
import type { Ingredient, Recipe } from '../lib/types';
import { catalogue } from './catalogue';

const all = catalogue();

/** A recipe holding only what the test needs. */
function dish(id: string, items: (Omit<Ingredient, 'unit'> & { unit?: string })[], servings = 2): Recipe {
  return {
    id, name: id, servings,
    ingredients: [{ items: items.map((i) => ({ unit: '', ...i })) }],
  } as unknown as Recipe;
}
function linesOf(recipes: Recipe[], servings?: number): ShoppingLine[] {
  return buildShoppingList(recipes.map((r) => ({ slug: r.id, servings: servings ?? r.servings })), recipes)
    .flatMap((g) => g.lines);
}
const one = (name: string, amount = 1, unit = '') => ({ name, amount, unit });
const shown = (lines: ShoppingLine[]) => lines.map((l) => [l.label, lineAmount(l, 'metric')].join(': '));

test('scales by servings and merges the same ingredient across recipes', () => {
  const a = dish('a', [one('garlic cloves, thinly sliced', 3), one('light soy sauce', 2, 'tbsp')]);
  const b = dish('b', [one('garlic clove, grated', 1), one('light soy sauce', 1, 'tsp')]);
  const lines = buildShoppingList([{ slug: 'a', servings: 4 }, { slug: 'b', servings: 2 }], [a, b]).flatMap((g) => g.lines);
  assert.deepEqual(shown(lines), ['Garlic: 7 cloves', 'Light soy sauce: 4½ tbsp']);
  assert.deepEqual(lines[0].recipes.map((r) => r.slug), ['a', 'b']);
});

test('unlike units are shown side by side, never added', () => {
  const lines = linesOf([
    dish('a', [one('garlic cloves', 2)]),
    dish('b', [one('garlic, crushed', 10, 'g')]),
  ]);
  assert.deepEqual(shown(lines), ['Garlic: 2 cloves + 10 g']);
  assert.deepEqual(shown(linesOf([dish('a', [one('large onion, diced')]), dish('b', [one('onions, sliced', 2)])])), ['Onions: 2 + 1 large']);
});

test('grams add to kilograms, spoons of a liquid to millilitres', () => {
  assert.deepEqual(shown(linesOf([dish('a', [one('plain flour', 800, 'g')]), dish('b', [one('plain flour', 0.5, 'kg')])])), ['Plain flour: 1.3 kg']);
  assert.deepEqual(shown(linesOf([dish('a', [one('whole milk', 200, 'ml')]), dish('b', [one('whole milk', 2, 'tbsp')])])), ['Whole milk: 230 ml']);
  // Butter is not poured: spoons stay spoons.
  assert.deepEqual(shown(linesOf([dish('a', [one('butter', 50, 'g')]), dish('b', [one('butter', 1, 'tbsp')])])), ['Butter: 50 g + 1 tbsp']);
});

test('different things to buy never merge', () => {
  const pairs = [
    ['onion', 'spring onion'], ['onion', 'red onion'], ['beef mince', 'beef shin'],
    ['beef mince, 12% fat', 'beef mince, 20% fat'],
    ['chili oil', 'chili flakes'], ['chili oil', 'green chilies'], ['light soy sauce', 'dark soy sauce'],
    ['light soy sauce', 'soy sauce'], ['fresh ginger, grated', 'ground ginger'],
    ['coriander, chopped', 'ground coriander'], ['coriander', 'coriander roots, scraped clean'],
    ['garlic cloves', 'garlic powder'], ['fresh thyme', 'dried thyme'], ['mint leaves', 'dried mint'],
    ['fresh basil leaves', 'Thai basil leaves'], ['butter', 'unsalted butter'], ['butter', 'smooth peanut butter'],
    ['tomatoes', 'cherry tomatoes'], ['tomatoes', 'tinned chopped tomatoes'], ['potatoes', 'medium sweet potatoes'],
    ['jasmine rice', 'cooked jasmine rice'], ['rice vinegar', 'cider vinegar'], ['chicken stock', 'chicken breast'],
    ['potato starch', 'sweet potato starch'], ['whole milk', 'full-fat coconut milk'],
    ['prawns, peeled', 'large prawns, head-on if possible'], ['caster sugar', 'icing sugar'],
    ['sweet paprika', 'smoked paprika'], ['mayonnaise', 'Japanese mayonnaise'], ['eggs', 'fresh thin egg noodles'],
    ['cumin seeds', 'ground cumin'], ['mozzarella, grated', 'fresh mozzarella balls'],
  ];
  for (const [a, b] of pairs) {
    assert.equal(linesOf([dish('a', [one(a)]), dish('b', [one(b)])]).length, 2, `${a} / ${b}`);
  }
});

test('different wording for one thing does merge', () => {
  const pairs = [
    ['onion, cut into thick wedges', 'large onions, diced'], ['egg, beaten', 'large eggs, at room temperature'],
    ['cornflour', 'cornstarch'], ['tomato paste', 'tomato purée'], ['ketchup', 'tomato ketchup'],
    ['green chilli, finely chopped', 'fresh green chili, thinly sliced (optional)'],
    ['boneless, skinless chicken thigh fillets', 'boneless, skinless chicken thighs, thinly sliced'],
    ['gochujang', 'halal gochujang'], ['fresh ginger, grated', 'ginger, grated'], ['salt', 'fine salt, for the eggs'],
    ['head of garlic, halved across the middle', 'garlic cloves, bashed'], ['coriander leaves', 'fresh coriander, chopped'],
  ];
  for (const [a, b] of pairs) {
    assert.equal(linesOf([dish('a', [one(a)]), dish('b', [one(b)])]).length, 1, `${a} / ${b}`);
  }
});

test('water, alternatives and things made while cooking are not shopping', () => {
  const lines = linesOf([dish('a', [
    one('warm water, plus more to loosen', 6, 'tbsp'), one('ice cube'), one('hot poaching stock', 2, 'tbsp'),
    one('or halal sujuk in place of the sausages', 80, 'g'), one('kimchi juice, squeezed from the kimchi', 2, 'tsp'),
    one('halal beef sausages, one each', 2),
  ])]);
  assert.deepEqual(shown(lines), ['Halal beef sausages: 2']);
});

test('unmeasured lines: no zero, pairs split, handfuls counted', () => {
  assert.deepEqual(shown(linesOf([dish('a', [one('salt and black pepper, to taste', 0)])])), ['Black pepper: ', 'Salt: ']);
  assert.deepEqual(shown(linesOf([dish('a', [one('a big handful of coriander, chopped', 0)])])), ['Coriander: 1 handful']);
  assert.deepEqual(
    shown(linesOf([dish('a', [one('jasmine rice', 300, 'g')]), dish('b', [one('steamed jasmine rice, to serve', 0)])])),
    ['Jasmine rice: 300 g + some to serve'],
  );
});

test('optional only when nobody needs it', () => {
  const optional = dish('a', [one('cider vinegar (optional)', 1, 'tbsp')]);
  const needed = dish('b', [one('cider vinegar', 1, 'tsp')]);
  assert.equal(linesOf([optional])[0].optional, true);
  assert.equal(linesOf([optional, needed])[0].optional, false);
});

test('the weight a recipe gives for a piece scales with it', () => {
  assert.deepEqual(shown(linesOf([dish('a', [one('large halal chicken breasts (about 400g total)', 2)])], 4)), ['Halal chicken breasts: 4 large (about 800 g)']);
  assert.deepEqual(shown(linesOf([dish('a', [one('skinless chicken breasts, about 150g each', 2)])], 4)), ['Skinless chicken breasts: 4 (about 600 g)']);
});

test('US units follow the recipe page: weights turn, spoons stay', () => {
  const [flour] = linesOf([dish('a', [one('plain flour', 500, 'g')])]);
  assert.equal(lineAmount(flour, 'us'), '1⅛ lb');
  const [soy] = linesOf([dish('a', [one('light soy sauce', 2, 'tbsp')])]);
  assert.equal(lineAmount(soy, 'us'), '2 tbsp');
});

test('a recipe that has left the catalogue is skipped quietly', () => {
  assert.deepEqual(buildShoppingList([{ slug: 'gone', servings: 2 }], all), []);
  assert.deepEqual(buildShoppingList([{ slug: 'gone', servings: 2 }], []), []);
});

test('the whole catalogue: every ingredient lands, and Other stays small', () => {
  const groups = buildShoppingList(all.map((r) => ({ slug: r.id, servings: r.servings })), all);
  const lines = groups.flatMap((g) => g.lines);
  const other = groups.find((g) => g.aisle === 'Other')?.lines ?? [];
  assert.ok(other.length <= 5, `Other: ${other.map((l) => l.label).join(', ')}`);
  assert.equal(new Set(lines.map((l) => l.key)).size, lines.length);
  for (const line of lines) {
    const text = `${line.label} ${lineAmount(line, 'metric')} ${lineAmount(line, 'us')}`;
    assert.doesNotMatch(text, /NaN|undefined|Infinity|—|\b0 (g|ml|tsp|tbsp)\b/, text);
    assert.doesNotMatch(line.label, /^(a|or|and) |^(warm |cold )?water|\($/i, line.label);
    assert.ok(line.label.length <= 60, line.label);
  }
  const pantry = groups.find((g) => g.aisle === PANTRY_AISLE)!.lines.map((l) => l.key);
  for (const key of ['salt', 'black pepper', 'neutral oil', 'olive oil', 'sugar']) assert.ok(pantry.includes(key), key);
});

test('plain text to send holds groups and own items', () => {
  const groups = buildShoppingList([{ slug: 'a', servings: 2 }], [dish('a', [one('carrots', 2)])]);
  assert.equal(listAsText(groups, ['kitchen roll'], 'metric'), 'Vegetables, fruit and herbs\n- Carrots: 2\n\nYour own items\n- kitchen roll');
});

test('an ingredient under an optional heading is optional', () => {
  const lines = (slug: string) => buildShoppingList([{ slug, servings: 2 }], catalogue()).flatMap((g) => g.lines);
  const label = (slug: string, re: RegExp) => lines(slug).find((l) => re.test(l.label));
  assert.ok(label('potato-corn-soup-grilled-cheese', /chorizo/i)?.optional);
  assert.ok(label('thai-green-curry', /tofu/i)?.optional);
  assert.ok(!label('spaghetti-aglio-e-olio', /garlic/i)?.optional);
});

test('stock is bought as stock, whatever it is made up from', () => {
  const lines = buildShoppingList([{ slug: 'beef-cottage-pie', servings: 4 }], catalogue()).flatMap((g) => g.lines);
  assert.ok(!lines.some((l) => /cube/i.test(l.label) && /ml/.test(JSON.stringify(l))));
});

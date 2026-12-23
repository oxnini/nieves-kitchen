import test from 'node:test';
import assert from 'node:assert/strict';
import { GLOSSARY } from '../data/glossary';
import { findTerms } from '../components/recipe/glossary-match';
import { catalogue } from './catalogue';

const all = catalogue();
const ids = (text: string) => findTerms(text, new Set()).map((t) => t.entry.id);

test('every word is used in at least one recipe, and is explained in one plain sentence', () => {
  const used = new Set<string>();
  for (const r of all) {
    const seen = new Set<string>();
    for (const g of r.instructions) for (const s of g.items) findTerms(s, seen);
    seen.forEach((id) => used.add(id));
  }
  assert.deepEqual(GLOSSARY.filter((e) => !used.has(e.id)).map((e) => e.id), []);
  assert.equal(new Set(GLOSSARY.map((e) => e.id)).size, GLOSSARY.length);
  for (const e of GLOSSARY) {
    assert.match(e.meaning, /^[A-Z][^.]*\.$/, e.id);
    assert.ok(!/[—°\d]/.test(e.meaning), e.id);
  }
});

test('whole words with their endings', () => {
  assert.deepEqual(ids('Keep it simmering.'), ['simmer']);
  assert.deepEqual(ids('The slow sauté gives the base its sweetness.'), ['saute']);
  assert.deepEqual(ids('It smells of research and scorched peppers.'), []);
  assert.deepEqual(ids('Dry and fluffy.'), []);
});

test('not in another sense', () => {
  assert.deepEqual(ids('Add the mince, garlic and egg.'), []);
  assert.deepEqual(ids('Mince the garlic.'), ['mince']);
  assert.deepEqual(ids('Fold a sheet of foil into a strip.'), []);
  assert.deepEqual(ids('Fold it over the filling and press.'), []);
  assert.deepEqual(ids('Fold it in with a spatula until just combined.'), ['fold']);
  assert.deepEqual(ids('Fold in both sides, like a burrito.'), []);
  assert.deepEqual(ids('Reduce the heat to low.'), []);
  assert.deepEqual(ids('Let it reduce for about 2 minutes.'), ['reduce']);
  assert.deepEqual(ids('It should fall from the whisk in a ribbon.'), []);
  assert.deepEqual(ids('Add the sugar to the zest and rub.'), []);
});

test('only the first use in a recipe, at the right place in the text', () => {
  const seen = new Set<string>();
  const first = 'Simmer gently, then simmer again.';
  const [m, ...rest] = findTerms(first, seen);
  assert.equal(first.slice(m.start, m.end), 'Simmer');
  assert.equal(rest.length, 0);
  assert.deepEqual(findTerms('Simmer once more.', seen), []);
});

test('matches never overlap, in any real step', () => {
  for (const r of all) {
    const seen = new Set<string>();
    for (const g of r.instructions) for (const s of g.items) {
      let cursor = 0;
      for (const t of findTerms(s, seen)) {
        assert.ok(t.start >= cursor && t.end > t.start);
        cursor = t.end;
      }
    }
  }
});

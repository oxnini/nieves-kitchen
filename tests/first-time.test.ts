import test from 'node:test';
import assert from 'node:assert/strict';
import { COLLECTIONS, COLLECTION_ACCENTS, collectionBySlug } from '../lib/collections';
import { FIRST_TIME, firstTimeRecipes } from '../lib/first-time';
import { catalogue } from './catalogue';

const all = catalogue();

test('every first-time dish exists, once, and is graded Easy', () => {
  assert.equal(new Set(FIRST_TIME.map((f) => f.slug)).size, FIRST_TIME.length);
  for (const { slug } of FIRST_TIME) {
    const r = all.find((x) => x.id === slug);
    assert.ok(r, `${slug} has no file in data/recipes`);
    assert.equal(r.difficulty, 'Easy', slug);
    assert.ok(r.time.active <= 30, slug);
  }
});

test('the reasons are one or two short sentences with no em dash', () => {
  for (const { why } of FIRST_TIME) {
    assert.ok(why.length <= 110, why);
    assert.ok(!why.includes('\u2014'), why);
    assert.match(why, /\.$/);
  }
});

test('the shelf keeps its own order and skips a dish that has gone', () => {
  assert.deepEqual(firstTimeRecipes(all).map((d) => d.recipe.id), FIRST_TIME.map((f) => f.slug));
  const without = all.filter((r) => r.id !== FIRST_TIME[0].slug);
  assert.equal(firstTimeRecipes(without).length, FIRST_TIME.length - 1);
  assert.deepEqual(firstTimeRecipes([]), []);
});

test('the collection comes first, holds the same dishes, and Sunnah stays last', () => {
  assert.equal(COLLECTIONS[0].slug, 'first-time');
  assert.equal(COLLECTIONS.at(-1)!.slug, 'sunnah');
  const held = all.filter(collectionBySlug('first-time')!.includes!).map((r) => r.id);
  assert.deepEqual(held.sort(), FIRST_TIME.map((f) => f.slug).sort());
  for (const c of COLLECTIONS) assert.ok(COLLECTION_ACCENTS[c.slug], c.slug);
});

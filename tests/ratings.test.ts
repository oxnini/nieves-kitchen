import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRatings, shownAverage } from '../lib/ratings';
import { recipeJsonLd } from '../lib/recipes/jsonld';
import { catalogue } from './catalogue';

const r = (count: number, average: number | null) => ({ count, average, comments: [] });
const dish = catalogue()[0];

test('the average waits for three ratings', () => {
  for (const x of [null, undefined, r(0, null), r(2, 5)]) assert.equal(shownAverage(x), null);
  assert.deepEqual(shownAverage(r(3, 4.6667)), { average: '4.7', count: 3 });
});

test('Google is told exactly what the page shows, and nothing before that', () => {
  assert.equal(recipeJsonLd(dish, dish.id).aggregateRating, undefined);
  assert.equal(recipeJsonLd(dish, dish.id, r(2, 5)).aggregateRating, undefined);
  const told = recipeJsonLd(dish, dish.id, r(12, 4.25)).aggregateRating;
  assert.equal(told?.ratingValue, shownAverage(r(12, 4.25))?.average);
  assert.equal(told?.ratingCount, 12);
});

test('an answer of the wrong shape is no ratings, not a crash', () => {
  for (const x of [null, undefined, 'x', {}, { count: '3', comments: [] }]) assert.equal(parseRatings(x), null);
  assert.equal(parseRatings({ count: 1, average: 5, comments: [{ stars: 5 }] })?.comments.length, 0);
});

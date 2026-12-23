import test from 'node:test';
import assert from 'node:assert/strict';
import { applyFilters, countWith, DEFAULT_FILTERS } from '../lib/filters';
import { filtersFromParams } from '../lib/filters-url';
import { ANYTHING, bothMoods, defaultChoice, FINDER_MOODS, FINDER_TIMES, finderFilters, finderHref, finderMoods, finderTimes, nearestTime, pickDishes, secondMoods } from '../lib/finder';
import { catalogue } from './catalogue';

const all = catalogue();
const twoWords = finderMoods(all).flatMap((a) => secondMoods(all, a).map((b) => bothMoods(a, b)));
const pairs = FINDER_TIMES.flatMap((time) => [...FINDER_MOODS, ...twoWords].map((mood) => ({ time, mood })));

test('the link opens a list of exactly the dishes that were counted, for every sentence', () => {
  for (const { time, mood } of pairs) {
    const f = finderFilters(time, mood);
    const counted = applyFilters(all, f).map((r) => r.id);
    assert.equal(countWith(all, DEFAULT_FILTERS, { ...mood.patch, maxTime: time.maxTime }), counted.length);
    const url = new URL(finderHref(f), 'http://x');
    assert.equal(url.pathname, '/recipes');
    const landed = filtersFromParams(url.searchParams);
    const sorted = (x: typeof f) => ({ ...x, tags: [...x.tags].sort(), diets: [...x.diets].sort() });
    assert.deepEqual(sorted(landed), sorted(f), `${time.id}/${mood.id}`);
    assert.deepEqual(applyFilters(all, landed).map((r) => r.id), counted);
  }
});

test('the plainest sentence links to the plain list', () => {
  const f = finderFilters(FINDER_TIMES.at(-1)!, FINDER_MOODS.find((m) => m.id === ANYTHING)!);
  assert.equal(finderHref(f), '/recipes');
});

test('every sentence with no dishes has a longer time that does have some', () => {
  for (const mood of [...finderMoods(all), ...twoWords]) {
    for (const time of finderTimes(all)) {
      if (applyFilters(all, finderFilters(time, mood)).length > 0) continue;
      const near = nearestTime(all, time, mood);
      assert.ok(near, `${time.id}/${mood.id}`);
      assert.ok(near.count > 0);
      assert.equal(near.count, applyFilters(all, finderFilters(near.time, mood)).length);
      // Nearest: nothing shorter fits.
      const between = FINDER_TIMES.slice(FINDER_TIMES.indexOf(time), FINDER_TIMES.indexOf(near.time));
      assert.ok(between.every((t) => applyFilters(all, finderFilters(t, mood)).length === 0));
    }
  }
});

test('options with nothing behind them are not offered', () => {
  const slow = all.filter((r) => r.time.total > 15 && !r.tags.includes('spicy'));
  assert.ok(!finderTimes(slow).some((t) => t.id === '15'));
  assert.ok(!finderMoods(slow).some((m) => m.id === 'spicy'));
  assert.deepEqual(finderTimes([]), []);
  assert.deepEqual(finderMoods([]), []);
  assert.equal(defaultChoice([]), null);
});

test('it opens on a sentence with four photographed dishes', () => {
  const choice = defaultChoice(all)!;
  const four = pickDishes(applyFilters(all, finderFilters(choice.time, choice.mood)), {});
  assert.equal(four.length, 4);
  assert.ok(four.every((r) => r.image));
});

test('a small catalogue still opens on a sentence with a dish in it', () => {
  const roast = all.filter((r) => r.id === 'sunday-roast-chicken');
  const choice = defaultChoice(roast)!;
  assert.equal(applyFilters(roast, finderFilters(choice.time, choice.mood)).length, 1);
});

test('photographed dishes come first, and tonight\'s dish only when there is room', () => {
  const photo = all.filter((r) => r.image);
  const bare = all.filter((r) => !r.image);
  const mixed = [bare[0], ...photo.slice(0, 5)];
  const four = pickDishes(mixed, { tonight: photo[0].id, elsewhere: [photo[1].id] });
  assert.deepEqual(four.map((r) => r.id), [photo[2].id, photo[3].id, photo[4].id, photo[1].id]);
  assert.deepEqual(pickDishes([photo[0]], { tonight: photo[0].id }).map((r) => r.id), [photo[0].id]);
});

test('two words ask for a dish that is both', () => {
  const mood = (id: string) => FINDER_MOODS.find((m) => m.id === id)!;
  const ids = (m: (typeof FINDER_MOODS)[number]) => applyFilters(all, finderFilters(FINDER_TIMES.at(-1)!, m)).map((r) => r.id);
  for (const a of finderMoods(all)) {
    const offered = secondMoods(all, a);
    assert.ok(!offered.some((b) => b.id === a.id || b.id === ANYTHING));
    for (const b of offered) {
      const both = ids(bothMoods(a, b));
      assert.ok(both.length > 0, `${a.id}+${b.id}`);
      assert.deepEqual(both, ids(a).filter((id) => ids(b).includes(id)), `${a.id}+${b.id}`);
    }
  }
  assert.equal(bothMoods(mood('vegetarian'), mood('cheap')).label, 'vegetarian and cheap to make');
  assert.deepEqual(secondMoods(all, mood(ANYTHING)), []);
});

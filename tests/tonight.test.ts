import test from 'node:test';
import assert from 'node:assert/strict';
import { dealAnother, londonWeekday, tonight } from '../lib/tonight';
import { catalogue } from './catalogue';

const all = catalogue();
const eligible = all.filter((r) => r.category === 'main' && r.image);
const noon = (n: number) => new Date(Date.UTC(2026, 11, 23 + n, 12));
const run = (recipes: typeof all, from: number, days: number) =>
  Array.from({ length: days }, (_, i) => tonight(recipes, noon(from + i))!.id);

test('always a main with a photo, the same for everyone all day', () => {
  for (const id of run(all, 0, 100)) assert.ok(eligible.some((r) => r.id === id));
  const day = [0, 6, 12, 18, 23].map((h) => tonight(all, new Date(Date.UTC(2026, 11, 23, h)))!.id);
  assert.equal(new Set(day).size, 1);
  assert.equal(tonight([...all].reverse(), noon(3))!.id, tonight(all, noon(3))!.id);
});

test('every dish has its turn before any comes round again', () => {
  const n = eligible.length;
  for (const from of [0, 5, n * 3 + 2, 900, -40]) {
    assert.equal(new Set(run(all, from, n)).size, n, `from day ${from}`);
  }
});

test('the day turns at midnight in London, in winter and in summer', () => {
  const at = (iso: string) => tonight(all, new Date(iso))!.id;
  // Winter: London is on UTC.
  assert.equal(at('2027-01-13T00:00:00Z'), at('2027-01-13T23:59:59Z'));
  assert.notEqual(at('2027-01-12T23:59:59Z'), at('2027-01-13T00:00:00Z'));
  assert.equal(londonWeekday(new Date('2027-01-12T23:59:59Z')), 'Tuesday');
  assert.equal(londonWeekday(new Date('2027-01-13T00:00:00Z')), 'Wednesday');
  // Summer: midnight in London is 23:00 UTC the day before.
  assert.equal(at('2027-07-13T23:00:00Z'), at('2027-07-14T22:59:59Z'));
  assert.notEqual(at('2027-07-13T22:59:59Z'), at('2027-07-13T23:00:00Z'));
  assert.equal(londonWeekday(new Date('2027-07-13T22:59:59Z')), 'Tuesday');
  assert.equal(londonWeekday(new Date('2027-07-13T23:00:00Z')), 'Wednesday');
});

test('the days the clocks change are still one day each', () => {
  for (const start of [Date.UTC(2027, 2, 26, 12), Date.UTC(2027, 9, 29, 12)]) {
    const ids = [0, 1, 2, 3, 4].map((i) => tonight(all, new Date(start + i * 86_400_000))!.id);
    assert.equal(new Set(ids).size, 5);
  }
});

test('a new recipe waits its turn and moves nobody else', () => {
  const n = eligible.length;
  const added = { ...eligible[0], id: 'brand-new', createdAt: noon(10).toISOString() };
  assert.deepEqual(run([...all, added], 0, n + 10), run(all, 0, n + 10));
  assert.ok(run([...all, added], n, n + 1).includes('brand-new'));
});

test('no dish to show is null, not a crash', () => {
  assert.equal(tonight([], noon(0)), null);
  assert.equal(tonight(all.filter((r) => !r.image), noon(0)), null);
  assert.equal(dealAnother([], []), null);
  assert.equal(tonight([{ ...eligible[0], createdAt: 'nonsense' }], noon(0))!.id, eligible[0].id);
  assert.equal(tonight([{ ...eligible[0], createdAt: '2030-01-01T00:00:00Z' }], noon(0))!.id, eligible[0].id);
});

test('dealing goes through every dish once, then stops', () => {
  const seen = [tonight(all, noon(0))!.id];
  for (let next = dealAnother(all, seen); next; next = dealAnother(all, seen)) {
    assert.ok(!seen.includes(next.id));
    seen.push(next.id);
    assert.ok(seen.length <= eligible.length);
  }
  assert.deepEqual([...seen].sort(), eligible.map((r) => r.id).sort());
});

test('dealing does not give away tomorrow\'s dish every time', () => {
  const given = Array.from({ length: 20 }, (_, i) =>
    dealAnother(all, [tonight(all, noon(i))!.id])!.id === tonight(all, noon(i + 1))!.id);
  assert.ok(given.filter(Boolean).length < 5);
});

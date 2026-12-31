import test from 'node:test';
import assert from 'node:assert/strict';
import { RAMADAN, ramadanSections } from '../lib/ramadan';
import { asksAboutRamadan, firstFastLine, isRamadanSeason } from '../lib/ramadan-season';
import { FREEZER, IFTAR, SUHOOR } from '../lib/search/concepts';
import { catalogue } from './catalogue';

const all = catalogue();
const by = new Map(all.map((r) => [r.id, r]));
const slugs = (id: string) => RAMADAN.find((s) => s.id === id)!.dishes.map((d) => d.slug);

test('every dish exists, has a photo, and appears once', () => {
  const ids = RAMADAN.flatMap((s) => s.dishes.map((d) => d.slug));
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(by.get(id)?.image, id);
  assert.equal(ramadanSections(all).flatMap((s) => s.dishes).length, ids.length);
  assert.deepEqual(ramadanSections([]), []);
});

test('the reasons are short, plain and true to the recipe', () => {
  for (const { dishes } of RAMADAN) for (const { why } of dishes) {
    assert.ok(why.length <= 110 && why.endsWith('.') && !why.includes('\u2014'), why);
  }
  const time = (id: string) => by.get(id)!.time;
  assert.equal(time('potato-corn-soup-grilled-cheese').total, 40);
  assert.equal(time('harissa-beef-tagine').active, 40);
  assert.ok(time('thai-green-curry').total < 60);
  assert.equal(time('talbina').total, 10);
  assert.deepEqual([time('congee').active, time('congee').total], [15, 50]);
  assert.equal(by.get('classic-lasagna')!.servings, 7);
  assert.equal(by.get('uyghur-lamb-polo')!.servings, 4);
  assert.equal(by.get('cinnamon-swirl-cake')!.servings, 15);
  assert.equal(by.get('brown-butter-brownies')!.servings, 16);
  for (const id of slugs('make-ahead')) assert.ok(FREEZER.includes(id), id);
});

test('the page agrees with a search for iftar or suhoor', () => {
  for (const id of slugs('iftar')) assert.ok(IFTAR.includes(id), id);
  assert.deepEqual([...slugs('suhoor')].sort(), [...SUHOOR].sort());
});

test('dated lines take themselves down', () => {
  assert.match(firstFastLine(new Date('2027-01-10'))!, /8 February 2027/);
  assert.equal(firstFastLine(new Date('2027-02-08')), null);
  assert.ok(isRamadanSeason(new Date('2027-01-10')));
  assert.ok(!isRamadanSeason(new Date('2027-03-20')));
});

test('a search for Ramadan, iftar or suhoor is offered the page, and others are not', () => {
  for (const q of ['ramadan', 'Ramadhan recipes', 'ramzan', 'iftar', 'iftaar', 'quick suhoor', 'suhur', 'sehri']) assert.ok(asksAboutRamadan(q), q);
  for (const q of ['', 'ramen', 'after dinner', 'eid', 'sour', 'chicken']) assert.ok(!asksAboutRamadan(q), q);
});

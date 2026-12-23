import test from 'node:test';
import assert from 'node:assert/strict';
import { applyFilters, countActiveFilters, countWith, DEFAULT_FILTERS } from '../lib/filters';
import { filtersFromParams, writeFilters } from '../lib/filters-url';
import { PROTEIN_CHIP_THRESHOLD } from '../lib/collections';
import { catalogue } from './catalogue';

const all = catalogue();
const ids = (f: Partial<typeof DEFAULT_FILTERS>) => applyFilters(all, { ...DEFAULT_FILTERS, ...f }).map((r) => r.id);

test('the default filters hide nothing', () => {
  assert.equal(ids({}).length, all.length);
  assert.ok(ids({}).includes('sunday-roast-chicken'));
});

test('a calorie cap still works, and 800 is a real cap', () => {
  assert.ok(ids({ maxCalories: 800 }).length < all.length);
  assert.ok(applyFilters(all, { ...DEFAULT_FILTERS, maxCalories: 500 }).every((r) => r.nutrition.calories <= 500));
});

test('tags and diets narrow', () => {
  const both = applyFilters(all, { ...DEFAULT_FILTERS, diets: ['vegetarian'], tags: ['quick'] });
  assert.ok(both.length > 0);
  assert.ok(both.every((r) => r.isVegetarian && r.tags.includes('quick')));
  const two = applyFilters(all, { ...DEFAULT_FILTERS, tags: ['quick', 'spicy'] });
  assert.ok(two.every((r) => r.tags.includes('quick') && r.tags.includes('spicy')));
});

test('a vegan dish counts as vegetarian and dairy-free', () => {
  const vegan = { ...all[0], isVegan: true, isVegetarian: false, isDairyFree: false };
  assert.equal(applyFilters([vegan], { ...DEFAULT_FILTERS, diets: ['vegetarian', 'dairy-free'] }).length, 1);
});

test('countWith gives the number a choice would leave', () => {
  assert.equal(countWith(all, DEFAULT_FILTERS, { easy: true }), all.filter((r) => r.difficulty === 'Easy').length);
  assert.equal(countWith(all, DEFAULT_FILTERS, { mealType: 'drink' }), 0);
});

test('countActiveFilters counts every dimension once', () => {
  assert.equal(countActiveFilters(DEFAULT_FILTERS), 0);
  assert.equal(countActiveFilters({ ...DEFAULT_FILTERS, maxCalories: 800, easy: true, diets: ['vegan'], tags: ['quick'], maxTime: 30 }), 5);
});

test('filters survive a round trip through the URL and leave other params alone', () => {
  const f = { ...DEFAULT_FILTERS, maxTime: 30, maxCalories: 600, minProtein: 25, easy: true, mealType: 'main' as const,
    diets: ['gluten-free' as const], regions: ['East Asia' as const, 'Middle East' as const], tags: ['comfort food', 'spicy'] };
  const p = writeFilters(new URLSearchParams('q=rice&collection=sides'), f);
  assert.equal(p.get('q'), 'rice');
  assert.equal(p.get('collection'), 'sides');
  assert.deepEqual(filtersFromParams(new URLSearchParams(p.toString())), f);
  assert.equal(writeFilters(p, DEFAULT_FILTERS).toString(), 'q=rice&collection=sides');
});

test('nonsense in the URL is ignored', () => {
  assert.deepEqual(
    filtersFromParams(new URLSearchParams('time=abc&diet=foo,&kcal=-5&protein=NaN&region=Narnia&meal=lunch&easy=maybe&tags=zzz')),
    DEFAULT_FILTERS,
  );
});

test('the "high protein" label means what the high-protein collection means', () => {
  for (const r of catalogue()) assert.equal(r.tags.includes('high-protein'), r.nutrition.protein >= PROTEIN_CHIP_THRESHOLD, r.id);
});

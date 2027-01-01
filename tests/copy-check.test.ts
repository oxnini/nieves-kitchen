import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCopy, repeats, words } from '../scripts/lib/copy-check';
import type { RecipeInput } from '../data/recipes/_types';

const good = {
  title: 'Test noodles',
  quote: 'Fat noodles in a dark, garlicky sauce.',
  description:
    "This is my weeknight version of yaki udon, the fried noodles you find all over Japan. Everything happens in one pan and nobody has to stand guard over it. The dark soy is there because I like the colour it gives. Use whatever vegetables need eating, since the sauce is not fussy at all.",
  steps: [{ heading: 'Cook', items: ['Fry the beef over high heat for 1 minute, until browned underneath.'] }],
  tips: ['Freeze the steak for 20 minutes and it slices far more easily.'],
} as unknown as RecipeInput;

const rules = (r: RecipeInput) => checkCopy(r).map((i) => i.rule);

test('counts words', () => assert.equal(words('  one two\nthree '), 3));

test('copy that follows the guide passes', () => assert.deepEqual(checkCopy(good), []));

test('has no word limits: a variation written out in full passes', () => {
  const variation = Array.from({ length: 90 }, (_, i) => `word${i}`).join(' ');
  assert.deepEqual(checkCopy({ ...good, variations: [variation] }), []);
});

test('flags banned words, em dashes and the h in yogurt, but not halves of words', () => {
  assert.ok(rules({ ...good, quote: 'An elevated bowl.' }).includes('word'));
  assert.ok(rules({ ...good, quote: 'Noodles — fried.' }).includes('word'));
  assert.ok(rules({ ...good, quote: 'Cold yoghurt and eggs.' }).includes('word'));
  assert.ok(!rules({ ...good, quote: 'Singed noodles and garlic.' }).includes('word'));
});

test('flags opening text with no cook in it', () => {
  const description = good.description!.replace('my weeknight', 'a weeknight').replace('I like', 'of');
  assert.ok(rules({ ...good, description }).includes('voice'));
});

test('finds the same fact told twice, and leaves different facts alone', () => {
  const twice = repeats([
    { where: 'tip 1', text: 'Watch the garlic, because it burns fast and turns bitter.' },
    { where: 'step 2.3', text: 'Garlic burns fast and turns bitter, so lower the heat.' },
  ]);
  assert.equal(twice.length, 1);
  assert.deepEqual(
    repeats([
      { where: 'tip 1', text: 'Freeze the steak for 20 minutes before slicing.' },
      { where: 'step 2.3', text: 'Fry the steak for 1 minute, until browned.' },
    ]),
    [],
  );
});

test('an answer may repeat the method, but not a tip', () => {
  const a = 'Fry the beef over high heat for 1 minute, until browned underneath.';
  assert.deepEqual(checkCopy(good, [{ q: 'How long do you fry it?', a }]), []);
  const tip = 'Freeze the steak for 20 minutes and it slices far more easily.';
  assert.deepEqual(checkCopy(good, [{ q: 'How do you slice it thinly?', a: tip }]).map((i) => i.rule), ['repeat']);
});

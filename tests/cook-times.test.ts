import test from 'node:test';
import assert from 'node:assert/strict';
import { COOK_TIMES } from '../data/cook-times';
import { catalogue } from './catalogue';

const all = catalogue();

test('every recipe has prep and cook times that fit inside its total', () => {
  for (const r of all) {
    const t = COOK_TIMES[r.id];
    assert.ok(t, `${r.id}: add a line to data/cook-times.ts`);
    assert.ok(t.prep > 0 && t.cook > 0, r.id);
    const sum = t.prep + t.cook + (r.time.resting ?? 0);
    assert.ok(sum <= r.time.total, `${r.id}: ${sum} is more than ${r.time.total}`);
  }
  const ids = new Set(all.map((r) => r.id));
  for (const slug of Object.keys(COOK_TIMES)) assert.ok(ids.has(slug), `${slug} is not a recipe`);
});

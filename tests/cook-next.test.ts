import test from 'node:test';
import assert from 'node:assert/strict';
import { COOK_NEXT, cookNext } from '../lib/cook-next';
import { RECIPE_COMPANIONS } from '../lib/recipe-companions';
import { catalogue } from './catalogue';

const all = catalogue();
const byId = new Map(all.map((r) => [r.id, r]));

test('every hand-written pair names two real, different dishes', () => {
  for (const [slug, picks] of Object.entries(COOK_NEXT)) {
    assert.ok(byId.has(slug), slug);
    assert.equal(new Set(picks.map((p) => p.slug)).size, picks.length, `${slug} repeats a dish`);
    for (const p of picks) {
      assert.ok(byId.has(p.slug), `${slug} -> ${p.slug}`);
      assert.notEqual(p.slug, slug);
      assert.notEqual(RECIPE_COMPANIONS[slug]?.slug, p.slug, `${slug} already links ${p.slug}`);
      assert.match(p.reason, /^[A-Z].*\.$/);
      assert.ok(!p.reason.includes('—'), 'no em dashes');
    }
  }
});

test('every recipe gets three different dishes, never itself or its companion', () => {
  for (const r of all) {
    const picks = cookNext(all, r.id);
    assert.equal(picks.length, 3, r.id);
    const ids = picks.map((p) => p.recipe.id);
    assert.equal(new Set(ids).size, 3, r.id);
    assert.ok(!ids.includes(r.id));
    assert.ok(!ids.includes(RECIPE_COMPANIONS[r.id]?.slug ?? ''));
    assert.ok(new Set(picks.map((p) => p.reason)).size >= 2, `${r.id}: one reason three times`);
  }
});

test('hand-written pairs come first, and the order never changes', () => {
  assert.deepEqual(cookNext(all, 'hainanese-chicken-rice')[0], {
    recipe: byId.get('congee'),
    reason: 'Uses the stock you have left over.',
  });
  for (const r of all) {
    const shuffled = [...all].reverse();
    assert.deepEqual(
      cookNext(all, r.id).map((p) => p.recipe.id),
      cookNext(shuffled, r.id).map((p) => p.recipe.id),
    );
  }
});

test('derived reasons are true', () => {
  for (const r of all) {
    const written = new Set((COOK_NEXT[r.id] ?? []).map((p) => p.slug));
    for (const { recipe: c, reason } of cookNext(all, r.id)) {
      if (written.has(c.id)) continue;
      const where = `${r.id} -> ${c.id}: ${reason}`;
      const from = reason.match(/^Also from (.+?)(, with less heat)?\.$/);
      const ready = reason.match(/^Ready in (\d+) minutes, for a weeknight\.$/);
      const with_ = reason.match(/^Another way with (\w+)\.$/);
      if (from) {
        const place = from[1].replace(/^the /, '');
        assert.ok(from[2] ? c.region === place && r.region === place : c.country === place && r.country === place, where);
        if (from[2]) assert.ok(r.tags.includes('spicy') && !c.tags.includes('spicy'), where);
      } else if (ready) {
        assert.equal(c.time.total, Number(ready[1]), where);
        assert.ok(c.time.total <= 30, where);
      } else if (with_) {
        const text = [r, c].map((x) => JSON.stringify(x.ingredients).toLowerCase());
        const words = with_[1] === 'beef' ? /beef|steak/ : new RegExp(with_[1].replace(/s$/, ''));
        assert.ok(text.every((t) => words.test(t)), where);
      } else if (reason === 'Something sweet to follow.') {
        assert.ok(c.category === 'dessert' && r.category !== 'dessert', where);
      } else if (reason === 'Another one from the oven.') {
        assert.ok(c.tags.includes('baking') && r.tags.includes('baking'), where);
      } else if (reason === 'Another sweet one.') {
        assert.ok(c.category === 'dessert' && r.category === 'dessert', where);
      } else {
        assert.fail(`unknown reason, ${where}`);
      }
    }
  }
});

test('a missing recipe, an empty catalogue and a dangling pair do no harm', () => {
  assert.deepEqual(cookNext([], 'congee'), []);
  assert.deepEqual(cookNext(all, 'not-a-recipe'), []);
  const noCongee = all.filter((r) => r.id !== 'congee');
  assert.equal(cookNext(noCongee, 'hainanese-chicken-rice').length, 3);
  assert.equal(cookNext(all, 'congee', 1).length, 1);
});

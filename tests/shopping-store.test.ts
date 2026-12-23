import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

const KEY = 'nieves-shopping';
let data = new Map<string, string>();
let blocked = false;
let full = false;
const storage = {
  getItem: (k: string) => { if (blocked) throw new Error('SecurityError'); return data.get(k) ?? null; },
  setItem: (k: string, v: string) => {
    if (blocked) throw new Error('SecurityError');
    if (full) throw new Error('QuotaExceededError');
    data.set(k, v);
  },
};
Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });

type Module = typeof import('../hooks/useShoppingList');
let m: Module;

/** A fresh page load: the module's memory is gone, storage is not. */
function reload(): Module {
  const path = require.resolve('../hooks/useShoppingList');
  delete require.cache[path];
  return require(path) as Module;
}

beforeEach(() => {
  data = new Map(); blocked = false; full = false;
  m = reload();
});
const state = () => m.shoppingStore.getSnapshot();

test('adding twice updates the servings, and the list survives a reload', () => {
  m.shoppingStore.add('a', 2);
  m.shoppingStore.add('a', 4);
  m.shoppingStore.add('b', 99);
  m = reload();
  assert.deepEqual(state().recipes, [{ slug: 'a', servings: 4 }, { slug: 'b', servings: 24 }]);
});

test('a tick survives more servings but not a new recipe', () => {
  m.shoppingStore.add('a', 2);
  m.shoppingStore.toggleLine('onion', ['a']);
  m.shoppingStore.setServings('a', 6);
  assert.equal(m.isTicked(state(), 'onion', ['a']), true);
  assert.equal(m.isTicked(state(), 'onion', ['a', 'b']), false);
  assert.equal(m.isTicked(state(), 'red onion', ['a']), false);
  // Ticking the grown line covers both.
  m.shoppingStore.toggleLine('onion', ['a', 'b']);
  assert.equal(m.isTicked(state(), 'onion', ['a', 'b']), true);
  assert.equal(m.isTicked(state(), 'constructor', ['a']), false);
});

test('removing a recipe forgets its ticks', () => {
  m.shoppingStore.add('a', 2);
  m.shoppingStore.toggleLine('onion', ['a']);
  m.shoppingStore.remove('a');
  m.shoppingStore.add('a', 2);
  assert.equal(m.isTicked(state(), 'onion', ['a']), false);
});

test('own items: added, ticked, cleared, shown again, removed', () => {
  m.shoppingStore.addOwn('   ');
  m.shoppingStore.addOwn('  kitchen   roll ');
  const [item] = state().own;
  assert.equal(item.text, 'kitchen roll');
  m.shoppingStore.toggleOwn(item.id);
  m.shoppingStore.clearTicked();
  assert.equal(state().own[0].hidden, true);
  m.shoppingStore.showCleared();
  assert.equal(state().own[0].hidden, undefined);
  assert.equal(state().own[0].ticked, true);
  m.shoppingStore.removeOwn(item.id);
  assert.equal(state().own.length, 0);
});

test('cleared lines come back unticked when a new recipe needs them', () => {
  m.shoppingStore.toggleLine('onion', ['a']);
  m.shoppingStore.clearTicked();
  assert.equal(m.isHidden(state(), 'onion', ['a']), true);
  assert.equal(m.isHidden(state(), 'onion', ['a', 'b']), false);
});

test('clear can be undone, keeping what was added since', () => {
  m.shoppingStore.add('a', 2);
  m.shoppingStore.addOwn('foil');
  m.shoppingStore.clear();
  assert.equal(state().recipes.length + state().own.length, 0);
  m.shoppingStore.add('b', 3);
  m.shoppingStore.undoClear();
  assert.deepEqual(state().recipes.map((r) => r.slug), ['a', 'b']);
  assert.equal(state().own[0].text, 'foil');
});

test('corrupt or foreign data gives an empty list, and one bad entry costs only itself', () => {
  for (const raw of ['{', 'null', '[]', '"x"', '{"v":9,"recipes":[]}', '{"v":1}', '{"v":1,"recipes":7,"ticks":[],"own":{}}']) {
    data.set(KEY, raw);
    m = reload();
    assert.deepEqual(state().recipes, [], raw);
    m.shoppingStore.add('a', 2);
    assert.equal(state().recipes.length, 1, raw);
  }
  data.set(KEY, JSON.stringify({
    v: 1,
    recipes: [{ slug: 'a', servings: 2 }, { slug: 'b', servings: 'lots' }, null, { slug: 'a', servings: 3 }],
    ticks: { onion: { recipes: ['a'] }, garlic: true },
    own: [{ id: '1', text: 'foil' }, { text: 4 }],
  }));
  m = reload();
  assert.deepEqual(state().recipes, [{ slug: 'a', servings: 2 }]);
  assert.deepEqual(Object.keys(state().ticks), ['onion']);
  assert.equal(state().own.length, 1);
});

test('blocked or full storage never throws and the list works for the session', () => {
  blocked = true;
  m = reload();
  m.shoppingStore.add('a', 2);
  m.shoppingStore.addOwn('foil');
  assert.equal(state().recipes.length, 1);
  assert.equal(state().own.length, 1);
  assert.equal(state().kept, false);

  blocked = false; full = true;
  m = reload();
  m.shoppingStore.add('a', 2);
  m.shoppingStore.add('b', 2);
  assert.equal(state().recipes.length, 2);
  assert.equal(state().kept, false);
});

test('a write starts from what another tab saved', () => {
  m.shoppingStore.add('a', 2);
  const other = reload();
  other.shoppingStore.add('b', 2);
  m.shoppingStore.add('c', 2);
  assert.deepEqual(state().recipes.map((r) => r.slug), ['a', 'b', 'c']);
});

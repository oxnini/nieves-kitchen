import test from 'node:test';
import assert from 'node:assert/strict';
import { countingOff, searchDetail } from '../lib/count';

test('a search is stored tidy, and never when it could be personal', () => {
  assert.equal(searchDetail('  Butter   Chicken '), 'butter chicken');
  assert.equal(searchDetail('5 ingredients'), '5 ingredients');
  for (const q of ['', 'ab', 'me@example.com', '07700 900123', '+44 (0)20-7946-0000', 'x'.repeat(61)]) assert.equal(searchDetail(q), null, q);
});

test('?count=off leaves a browser out until ?count=on', () => {
  const kept = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  const open = (search: string) => { g.window = { location: { search } }; return countingOff(); };
  g.localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) };
  try {
    assert.deepEqual(['', '?count=off', '', '?q=beef', '?count=on', ''].map(open), [false, true, true, true, false, false]);
    delete g.localStorage;
    assert.equal(open('?count=off'), false);
  } finally { delete g.window; delete g.localStorage; }
});

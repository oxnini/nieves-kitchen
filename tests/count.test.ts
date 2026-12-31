import test from 'node:test';
import assert from 'node:assert/strict';
import { searchDetail } from '../lib/count';

test('a search is stored tidy, and never when it could be personal', () => {
  assert.equal(searchDetail('  Butter   Chicken '), 'butter chicken');
  assert.equal(searchDetail('5 ingredients'), '5 ingredients');
  for (const q of ['', 'ab', 'me@example.com', '07700 900123', '+44 (0)20-7946-0000', 'x'.repeat(61)]) assert.equal(searchDetail(q), null, q);
});

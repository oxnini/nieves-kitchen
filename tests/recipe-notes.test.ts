import test from 'node:test';
import assert from 'node:assert/strict';
import { NOTE_MAX, parseNotes, serialiseNotes, withNote } from '../hooks/useRecipeNotes';

const now = new Date('2026-12-23T18:00:00Z');

test('a note survives the round trip', () => {
  const notes = withNote({}, 'congee', 'Less water.\nMore "ginger".', now);
  assert.deepEqual(parseNotes(serialiseNotes(notes)), {
    congee: { text: 'Less water.\nMore "ginger".', updatedAt: '2026-12-23T18:00:00.000Z' },
  });
});

test('empty, corrupt and wrongly shaped storage gives no notes, not an error', () => {
  for (const raw of [null, '', '{', 'null', '[]', '"x"', '7', '{"congee":"x"}', '{"congee":null}', '{"congee":{"text":4}}', '{"congee":{"text":"  "}}']) {
    assert.deepEqual(parseNotes(raw), {}, String(raw));
  }
});

test('one bad entry does not take the good ones with it', () => {
  assert.deepEqual(parseNotes('{"a":{"text":"keep"},"b":5}'), { a: { text: 'keep', updatedAt: '' } });
});

test('a note is capped, and a blank one is removed', () => {
  const long = withNote({}, 'a', 'x'.repeat(NOTE_MAX + 50), now);
  assert.equal(long.a.text.length, NOTE_MAX);
  const other = withNote(long, 'b', 'hello', now);
  assert.deepEqual(Object.keys(withNote(other, 'a', ' \n ', now)), ['b']);
  assert.deepEqual(Object.keys(other), ['a', 'b'], 'the original is untouched');
  assert.equal(serialiseNotes({ a: { text: ' ', updatedAt: '' } }), '{}');
});

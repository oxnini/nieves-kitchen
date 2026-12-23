import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { catalogue } from './catalogue';
import { loadShortMethod } from '../data/short-method';
import { shortMethod } from '../data/short-method/index.server';

const all = catalogue();
const files = readdirSync(resolve(__dirname, '../data/short-method'))
  .filter((f) => f.endsWith('.ts') && !f.startsWith('index'))
  .map((f) => f.replace(/\.ts$/, ''));

// Every (short line, full step) pair, for the checks that compare the two.
const pairs = all.flatMap((r) =>
  (shortMethod(r.id) ?? []).flatMap((group, g) =>
    group.map((short, i) => ({ at: `${r.id} ${g + 1}.${i + 1}`, short, full: r.instructions[g]?.items[i] ?? '' })),
  ),
);

const NUM = String.raw`\d+(?:[.,]\d+)?[½¼¾⅓⅔]?|[½¼¾⅓⅔]`;
const UNITS: [RegExp, string][] = [
  [/^(?:min|mins|minutes?)$/, 'min'],
  [/^(?:hours?|hrs?)$/, 'hour'],
  [/^(?:seconds?|secs?)$/, 'second'],
];
const unitOf = (u: string) => (u === 'c' ? '°c' : undefined) ?? UNITS.find(([re]) => re.test(u))?.[1] ?? u;

const WORDS: Record<string, string> = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8',
  nine: '9', ten: '10', twelve: '12', fifteen: '15', twenty: '20', thirty: '30',
};
const digits = (s: string) =>
  s.toLowerCase().replace(/\b[a-z]+\b/g, (w) => WORDS[w] ?? w);

/** "2 to 3 minutes" gives "2 min" and "3 min". */
function measures(text: string): Set<string> {
  const re = new RegExp(
    `(${NUM})(?:\\s*(?:to|or|-)\\s*(${NUM}))?[\\s-]*(minutes?|mins?|hours?|hrs?|seconds?|secs?|°?C|kg|g|ml|litres?|cm|mm|tsp|tbsp)(?![a-z])`,
    'gi',
  );
  const out = new Set<string>();
  for (const m of digits(text).matchAll(re)) {
    const u = unitOf(m[3].toLowerCase());
    out.add(`${m[1]} ${u}`);
    if (m[2]) out.add(`${m[2]} ${u}`);
  }
  return out;
}
const numbers = (text: string) => new Set(digits(text).match(new RegExp(NUM, 'g')) ?? []);

test('every recipe has a short method, and no file is an orphan', async () => {
  assert.deepEqual([...files].sort(), all.map((r) => r.id).sort());
  for (const r of all) {
    assert.ok(shortMethod(r.id), `${r.id} is missing from index.server.ts`);
    assert.deepEqual(await loadShortMethod(r.id), shortMethod(r.id), `${r.id} in index.ts`);
  }
  assert.equal(shortMethod('no-such-recipe'), null);
  assert.equal(await loadShortMethod('toString'), null);
});

test('the shape matches the full method exactly', () => {
  for (const r of all) {
    assert.deepEqual(
      (shortMethod(r.id) ?? []).map((g) => g.length),
      r.instructions.map((g) => g.items.length),
      r.id,
    );
  }
});

test('lines are short, plain and free of em dashes', () => {
  const bad = pairs.filter(
    ({ short }) => !short.trim() || short.split(/\s+/).length > 24 || /—/.test(short) || /see note/.test(short),
  );
  assert.deepEqual(bad.map((b) => `${b.at}: ${b.short}`), []);
});

test('no short line changes or adds a number', () => {
  const bad: string[] = [];
  for (const { at, short, full } of pairs) {
    const fullMeasures = measures(full);
    const fullNumbers = numbers(full);
    for (const m of measures(short)) if (!fullMeasures.has(m)) bad.push(`${at}: "${m}" is not in the full step`);
    for (const n of numbers(short)) if (!fullNumbers.has(n)) bad.push(`${at}: number ${n} is not in the full step`);
  }
  assert.deepEqual(bad, []);
});

test('every temperature in a full step survives', () => {
  const bad: string[] = [];
  for (const { at, short, full } of pairs) {
    const kept = measures(short);
    for (const m of measures(full)) if (m.endsWith('°c') && !kept.has(m)) bad.push(`${at}: lost ${m}`);
  }
  assert.deepEqual(bad, []);
});

test('food-safety instructions survive', () => {
  const RULES = [/no pink|not pink/i, /steaming hot|piping hot/i, /natural(?:ly)?/i, /until (?:the )?(?:juices|juice) run/i];
  const bad: string[] = [];
  for (const { at, short, full } of pairs)
    for (const rule of RULES) if (rule.test(full) && !rule.test(short)) bad.push(`${at}: lost ${rule}`);
  assert.deepEqual(bad, []);
});

test('a warning not to heat an empty non-stick pan is kept', () => {
  for (const r of catalogue()) {
    r.instructions.forEach((g, gi) => g.items.forEach((step, i) => {
      if (/heat it empty/i.test(JSON.stringify(step))) assert.match(shortMethod(r.id)![gi][i], /non-stick/, `${r.id} ${gi + 1}.${i + 1}`);
    }));
  }
});

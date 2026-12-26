// The countable half of the recipe copy rules (.claude/skills/writerecipe/voice.md).
// Judgement (is it charming, is it true) stays with the writer.
import type { RecipeInput } from '../../data/recipes/_types';

export interface CopyIssue {
  rule: 'length' | 'count' | 'word' | 'voice' | 'repeat';
  where: string;
  detail: string;
}
interface Line {
  where: string;
  text: string;
}

/** Most words allowed in one entry of each field. */
export const MAX_WORDS = {
  quote: 25,
  description: 70,
  headnoteIngredients: 40,
  headnoteInstructions: 35,
  step: 45,
  tip: 25,
  note: 30,
  variation: 30,
  equipment: 25,
  storage: 35,
} as const;
const MIN_DESCRIPTION = 35;
export const MAX_COUNT = { tips: 6, notes: 6, variations: 4, equipment: 2 } as const;

const BANNED = [
  '—', 'yoghurt\\w*',
  // Brand voice guide, section 4
  'journey', 'voyage', 'curated', 'artisanal', 'elevat\\w+', 'indulge\\w*', 'indulgent', 'decadent', 'sumptuous',
  'symphony', 'nestled?', 'boasts?', 'utili[sz]e\\w*', 'seamless\\w*',
  // Machine-written food copy
  'game.?changer', 'whisper of', 'sings?', 'testament', 'delve', 'effortless\\w*', 'mouth.?watering', 'to perfection',
  'flavou?r bomb', 'packed with', 'bursting with', 'the star of', 'takes? it to the next level', 'not just',
  'the whole point', 'does (?:all |most of )?the (?:heavy lifting|work)', 'earns? its place', 'comes? together',
  // Kitchen jargon with a plain equivalent
  'emulsif\\w+', 'deglaz\\w+', 'aromatics', 'maillard', 'mise en place', 'umami bomb',
];
const BANNED_RE = new RegExp(`(?<![\\p{L}])(?:${BANNED.join('|')})(?![\\p{L}])`, 'giu');

export const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

const STOP = new Set(
  ('a an and are as at be because been before but by can do does for from get gets give goes had has have if in into is ' +
    'it its just keep like make makes more most no not of off on once one or out over own so some than that the them then ' +
    'there they this to too until up use very want when where which while will with without you your').split(' '),
);
const stem = (w: string) => w.replace(/(?:ing|ed|es|s)$/, '');
const keywords = (s: string) =>
  new Set((s.toLowerCase().match(/[\p{L}\d°]+/gu) ?? []).filter((w) => !STOP.has(w)).map(stem));

/** Sentences in different places that share most of their meaningful words. */
export function repeats(lines: Line[]): CopyIssue[] {
  const sentences = lines.flatMap(({ where, text }) =>
    text.split(/(?<=[.!?:])\s+/).map((s) => ({ where, s, k: keywords(s) })),
  );
  const out: CopyIssue[] = [];
  sentences.forEach((a, i) => {
    for (const b of sentences.slice(i + 1)) {
      if (a.where === b.where) continue;
      // Steps share phrases with each other ("fry the rest the same way") and name the pan
      // the equipment line describes. That is the method, not padding.
      const inMethod = (where: string) => /^(?:step|equipment)/.test(where);
      if (inMethod(a.where) && inMethod(b.where)) continue;
      const shared = [...a.k].filter((w) => b.k.has(w)).length;
      if (shared >= 4 && shared / Math.min(a.k.size, b.k.size) >= 0.5) {
        out.push({ rule: 'repeat', where: `${a.where} + ${b.where}`, detail: `"${a.s}" / "${b.s}"` });
      }
    }
  });
  return out;
}

export function checkCopy(r: RecipeInput): CopyIssue[] {
  const issues: CopyIssue[] = [];
  const lines: Line[] = [];
  const add = (where: string, text: string | undefined, max: number) => {
    if (!text) return;
    lines.push({ where, text });
    const n = words(text);
    if (n > max) issues.push({ rule: 'length', where, detail: `${n} words, at most ${max}` });
  };
  const list = (field: keyof typeof MAX_COUNT, label: string, max: number) => {
    const items = r[field] ?? [];
    if (items.length > MAX_COUNT[field]) {
      issues.push({ rule: 'count', where: field, detail: `${items.length}, at most ${MAX_COUNT[field]}` });
    }
    items.forEach((t, i) => add(`${label} ${i + 1}`, t, max));
  };

  add('quote', r.quote, MAX_WORDS.quote);
  add('description', r.description, MAX_WORDS.description);
  if (words(r.description ?? '') < MIN_DESCRIPTION) {
    issues.push({ rule: 'length', where: 'description', detail: `under ${MIN_DESCRIPTION} words` });
  }
  add('headnoteIngredients', r.headnoteIngredients, MAX_WORDS.headnoteIngredients);
  add('headnoteInstructions', r.headnoteInstructions, MAX_WORDS.headnoteInstructions);
  r.steps.forEach((g, gi) => g.items.forEach((s, si) => add(`step ${gi + 1}.${si + 1}`, s, MAX_WORDS.step)));
  list('equipment', 'equipment', MAX_WORDS.equipment);
  list('tips', 'tip', MAX_WORDS.tip);
  list('notes', 'note', MAX_WORDS.note);
  list('variations', 'variation', MAX_WORDS.variation);
  add('storage', r.storage, MAX_WORDS.storage);

  for (const { where, text } of lines) {
    for (const m of text.matchAll(BANNED_RE)) issues.push({ rule: 'word', where, detail: `"${m[0]}"` });
  }
  const opening = [r.quote, r.description, r.headnoteIngredients, r.headnoteInstructions].join(' ');
  if (!/\b(?:I|my|me)\b/.test(opening)) {
    issues.push({ rule: 'voice', where: 'opening text', detail: 'no "I" or "my". Ask the cook, never invent' });
  }
  return [...issues, ...repeats(lines)];
}

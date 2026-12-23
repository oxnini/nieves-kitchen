import { GLOSSARY, type GlossaryEntry } from '@/data/glossary';

export interface TermMatch {
  start: number;
  end: number;
  entry: GlossaryEntry;
}

/* Whole words only, accents included: \b does not know that é is a letter. */
const PATTERNS = GLOSSARY.map((entry) => ({
  entry,
  re: new RegExp(`(?<![\\p{L}\\p{N}-])(?:${entry.match})(?![\\p{L}\\p{N}])`, 'iu'),
}));

/**
 * The glossary words in `text` that are not in `seen` yet, in reading order
 * and never overlapping. Adds what it finds to `seen`, so running it over a
 * recipe's steps in order marks only the first use of each word.
 */
export function findTerms(text: string, seen: Set<string>): TermMatch[] {
  const found: TermMatch[] = [];
  for (const { entry, re } of PATTERNS) {
    if (seen.has(entry.id)) continue;
    const m = re.exec(text);
    if (m) found.push({ start: m.index, end: m.index + m[0].length, entry });
  }
  found.sort((a, b) => a.start - b.start || b.end - a.end);
  let cursor = 0;
  return found.filter((t) => {
    if (t.start < cursor) return false;
    cursor = t.end;
    seen.add(t.entry.id);
    return true;
  });
}

/* Turning text into comparable words: no accents, no hyphens, no plurals, and
   one spelling for words that differ between UK and US kitchens. */

/** Two-word names first, so "green onion" is read before "onion". */
const PHRASES: [RegExp, string][] = [
  [/\b(green onion|scallion)s?\b/g, 'spring onion'],
  // One extra word ties the pair together, so "minced beef" cannot match a beef
  // dish that happens to have minced garlic.
  [/\b(?:ground|minced) (beef|lamb|chicken|turkey|meat)\b/g, '$1 mince'],
  [/\b(beef|lamb|chicken|turkey|meat) mince\b/g, '$1mince $1 mince'],
  [/\bcorn ?starch\b/g, 'cornflour'],
  [/\bbell peppers?\b/g, 'pepper'],
  [/\b(powdered|confectioners) sugar\b/g, 'icing sugar'],
  [/\ball purpose flour\b/g, 'plain flour'],
  [/\bheavy cream\b/g, 'double cream'],
  [/\bair ?(?:fryers?|fried|fry|frying)\b/g, 'air fryer'],
  [/\bgarbanzo( bean)?s?\b/g, 'chickpea'],
];

const WORDS: Record<string, string> = {
  shrimp: 'prawn', cilantro: 'coriander', eggplant: 'aubergine', zucchini: 'courgette',
  lasagne: 'lasagna', yoghurt: 'yogurt', chilli: 'chili', chile: 'chili', chilly: 'chili',
  arugula: 'rocket', minced: 'mince', biscuit: 'cookie',
  flavour: 'flavor', pita: 'pitta', doughnut: 'donut', omelet: 'omelette', hummous: 'hummus',
};

function singular(w: string): string {
  if (w.length < 4 || /(ss|us|is)$/.test(w) || !w.endsWith('s')) return w;
  if (/(oes|shes|ches)$/.test(w)) return w.slice(0, -2);
  return w.slice(0, -1);
}

/** "1.5 hours", "1½ hours", "1 hour 30 minutes" and "half an hour" as minutes,
    while the punctuation that tells them apart is still there. */
function readTimes(t: string): string {
  return t
    .replace(/(\d+)?\s*½/g, (_, n) => `${n ?? 0}.5`)
    .replace(/\bhalf an hour\b/g, '30 min')
    .replace(/\ban hour\b/g, '60 min')
    .replace(/\b(\d+)[.,](\d+)\s*(?:h|hrs?|hours?)\b/g, (_, a, b) => `${Math.round(Number(`${a}.${b}`) * 60)} min`)
    .replace(/\b(\d+)\s*(?:h|hrs?|hours?)\s*(?:and\s*)?(\d+)\s*(?:m|mins?|minutes?)\b/g, (_, h, m) => `${Number(h) * 60 + Number(m)} min`);
}

export function normalise(text: string): string {
  let t = readTimes(text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/(\d),(?=\d{3}\b)/g, '$1'))
    .replace(/ı/g, 'i').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  for (const [re, to] of PHRASES) t = t.replace(re, to);
  return t;
}

export function words(text: string): string[] {
  return normalise(text).split(' ').filter(Boolean).map((w) => {
    const s = singular(w);
    return WORDS[s] ?? WORDS[w] ?? s;
  });
}

/** Edits (insert, delete, replace, swap neighbours) between two words. */
export function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

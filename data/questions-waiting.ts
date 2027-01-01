// data/questions-waiting.ts
//
// Recipes written before the `searchready` skill, still to go through it, in
// the order to do them: one batch at a time, best chance first. A dish leaves
// this list when it gets its entry in data/questions.ts (an empty list there
// means we looked, and there was nothing worth answering). New recipes never
// join: `npm test` fails until they have an entry. Scripts and tests only.
export const WAITING: { batch: string; slugs: string[] }[] = [
  { batch: 'Slovak and Uyghur, where few big sites compete', slugs: ['kuraci-rezen', 'zemiakove-placky', 'slovak-langos', 'slovak-beef-goulash', 'uyghur-lamb-polo', 'xinjiang-lamb-dumplings'] },
  { batch: 'For Ramadan, before it starts', slugs: ['talbina', 'congee', 'harissa-beef-tagine', 'shakshuka', 'turkish-eggs', 'banana-bread'] },
  { batch: 'Halal versions people look for', slugs: ['halal-full-english', 'beef-doner', 'chicken-katsu', 'korean-smash-burger', 'classic-lasagna', 'sunday-roast-chicken'] },
  { batch: 'Our own twists', slugs: ['dumpling-lasagna', 'smash-beef-tacos', 'salmon-rice-bowl', 'golden-tofu-soba-bowl', 'kimchi-fried-rice', 'chinese-prawn-spaghetti'] },
  { batch: 'Noodles and the wok', slugs: ['beef-udon-noodles', 'beef-chow-mein', 'beef-and-broccoli', 'crispy-chili-beef', 'kung-pao-chicken', 'tomato-egg-stir-fry', 'cumin-lamb'] },
  { batch: 'Chicken', slugs: ['air-fryer-gochujang-chicken', 'gochujang-fried-chicken', 'hainanese-chicken-rice', 'honey-garlic-chicken-stir-fry', 'chicken-gyros', 'harissa-chicken-cutlets-sweet-potatoes', 'thai-green-curry'] },
  { batch: 'Bakes and sweet', slugs: ['cinnamon-swirl-cake', 'brown-butter-brownies', 'chewy-chocolate-chip-cookies', 'lemon-loaf', 'french-toast'] },
  { batch: 'Everything else', slugs: ['beef-cottage-pie', 'gochujang-beef-meatballs', 'honey-soy-salmon', 'potato-corn-soup-grilled-cheese', 'spanish-tortilla', 'gambas-al-ajillo', 'spaghetti-aglio-e-olio', 'prawn-summer-rolls', 'yam-talay'] },
];

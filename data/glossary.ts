// data/glossary.ts
//
// Cooking words the methods use without explaining, each with one plain
// sentence. Read mode underlines the first use of each word in a recipe
// (components/recipe/InstructionGroupList.tsx) and a tap shows the meaning.
//
// Rules: only words that really appear in data/recipes (tests/glossary.test.ts
// checks), only in the sense explained here, and no temperatures or timings,
// which belong to the recipe. User-facing: no em dashes, British spelling.

export interface GlossaryEntry {
  id: string;
  /** Heads the popover. */
  term: string;
  meaning: string;
  /** Regex source, matched case-insensitively as whole words. Lookaheads and
      lookbehinds rule out other senses ("add the mince", "a fold of paper"). */
  match: string;
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'simmer',
    term: 'Simmer',
    meaning: 'To cook in liquid just below a boil, with small bubbles rising gently.',
    match: 'simmer(?:s|ed|ing)?',
  },
  {
    id: 'rolling-boil',
    term: 'Rolling boil',
    meaning: 'A boil so strong that it keeps bubbling hard when you stir it.',
    match: 'rolling boil',
  },
  {
    id: 'fold',
    term: 'Fold',
    meaning: 'To mix gently by lifting from the bottom and turning over the top, so you do not crush things or knock out the air.',
    match: 'fold(?:ing)?(?= (?:in (?!both|(?:the )?sides)|it in |it through|them through|everything|with a|until|half|the rice))',
  },
  {
    id: 'whisk',
    term: 'Whisk',
    meaning: 'To beat quickly with a wire whisk or a fork, so everything blends and no lumps are left.',
    match: '(?<!(?:a|the) )whisk(?:ed|ing)?',
  },
  {
    id: 'knead',
    term: 'Knead',
    meaning: 'To press, fold and turn a mixture with your hands until it is smooth and holds together.',
    match: '(?<!not )knead(?:ed|ing)?',
  },
  {
    id: 'sear',
    term: 'Sear',
    meaning: 'To cook in a very hot pan without moving it, so the outside turns deep brown.',
    match: 'sear(?:s|ed|ing)?',
  },
  {
    id: 'bloom',
    term: 'Bloom',
    meaning: 'To warm spices briefly in hot fat, which brings out their smell and flavour.',
    match: 'bloom(?:s|ed|ing)?',
  },
  {
    id: 'render',
    term: 'Render',
    meaning: 'To warm fatty meat until its fat melts out into the pan.',
    match: 'render(?:s|ed|ing)?(?! juices)',
  },
  {
    id: 'reduce',
    term: 'Reduce',
    meaning: 'To let a liquid bubble with the lid off until some of it boils away, leaving it thicker and stronger.',
    match: 'reduc(?:es|ed|ing)|reduce(?! the heat)',
  },
  {
    id: 'poach',
    term: 'Poach',
    meaning: 'To cook gently in barely bubbling liquid.',
    match: 'poach(?:es|ed|ing)?',
  },
  {
    id: 'stir-fry',
    term: 'Stir-fry',
    meaning: 'To cook small pieces fast over high heat, keeping them moving all the time.',
    match: '(?<!the )stir-fr(?:y|ies|ied|ying)',
  },
  {
    id: 'saute',
    term: 'Sauté',
    meaning: 'To fry in a little fat, stirring now and then.',
    match: 'saut[ée](?:s|ed|ing)?',
  },
  {
    id: 'braise',
    term: 'Braise',
    meaning: 'To cook slowly in a covered pot with some liquid until tender.',
    match: 'brais(?:e|es|ed|ing)',
  },
  {
    id: 'caramelise',
    term: 'Caramelise',
    meaning: 'To cook until the natural sugars turn brown and sweet.',
    match: 'caramelis(?:e|es|ed|ing|ation)',
  },
  {
    id: 'fluff',
    term: 'Fluff',
    meaning: 'To loosen with a fork so it is light rather than packed down.',
    match: 'fluff(?:s|ed|ing)?',
  },
  {
    id: 'mince',
    term: 'Mince',
    meaning: 'To chop as finely as you can.',
    match: 'minc(?:e|ed|ing)(?= (?:the )?(?:garlic|ginger|onion|shallot))',
  },
  {
    id: 'matchsticks',
    term: 'Matchsticks',
    meaning: 'Thin strips, about the size of a match.',
    match: 'matchsticks?',
  },
  {
    id: 'julienne',
    term: 'Julienned',
    meaning: 'Cut into very thin strips.',
    match: 'julienn(?:e|ed|ing)',
  },
  {
    id: 'across-the-grain',
    term: 'Across the grain',
    meaning: 'Slicing at a right angle to the lines you can see running through the meat, which makes it easier to chew.',
    match: 'across the grain',
  },
  {
    id: 'score',
    term: 'Score',
    meaning: 'To make shallow cuts in the surface without slicing all the way through.',
    match: 'scor(?:e|ed|ing)',
  },
  {
    id: 'zest',
    term: 'Zest',
    meaning: 'To grate off only the coloured skin of a citrus fruit, leaving the bitter white part behind.',
    match: '(?<!the )zest(?:ed|ing)?(?= (?:both|the|one|a) )',
  },
  {
    id: 'velveting',
    term: 'Velveting',
    meaning: 'Coating meat before a stir-fry so it stays soft and silky.',
    match: 'velvet(?:ed|ing)',
  },
  {
    id: 'slurry',
    term: 'Slurry',
    meaning: 'Starch stirred into cold water, added to a sauce to thicken it without lumps.',
    match: 'slurry',
  },
  {
    id: 'emulsify',
    term: 'Emulsify',
    meaning: 'To mix oil and water so well that they turn into one smooth sauce.',
    match: 'emulsif(?:y|ies|ied|ying)',
  },
  {
    id: 'al-dente',
    term: 'Al dente',
    meaning: 'Cooked through, but still a little firm when you bite it.',
    match: 'al dente',
  },
  {
    id: 'translucent',
    term: 'Translucent',
    meaning: 'Slightly see-through, no longer solid white.',
    match: 'translucent',
  },
  {
    id: 'skim',
    term: 'Skim',
    meaning: 'To lift something off the surface of a liquid with a spoon.',
    match: 'skim(?:s|med|ming)?',
  },
  {
    id: 'pleat',
    term: 'Pleat',
    meaning: 'To make small overlapping folds along an edge as you seal it.',
    match: 'pleat(?:s|ed|ing)?',
  },
  {
    id: 'steep',
    term: 'Steep',
    meaning: 'To leave something sitting in liquid so its flavour soaks in.',
    match: '(?<=to )steep|steep(?:ed|ing)',
  },
  {
    id: 'curry-roux',
    term: 'Curry roux',
    meaning: 'A block of spiced flour and fat that melts into the liquid and thickens it into a sauce.',
    match: 'curry roux',
  },
];

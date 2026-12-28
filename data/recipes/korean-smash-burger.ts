// data/recipes/korean-smash-burger.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Korean Smash Burger',
  country: 'South Korea',
  category: 'main',
  difficulty: 'Medium',
  servings: 2,
  time: { active: 20, total: 25 },
  yield: 'Makes 2 burgers, one each',
  tags: ['high-protein', 'quick', 'spicy', 'fusion'],

  region: 'East Asia',
  coordinates: { lat: 37.5665, lng: 126.978 },
  influences: ['South Korea', 'United States of America'],
  featuredIngredients: ['beef'],

  ingredients: [
    {
      heading: 'Burgers',
      items: [
        { name: 'beef mince, 20% fat, loosely rolled into 2 balls', amount: 240, unit: 'g', note: 1 },
        { name: 'salt', amount: 0, unit: '' },
        { name: 'black pepper', amount: 0, unit: '' },
        { name: 'sesame seed burger buns', amount: 2, unit: '', note: 2 },
        { name: 'butter, for toasting the buns', amount: 10, unit: 'g' },
      ],
    },
    {
      heading: 'Toppings',
      items: [
        { name: 'spring onions, cut into 5cm lengths and split lengthways into strips', amount: 4, unit: '' },
        { name: 'kimchi, roughly chopped, juice squeezed out and saved', amount: 60, unit: 'g' },
        { name: 'low-moisture mozzarella, grated from a block', amount: 60, unit: 'g', note: 3 },
      ],
    },
    {
      heading: 'Gochujang kimchi mayo',
      items: [
        { name: 'mayonnaise', amount: 2, unit: 'tbsp' },
        { name: 'gochujang', amount: 1, unit: 'tbsp', note: 4 },
        { name: 'kimchi juice, squeezed from the chopped kimchi', amount: 2, unit: 'tsp' },
        { name: 'rice vinegar', amount: 1, unit: 'tsp', note: 5 },
        { name: 'honey', amount: 1, unit: 'tsp' },
        { name: 'toasted sesame oil', amount: 0.5, unit: 'tsp' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Prep everything first',
      items: [
        'Chop the kimchi small enough to sit flat on a patty, then squeeze it firmly over a small bowl. Keep the juice for the sauce. Wet kimchi makes a soggy bun.',
        'Taste your gochujang on its own. Two brands can be a whole chili apart, and the salt varies too, so treat the amount here as a starting point.',
        'Stir all the sauce ingredients together until smooth, then leave for 10 minutes to mellow. Taste again: more gochujang for heat, more mayo to soften it, a few drops of vinegar to wake it up.',
        'Cut the spring onions into 5cm lengths, then split each length into 4 long strips.',
        'Roll the beef into 2 loose balls and put them back in the fridge. Don\'t salt them yet: salt mixed into raw mince makes a bouncy patty.',
        'Tear off two squares of baking parchment, a little larger than a bun, to smash through.',
      ],
    },
    {
      heading: 'Two pans, two temperatures',
      items: [
        'Put your heaviest cast iron or stainless pan, never non-stick, over the highest heat for a good 3 to 4 minutes, until it\'s faintly smoking. Open a window or turn the extractor on now, not later.',
        'Meanwhile, melt the butter in a second pan over medium heat. Toast the buns cut side down for 1 to 2 minutes, until golden, then set them aside.',
        'Keep the second pan on medium, with no oil. Scatter in the mozzarella as two flat, bun-sized rounds, 30g each. Leave for 2 to 3 minutes, until lacy and gold underneath and just melted on top. Slide onto a plate.',
      ],
    },
    {
      heading: 'Smash the patties',
      items: [
        'Take the beef straight from the fridge and set the balls well apart in the dry, smoking pan. Lay a square of parchment over each.',
        'Within the first 20 seconds, smash them flat with a spatula or the base of a small saucepan. Lean on each for a slow count of ten so it doesn\'t spring back, then peel off the parchment. Thinner means more crust, thicker means more juice.',
        'Season the tops with salt and pepper, and don\'t press again.',
        'Lay the spring onion strips in the beef fat alongside. Turn them once or twice as they soften and char in spots.',
        'After 2 to 2 and a half minutes, the patty edges will be deep brown and frilly. Scrape hard underneath with a stiff metal spatula so the whole crust comes up, then flip. Season the seared side too.',
        'Lay a mozzarella crisp on each patty, melty side down. Give it 1 more minute, so the underside softens while the top stays brittle.',
        'Cut into the thickest part of one patty to check there\'s no pink left. If there is, give both another 30 seconds. Lift the spring onions out.',
      ],
    },
    {
      heading: 'Build and eat',
      items: [
        'Spread the sauce on both cut sides of the buns. The bottom layer keeps the kimchi from soaking through.',
        'Stack it up: bottom bun, patty with its crisp, kimchi, spring onions, top bun.',
        'Eat it straight away, standing at the hob if that\'s what it takes. The crisp softens as it waits, and a thin patty dries out if you reheat it.',
      ],
    },
  ],

  nutrition: { calories: 670, protein: 38, carbs: 47, fat: 37 },
  flavorProfile: { sweet: 2, salty: 3, sour: 3, bitter: 1, umami: 4, spicy: 3 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'A smash burger with a Korean accent, where the cheese turns into a crisp before it ever touches the patty.',
  description:
    'This is an American smash burger with Korean toppings: charred spring onions, chopped kimchi, and a gochujang mayo sharpened with the kimchi\'s own juice. The mozzarella is the part I\'m proudest of. It\'s crisped separately into a lacy round, so one layer gives you both the pull of melted cheese and a proper crunch. It takes twenty minutes and tastes like something you ordered at a counter.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteIngredients:
    'Buy mince with around 20% fat. The fat fries the crust, and lean beef gives you a grey, sad patty however hot the pan is. Grate the mozzarella from a block: the starch on pre-shredded cheese stops it going lacy.',
  headnoteInstructions:
    'The patties take about four minutes, so have everything prepped first. The one thing worth waiting for is the pan. If it isn\'t faintly smoking, it isn\'t ready.',

  equipment: [
    'Your heaviest cast iron or stainless pan for the beef. Any second pan will do for the buns and cheese, which need a gentler heat.',
    'A stiff metal spatula for the flip, plus a second spatula or a small saucepan to lean on when you smash.',
  ],

  tips: [
    'I like my kimchi a tiny bit sour for this. It cuts through the richness.',
    'High heat wrecks a non-stick coating, and the beef needs to grip the pan to form its crust. Stainless actually grips better than cast iron.',
    'Smash while the beef is cold, before there are any juices to squeeze out. A second press later is what dries a burger out.',
    'Give each patty real space. Crowd the pan and it cools down, so the beef steams instead of searing.',
    'Don\'t touch the cheese while it sets. Nudge it before the underside crisps and the round tears apart.',
  ],

  notes: [
    'Mince: leaner mince cooks fine, it just browns less. Add a teaspoon of neutral oil to the pan to make up for the missing fat.',
    'Buns: brioche works if you can\'t find sesame, though you lose a little of the toast.',
    'Mozzarella: check the label for microbial or vegetarian rennet, or buy halal-certified. Fresh mozzarella balls hold far too much water to crisp.',
    'Gochujang: some brands add alcohol, so check the label.',
    'Rice vinegar: apple cider vinegar or a squeeze of lemon works too.',
  ],

  variations: [
    'Swap the charred spring onions for pajeori, the raw spring onion salad Korean grills serve alongside rich beef. Sit the cut strips in ice water for a few minutes so they curl and lose their bite, drain them well, then toss with a pinch of gochugaru, a splash of rice vinegar, a little sesame oil and sesame seeds. Dress it at the last second, because the salt wilts it fast. Charring makes the onions sweeter, this makes them sharper, and against a fatty patty the sharper version cuts beautifully.',
    'Caramelised kimchi: fry it in the beef fat for 2 to 3 minutes, until the edges catch and crisp. It goes deeper and sweeter, and makes the bun less wet.',
    'Double smash: two thin 80g patties in each burger, crisp on the top one. For this version only, buy 320g of mince. More crust per bite.',
    'Add a fried egg with a runny yolk on top of the spring onions.',
  ],

  storage:
    'Built burgers don\'t keep. The sauce lasts 3 to 4 days in a sealed jar in the fridge, slightly better on day two. Cut spring onions last a day or two in damp kitchen paper.',

  dropcap: true,

  isFusion: true,
  inspiredBy: ['American smash burgers', 'Korean banchan'],

  image: '/recipes/korean-smash-burger-hero.webp',
  imageIsStock: false,

  images: [
    {
      url: '/recipes/korean-smash-burger-closed.webp',
      caption:
        'Built and ready to eat: patty and crisp, kimchi and charred spring onions, then the toasted sesame top bun. The lacy edge of the crisp still shows at the side.',
      width: 1086,
      height: 1362,
    },
  ],
};

export default recipe;

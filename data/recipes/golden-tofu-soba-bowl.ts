// data/recipes/golden-tofu-soba-bowl.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Golden Tofu and Soba Bowl',
  country: 'Japan',
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 25, total: 30 },
  yield: '2 bowls',
  tags: ['vegetarian', 'high-protein', 'quick', 'fusion'],

  // Nagano, home of Shinshu soba.
  region: 'East Asia',
  coordinates: { lat: 36.65, lng: 138.18 },

  isFusion: true,
  inspiredBy: ['China'],
  influences: ['Japan', 'China'],

  ingredients: [
    {
      heading: 'The tofu',
      items: [
        { name: 'small block of firm tofu', amount: 280, unit: 'g' },
        { name: 'light soy sauce', amount: 0.5, unit: 'tbsp', note: 1 },
        { name: 'sweet potato starch', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'salt', amount: 0, unit: '' },
        { name: 'a light spray of oil, optional', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The soba dressing',
      items: [
        { name: 'fresh ginger, finely grated', amount: 1, unit: 'tsp' },
        { name: 'garlic, finely grated', amount: 1, unit: 'tsp' },
        { name: 'Chinese rice vinegar', amount: 1, unit: 'tbsp', note: 3 },
        { name: 'honey', amount: 1.5, unit: 'tsp', note: 4 },
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 1 },
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'chili oil', amount: 1, unit: 'tsp' },
        { name: 'a big handful of coriander, chopped', amount: 0, unit: '' },
        { name: 'spring onions, finely sliced', amount: 2, unit: '' },
      ],
    },
    {
      heading: 'The bowl',
      items: [
        { name: 'dried soba noodles (70g each)', amount: 140, unit: 'g', note: 5 },
        { name: 'eggs, at fridge temperature', amount: 2, unit: '' },
        { name: 'mangetout (snow peas)', amount: 150, unit: 'g', note: 6 },
        { name: 'shelled edamame, optional but very good', amount: 100, unit: 'g' },
        { name: 'small avocado (or half a large one), diced', amount: 1, unit: '' },
        { name: 'lime, cut into wedges', amount: 1, unit: '', note: 7 },
        { name: 'toasted sesame seeds', amount: 2, unit: 'tsp' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Wrap the tofu in a clean tea towel or kitchen paper and press firmly for a moment to squeeze out the water. The drier it is, the crisper it gets.',
        'Fill a big bowl with cold water and plenty of ice, and set it by the hob.',
        'In the bowl you\'ll toss the noodles in, stir the ginger, garlic, rice vinegar, honey, soy sauce, sesame oil and chili oil until the honey dissolves. Add most of the coriander and spring onions, saving a little for the top.',
      ],
    },
    {
      heading: 'The golden tofu',
      items: [
        'Cut the tofu into 2cm cubes and pat dry. Toss with the soy sauce and a pinch of salt first, then gently with the starch, until every side is coated.',
        'Spread out in the air fryer basket so the cubes don\'t touch, with a light spray of oil if you like. Air fry at 200°C for 12 to 15 minutes, shaking halfway.',
        'It\'s done when it\'s golden and feels firm and crisp when you tap it. If it\'s still pale or soft, give it 2 more minutes and check again.',
      ],
    },
    {
      heading: 'One pot, three things',
      items: [
        'While the tofu cooks, bring a pan of water to the boil. Lower in the eggs and cook for 6 minutes 30 seconds, for a gooey yolk. Move them straight to the ice water, so they stop cooking.',
        'In the same water, boil the edamame for 2 minutes, if using. Add the mangetout for 45 seconds more, until bright green and still snappy. Lift it all into the ice water.',
        'Boil the soba in the same pot for about 4 minutes, or as the packet says, stirring once. It should be tender with a little bite.',
        'Drain, then rub the noodles between your hands under cold running water until they stop feeling slimy. That stops them clumping. Dip in the ice water and drain really well, or they\'ll water down the dressing.',
      ],
    },
    {
      heading: 'To the bowl',
      items: [
        'Peel and halve the eggs. Toss the noodles in the dressing until glossy.',
        'Divide between two bowls and top with the tofu, mangetout, edamame, avocado and eggs. Finish with the saved herbs, sesame seeds and a squeeze of lime.',
      ],
    },
  ],

  nutrition: { calories: 730, protein: 39, carbs: 72, fat: 31 },
  flavorProfile: { sweet: 2, salty: 3, sour: 2, bitter: 0, umami: 4, spicy: 2 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Cold, springy noodles in a ginger and chili dressing, with crispy tofu, a gooey egg, avocado and snappy greens.',
  description:
    'I find this such a refreshing meal, and a really wholesome, nourishing one. You get protein, carbs, fibre and healthy fats from the avocado, all in one bowl. What makes the tofu good is that it\'s crispy. The noodles are Japanese soba, served cold, in a dressing that leans towards China: rice vinegar, chili oil, and lots of ginger and garlic.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteInstructions:
    'Start the tofu first. While it cooks, one pot of boiling water does the eggs, the greens and the noodles, one after another.',

  equipment: [
    'An air fryer. Or bake the tofu on a lined tray at 220°C (200°C fan) for 25 to 30 minutes, turning once.',
  ],

  tips: [
    'Small air fryer? Cook the tofu in two batches. Crowded tofu steams and goes soft.',
    'Don\'t salt the noodle water. The dressing and tofu are salty enough.',
    'Dress the noodles just before you eat, as they soak up the dressing and turn dry.',
    'For more heat, spoon some of the bits from the bottom of the chili oil over the eggs, like in the photo.',
  ],

  notes: [
    'Soy sauce: check the label. Tamari works too.',
    'Sweet potato starch: this is what makes the tofu so crisp, and most Asian supermarkets sell it. Potato starch or cornflour also work.',
    'Rice vinegar: any rice vinegar works, or a squeeze more lime.',
    'Honey: sugar works too. With sugar and no egg, the bowl is vegan.',
    'Soba: most contains wheat. For a gluten-free bowl, use 100% buckwheat soba and tamari.',
    'Mangetout: use whatever greens you like. Sugar snap peas cook the same way, and green beans need about 2 minutes.',
    'Lime: lemon is fine too.',
  ],

  storage:
    'Best straight away, while the tofu is crisp. For lunch the next day, chill the noodles, tofu and vegetables separately. Cut the avocado fresh and crisp the tofu in the air fryer for 3 to 4 minutes.',

  dropcap: true,

  image: '/recipes/golden-tofu-soba-bowl-hero.webp',
  imageIsStock: false,
};

export default recipe;

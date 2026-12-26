// data/recipes/xinjiang-lamb-dumplings.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Xinjiang Lamb Dumplings',
  country: 'China',
  featuredIngredients: ['lamb'],
  category: 'main',
  difficulty: 'Medium',
  servings: 3,
  time: { active: 40, total: 55 },
  yield: 'About 25 dumplings',
  tags: ['budget-friendly', 'meal-prep friendly', 'comfort food'],

  region: 'East Asia',
  coordinates: { lat: 43.83, lng: 87.62 },

  ingredients: [
    {
      heading: 'Filling',
      items: [
        { name: 'lamb mince', amount: 200, unit: 'g' },
        { name: 'shop-bought dumpling wrappers', amount: 25, unit: '' },
        { name: 'carrot, grated', amount: 0.5, unit: '' },
        { name: 'onion, finely minced', amount: 0.5, unit: '' },
        { name: 'spring onions, chopped', amount: 2, unit: '' },
        { name: 'coriander, chopped', amount: 1, unit: 'handful' },
      ],
    },
    {
      heading: 'Seasoning',
      items: [
        { name: 'soy sauce', amount: 1, unit: 'tbsp', note: 1 },
        { name: 'dark soy sauce (optional, recommended)', amount: 1, unit: 'tbsp', note: 1 },
        { name: 'sesame oil', amount: 1, unit: 'tsp' },
        { name: 'ground cumin', amount: 1.5, unit: 'tsp' },
        { name: 'chili flakes (optional)', amount: 0.5, unit: 'tsp' },
        { name: 'white pepper', amount: 1, unit: 'tsp', note: 2 },
        { name: 'salt', amount: 0.5, unit: 'tsp' },
        { name: 'ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'water', amount: 1, unit: 'tbsp' },
      ],
    },
    {
      heading: 'To pan-fry',
      items: [
        { name: 'chicken stock (optional, or water)', amount: 8, unit: 'tbsp', note: 3 },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'soy sauce, black vinegar, chili oil, and chopped coriander, to taste', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Make the filling',
      items: [
        'Grate the carrot, finely mince the onion, and chop the spring onions and coriander. Put them in a large bowl with the lamb mince.',
        'Add the soy sauce, dark soy, sesame oil, cumin, white pepper, salt, ginger, the tablespoon of water, and the chili flakes if using.',
        'Mix firmly in one direction until it turns slightly sticky and holds together. That\'s what keeps it juicy, and stops it falling apart in the wrapper.',
      ],
    },
    {
      heading: 'Wrap',
      items: [
        'Set out a small bowl of water. Put about a tablespoon of filling in the centre of a wrapper, clear of the edges.',
        'Run a wet finger around the rim, fold the wrapper over and press the edges to seal. Pleat the top if you like. Any fold works as long as it\'s sealed shut.',
        'Set each one on a lightly floured tray so they don\'t stick.',
      ],
    },
    {
      heading: 'To steam (my preference)',
      items: [
        'Line a steamer basket, or brush the base with a little oil. Arrange the dumplings with a little space between them.',
        'Steam over boiling water for about 12 minutes, until cooked through.',
      ],
    },
    {
      heading: 'To pan-fry',
      items: [
        'Heat a thin layer of oil in a pan over medium-high heat. Set the dumplings in flat side down and cook until golden and crisp underneath.',
        'Pour in about 8 tablespoons of chicken stock or water, enough to steam them but not drown them. Cover straight away and leave until the liquid has evaporated.',
        'Lift the lid and give them another minute or two so the bottoms crisp back up. Cut one open to check there\'s no pink inside.',
      ],
    },
    {
      heading: 'To serve',
      items: [
        'Stir together soy sauce, black vinegar, chili oil and a little chopped coriander, adjusting each to taste. Serve the dumplings hot, with the sauce alongside.',
      ],
    },
  ],

  nutrition: { calories: 450, protein: 24, carbs: 46, fat: 16 },
  flavorProfile: { sweet: 1, salty: 3, sour: 1, bitter: 1, umami: 4, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'My easy weeknight way into Xinjiang dumplings: a cumin-heavy lamb filling, steamed if I want them light or pan-fried for a crisp base.',
  description:
    'I once posted these lamb dumplings on Reddit and ended up typing out the full recipe for every stranger who asked. They\'re full of cumin, ginger, spring onion and coriander. I like them steamed: that\'s how I first had them, and I just love the texture of the wrapper. They freeze well, so I usually make a big batch.',
  attribution: 'A Nieves\'s Kitchen original',
  headnoteInstructions:
    'The filling and folding are the same however you cook them. After that, pick one method: steam or pan-fry.',

  equipment: [
    'Something to steam in: a basket, a colander or sieve over a pot, or a heatproof plate on a trivet.',
    'A lidded frying pan, if you want to crisp the bottoms.',
  ],

  tips: [
    'Cook or freeze them within about 30 minutes of folding, so the wrappers don\'t go soggy.',
    'Buy the wrappers from a Chinese supermarket. They\'re cheap and come in generous packs, so the only real work is the filling and the folding.',
    'Use lamb mince that isn\'t too lean. A little fat keeps the filling juicy, though leaner mince still tastes good.',
    'Don\'t overfill. A heaped tablespoon is the most they\'ll take. Any fuller and they\'re harder to seal and more likely to split.',
    'Don\'t skip the liner or the oil when steaming. That\'s how dumplings weld themselves to the basket.',
  ],

  notes: [
    'Soy sauce: check the labels, light and dark.',
    'White pepper: black pepper works in its place.',
    'Chicken stock: water works just as well. If you use stock, check the label or buy halal-certified.',
  ],

  variations: [
    'Leave out the chili flakes for a milder filling, or add more if you like heat.',
    'Dark soy is optional, but I recommend it for a deeper colour and savouriness.',
  ],

  storage:
    'Freeze raw in a single layer on a tray, then bag them once solid. Cook from frozen, adding a couple of extra minutes. Cooked dumplings keep 2 to 3 days in the fridge.',

  dropcap: true,

  image: '/recipes/xinjiang-lamb-dumplings-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/xinjiang-lamb-dumplings-steaming.webp',
      caption: 'Steaming over boiling water until cooked through',
      width: 1448,
      height: 1086,
    },
    {
      url: '/recipes/xinjiang-lamb-dumplings-cooked.webp',
      caption: 'Steamed and pan-fried, golden underneath',
      width: 1086,
      height: 1448,
    },
    {
      url: '/recipes/xinjiang-lamb-dumplings-pan-fried.webp',
      caption: 'Pan-fried to a crisp, golden base',
      width: 1086,
      height: 1448,
    },
  ],
};

export default recipe;

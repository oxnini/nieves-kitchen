// data/recipes/hot-honey-halloumi.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Hot Honey Halloumi',
  country: 'Cyprus',
  featuredIngredients: ['honey'],
  category: 'side',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 15, total: 25 },
  yield: 'Serves 2 as a side, or fills 2 wraps',
  tags: ['vegetarian', 'quick', 'high-protein', 'spicy'],

  region: 'Middle East',
  coordinates: { lat: 35.1856, lng: 33.3823 },

  ingredients: [
    {
      heading: 'The halloumi',
      items: [
        { name: 'halloumi', amount: 250, unit: 'g', note: 1 },
        { name: 'olive oil', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'The hot honey',
      items: [
        { name: 'runny honey', amount: 2, unit: 'tbsp' },
        { name: 'dried chili flakes, such as Thai', amount: 0.5, unit: 'tsp', note: 2 },
        { name: 'lemon juice', amount: 1, unit: 'tsp', note: 3 },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'a few mint or coriander leaves', amount: 0, unit: '' },
        { name: 'fresh red or green chili, thinly sliced (optional)', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'For wraps (optional)',
      items: [
        { name: 'flatbreads or soft wraps', amount: 2, unit: '', note: 4 },
        { name: 'thick Greek yogurt', amount: 4, unit: 'tbsp' },
        { name: 'tomato, sliced', amount: 1, unit: '' },
        { name: 'cucumber, sliced', amount: 0.25, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Soak',
      items: [
        'Cut the halloumi into 8 slices, about 1cm thick, and put them in a bowl.',
        'Mix just-boiled water from the kettle with a little cold tap water, so it\'s very hot but not boiling. Pour it over the slices to cover and leave for 10 minutes.',
        'Meanwhile, stir the honey, chili flakes and lemon juice together in a small cup and leave the chili to steep. If your honey is thick or set, warm it for a few seconds first so it pours.',
        'Making wraps? Slice the tomato and cucumber now. Warm the flatbreads in a dry frying pan for 30 seconds a side, then keep them wrapped in a clean tea towel.',
      ],
    },
    {
      heading: 'Fry and glaze',
      items: [
        'Drain the halloumi and press each slice very dry between sheets of kitchen paper.',
        'Heat the oil in a large non-stick or cast-iron frying pan over medium-high heat for 1 minute. Lay in the slices in one layer and leave them alone for 2 to 3 minutes, until deep golden underneath.',
        'Turn them and cook for 2 minutes more, until the second side is golden.',
        'Turn the heat down to very low and wait 30 seconds, then pour over the hot honey. It will bubble. Turn the slices in it for about 30 seconds, until glossy and sticky. Keep the heat very low, because honey burns quickly.',
      ],
    },
    {
      heading: 'Serve',
      items: [
        'As a side: lift the halloumi onto a plate, spoon over the honey left in the pan and scatter with the herbs, and fresh chili if using. Eat straight away, while the middle is still soft.',
        'In wraps: spread each warm flatbread with half the yogurt. Add the tomato, cucumber and herbs, then 4 slices of hot halloumi and a drizzle of the pan honey. Roll up and eat.',
      ],
    },
  ],

  nutrition: { calories: 485, protein: 27, carbs: 20, fat: 34 },
  flavorProfile: { sweet: 3, salty: 4, sour: 1, bitter: 0, umami: 2, spicy: 2 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: true,
  isDairyFree: false,

  quote:
    'Golden, crisp-edged halloumi with a soft middle, glossed in honey that bites back.',
  description:
    'This is my emergency dish, for when there\'s halloumi in the fridge. I make it as a quick side, or put it into wraps or a salad. Halloumi is the grilling cheese of Cyprus, firm enough to fry without melting into the pan. A hot soak first keeps the inside soft instead of rubbery and takes the edge off the salt, so you can taste the honey, chili and lemon.',
  attribution: 'A Nieves\'s Kitchen take on Cypriot fried halloumi',

  headnoteIngredients:
    'One ordinary pack of halloumi and any runny honey will do. The chili flakes give a steady warmth. The fresh chili on top is optional, for anyone who wants more.',
  headnoteInstructions:
    'Mix the honey and get the plates out before you fry. The pan part takes about 7 minutes, and the honey only goes in at the very end.',

  tips: [
    'Don\'t skip the drying. Even a little water makes the slices spit and steam, and they come out pale.',
    'If a slice sticks, give it another 30 seconds. Once a crust has formed, it lets go by itself.',
    'Taste the honey before it goes in. Want more heat? Add another pinch of flakes. Too sweet? A few more drops of lemon.',
    'Cook it last, just before you eat. Halloumi firms up and turns squeaky as it cools.',
  ],

  notes: [
    'Halloumi: any 225 to 250g pack. Check the label for the rennet: many brands use microbial (vegetarian) rennet.',
    'Chili flakes: heat varies, so start with half a teaspoon. Aleppo or Urfa are milder and fruitier, so use 1 tsp. Or try 1 fresh red chili, chopped finely.',
    'Lemon juice: a teaspoon of cider vinegar does the same job.',
    'Flatbreads: khubz, pitta or soft tortilla wraps all work. Use gluten-free wraps to keep it gluten-free.',
  ],

  variations: [
    'Sesame crunch: scatter over a teaspoon of toasted sesame seeds with the herbs.',
    'Chili oil honey: in place of the flakes, stir 1 to 2 teaspoons of crispy chili oil into the honey (check the label).',
    'Air fryer: soak and dry the slices, brush with the oil and cook at 200°C for 8 to 10 minutes, turning halfway, until golden. Toss with the hot honey.',
    'As a salad: serve over rocket, tomato and cucumber with a squeeze of lemon. The honey from the pan is the dressing.',
  ],

  storage:
    'Best straight from the pan. Leftovers keep in the fridge for 2 days. Reheat in a dry pan for a minute a side. The microwave makes them rubbery.',

  dropcap: true,

  image: '/recipes/hot-honey-halloumi-pan.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/hot-honey-halloumi-hero.webp',
      caption: 'On the plate, glossy with hot honey and still sizzling',
      width: 1536,
      height: 1024,
    },
  ],
};

export default recipe;

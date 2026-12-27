// data/recipes/dumpling-lasagna.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Dumpling Lasagna',
  country: 'China',
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 20, total: 35 },
  yield: '2 small bowls, one each',
  tags: ['comfort food', 'high-protein', 'one-pot', 'budget-friendly', 'fusion'],

  region: 'East Asia',
  coordinates: { lat: 39.9, lng: 116.4 },

  ingredients: [
    {
      heading: 'Seasoned filling',
      items: [
        { name: 'beef mince', amount: 400, unit: 'g', note: 1 },
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'dark soy sauce (optional, recommended)', amount: 0.5, unit: 'tbsp', note: 2 },
        { name: 'sesame oil', amount: 1, unit: 'tsp' },
        { name: 'ginger, grated', amount: 1, unit: 'tbsp' },
        { name: 'garlic cloves, minced', amount: 3, unit: '' },
        { name: 'spring onions, chopped (plus more to garnish)', amount: 2, unit: '' },
        { name: 'coriander, chopped (plus more to garnish)', amount: 2, unit: 'tbsp' },
        { name: 'white pepper', amount: 0.5, unit: 'tsp' },
        { name: 'salt, to taste', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'To layer',
      items: [
        { name: 'shop-bought dumpling wrappers (about a third of a 30-pack)', amount: 10, unit: '', note: 3 },
        { name: 'Napa cabbage, shredded', amount: 300, unit: 'g' },
        { name: 'chicken or beef stock', amount: 150, unit: 'ml' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'Chinese chili oil', amount: 1, unit: 'tbsp', note: 4 },
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'sesame oil', amount: 0.5, unit: 'tsp' },
        { name: 'rice vinegar (optional)', amount: 1, unit: 'tsp', note: 5 },
        { name: 'fresh coriander and spring onion, chopped, to garnish', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Season the filling',
      items: [
        'Put the mince in a bowl with the light soy, dark soy if using, sesame oil, ginger, garlic, spring onions, coriander, white pepper and a good pinch of salt.',
        'Stir firmly in one direction until the meat tightens up and turns slightly sticky. That\'s what holds it in layers instead of crumbling.',
      ],
    },
    {
      heading: 'Prep the cabbage and wrappers',
      items: [
        'Shred the Napa cabbage thinly, or chop it fine. Fold it through the meat, keeping a little back for the base, or keep it all separate to layer. Both work, because it softens into the meat.',
        'Have your dumpling wrappers ready. Very thin wonton ones won\'t do the same job (see note 3).',
      ],
    },
    {
      heading: 'Layer it like a lasagna',
      items: [
        'Take 2 small heatproof bowls, about the size of a porridge bowl. Put a little cabbage in the base of each so nothing sticks. Spread over a thin, even layer of meat, then cabbage if you kept it separate.',
        'Cover with dumpling wrappers, laid flat like pasta sheets. Repeat the layers about three times, using 5 wrappers in each bowl.',
        'Finish with wrappers on the very top.',
        'Share the stock between the bowls, pouring it gently down the side until it comes at least halfway up. Add a little more if you like it brothier, because the broth is half the joy of this dish.',
      ],
    },
    {
      heading: 'Steam',
      items: [
        'Bring a few centimetres of water to the boil in a large pot or wok. Put in a trivet or an upturned heatproof dish, so the bowls sit level.',
        'Lower the bowls in, one at a time if they don\'t both fit. Cover and steam at a steady boil for about 15 minutes, until the wrappers are tender and translucent.',
        'Cut right into the middle to check. The meat should be steaming hot with no pink, or 75°C on a thermometer. Not there yet? Top up the pot with hot water, cover, and check again every 5 minutes.',
      ],
    },
    {
      heading: 'Finish and serve',
      items: [
        'Lift the bowls out carefully, because they\'re hot and heavy. Scatter over fresh coriander and spring onion.',
        'Spoon over the chili oil, soy sauce, sesame oil, and rice vinegar if using. Eat it steaming hot, straight from the bowl, broth and all.',
      ],
    },
  ],

  nutrition: { calories: 560, protein: 42, carbs: 30, fat: 28 },
  flavorProfile: { sweet: 1, salty: 4, sour: 1, bitter: 0, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'For when you want dumplings but not the hour of pleating: all the soul of a plate of jiaozi, layered like a lasagna.',
  description:
    'This is what I make when I am craving dumplings but cannot face folding them one by one. Seasoned beef and Napa cabbage get layered between shop-bought dumpling wrappers like a tiny lasagna, then steamed in stock until the wrappers turn silky. I usually make it in small single-serving bowls, each one sitting in its own savoury broth.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteInstructions:
    'The filling and layers take about 20 minutes, and then it just steams. Check that your bowls fit inside your pot before you fill them.',

  equipment: [
    'Two small heatproof bowls, and a lidded pot or wok big enough to hold them.',
    'A trivet or steamer rack to lift the bowls off the base. An upturned heatproof dish works too.',
  ],

  tips: [
    'Making it in one big bowl? It takes much longer, 30 minutes or more. Keep the layers thin and check the middle before you serve it.',
    'Once the middle is cooked, stop. Any longer toughens the meat and turns the wrappers to mush.',
    'Optional: let it rest for about 5 minutes, so the layers settle and hold together when you dig in.',
    'Don\'t be shy with the drizzle at the end. It\'s the whole personality of the dish.',
  ],

  notes: [
    'Mince: beef gives the cleanest broth. Lamb is delicious, but it\'s fatty, so the broth turns oilier. A beef and chicken mix is the leanest.',
    'Soy sauce: check the labels. You can leave out the dark soy, but it adds colour and a deeper savoury taste.',
    'Dumpling wrappers: make sure not to use very thin wonton wrappers. They might go too mushy before the meat is cooked.',
    'Chili oil: Lao Gan Ma or Lee Kum Kee Chiu Chow. Check the label, as some jars contain meat.',
    'Rice vinegar: optional. It brightens the finish, but the dish is good without it.',
  ],

  variations: [
    'Soupier: add more stock and serve it like a layered dumpling soup.',
    'Leaner: use lean beef or chicken mince, and check the middle the same way. It can run dry, so add a splash more stock and don\'t skimp on the cabbage.',
    'Mushroom: fold in a handful of finely chopped shiitake for moisture and a deeper savoury taste, especially with lean meat.',
  ],

  storage:
    'Best fresh, while the wrappers are silky. Leftovers keep for up to 2 days, covered in the fridge. Re-steam or microwave with a splash of stock until steaming hot. The wrappers will be softer.',

  dropcap: true,

  isFusion: true,
  inspiredBy: ['Chinese jiaozi (dumplings)', 'Italian lasagna'],
  influences: ['China', 'Italy'],

  image: '/recipes/dumpling-lasagna-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/dumpling-lasagna-hero.webp',
      caption: 'Layered, steamed, and ready to serve',
      width: 1086,
      height: 1448,
    },
  ],
};

export default recipe;

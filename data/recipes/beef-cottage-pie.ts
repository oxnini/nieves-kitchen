// data/recipes/beef-cottage-pie.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Beef Cottage Pie',
  country: 'United Kingdom',
  featuredIngredients: ['beef'],
  category: 'main',
  difficulty: 'Medium',
  servings: 3,
  time: { active: 45, total: 90, resting: 5 },
  yield: 'Serves 2 hungry people, or 3',
  tags: ['comfort food', 'high-protein', 'meal-prep friendly'],

  region: 'Western Europe',
  coordinates: { lat: 52.4862, lng: -1.8904 },

  ingredients: [
    {
      heading: 'The filling',
      items: [
        { name: 'halal beef mince, 10 to 15% fat', amount: 500, unit: 'g' },
        { name: 'bicarbonate of soda', amount: 0.25, unit: 'tsp' },
        { name: 'oil', amount: 1, unit: 'tbsp' },
        { name: 'large shallot, finely chopped', amount: 1, unit: '' },
        { name: 'medium yellow onion, finely chopped', amount: 1, unit: '' },
        { name: 'carrot, finely diced', amount: 1, unit: '' },
        { name: 'green chili, finely chopped', amount: 1, unit: '' },
        { name: 'garlic cloves, crushed', amount: 2, unit: '' },
        { name: 'plain flour', amount: 1.5, unit: 'tbsp' },
        { name: 'tomato purée', amount: 1, unit: 'tbsp' },
        { name: 'ketchup', amount: 1, unit: 'tbsp' },
        { name: 'beef stock cube, made up with hot water', amount: 450, unit: 'ml', note: 1 },
        { name: 'soy sauce', amount: 2, unit: 'tsp', note: 2 },
        { name: 'mushroom seasoning powder, heaped', amount: 1, unit: 'tsp' },
        { name: 'rosemary sprig (a bay leaf and some thyme too, if you have them)', amount: 1, unit: '' },
        { name: 'peas', amount: 100, unit: 'g' },
        { name: 'salt and black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The mash',
      items: [
        { name: 'potatoes (small boiling potatoes are fine), peeled and halved', amount: 600, unit: 'g' },
        { name: 'butter', amount: 1, unit: 'tbsp' },
        { name: 'milk, warm', amount: 80, unit: 'ml' },
        { name: 'salt and black pepper', amount: 0, unit: '' },
        { name: 'shredded mozzarella', amount: 50, unit: 'g', note: 3 },
      ],
    },
  ],

  steps: [
    {
      heading: 'The filling',
      items: [
        'Mix the bicarbonate of soda with 1 tbsp of water, work it through the mince and leave for 5 minutes. It helps the meat brown and stay juicy. Don\'t add more than ¼ tsp, or it tastes soapy.',
        'Heat the oil in a wide pan over medium-high heat. Brown the mince in two batches: press it flat, leave it until properly brown underneath, then break it up and lift out. If it\'s grey and watery, let the water cook off first.',
        'Turn down to medium-low. Cook the shallot, onion and carrot in the same pan for about 10 minutes, until soft and sweet.',
        'Stir in the chili, garlic, flour, tomato purée and ketchup for 2 minutes.',
        'Return the beef and its juices. Add the 450ml of hot stock, scraping the bottom, then the soy sauce, mushroom powder and herbs. Simmer uncovered for 30 to 35 minutes, stirring now and then, until there\'s no pink left in the meat.',
        'It\'s thick enough when a spoon dragged through leaves a gap that closes slowly. Too runny and the mash will sink, so keep simmering. Stir in the peas for the last 2 minutes, season and take out the herbs.',
      ],
    },
    {
      heading: 'The mash',
      items: [
        'While the filling simmers, put the potatoes in cold salted water, bring to the boil and cook for 15 to 18 minutes, until a knife slides in easily.',
        'Drain and leave in the colander for a couple of minutes to steam dry, so the mash is fluffy, not wet. Mash with the butter, then add the warm milk a little at a time. Season, and stop once it\'s smooth, or it turns gluey.',
      ],
    },
    {
      heading: 'Bake',
      items: [
        'Heat the oven to 200°C fan (220°C conventional).',
        'Spoon the filling into an ovenproof dish. Add the mash in spoonfuls, starting at the edges, then join them up. Rough up the top with a fork, as the ridges are what go crisp, and scatter over the mozzarella.',
        'Bake for 25 minutes, until bubbling at the edges. Then grill for about 5 minutes, watching closely, until the ridges are deep golden and crisp. Rest for 5 minutes.',
      ],
    },
  ],

  nutrition: { calories: 785, protein: 45, carbs: 52, fat: 38 },
  flavorProfile: { sweet: 1, salty: 3, sour: 1, bitter: 0, umami: 4, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Rich beef in a glossy gravy, under golden mash with crisp, cheesy ridges.',
  description:
    'My main tip for cottage pie is to make sure it goes back in the oven, so the potato is fluffy but has some crispiness too. The beef gets a splash of soy, a little ketchup and a spoonful of mushroom seasoning for a deep, savoury gravy, and one green chili for warmth. It feeds two hungry people, or three with greens on the side.',
  attribution: 'A Nieves\'s Kitchen take on the British cottage pie',

  headnoteIngredients:
    'Mince with 10 to 15% fat stays juicy, and leaner mince can turn dry. Small boiling potatoes are fine, but a floury one like Maris Piper makes fluffier mash.',
  headnoteInstructions:
    'Two things matter most: brown the mince properly, and simmer the filling until it\'s thick enough to hold up the mash.',

  equipment: [
    'An ovenproof dish of about 1.5 litres, roughly 20cm square.',
  ],

  tips: [
    'If you have time, let the filling cool for 10 minutes before adding the mash. It spreads more easily and doesn\'t sink.',
    'Warm the milk first. Cold milk cools the potatoes and makes them gluey.',
    'To make it ahead, assemble, cool, cover and chill for up to a day. Bake from cold for about 40 minutes, until piping hot in the middle, then grill.',
  ],

  notes: [
    'Stock cube: check it\'s halal, as some contain non-halal fat or flavourings.',
    'Soy sauce: naturally brewed ones can carry traces of alcohol, so choose a halal-certified one if that matters to you.',
    'Mozzarella: look for vegetarian rennet or halal certified. Mature Cheddar works just as well.',
  ],

  variations: [
    'Shepherd\'s pie. Swap the beef for halal lamb mince and the rosemary for thyme.',
    'Sweeter mash. Mash a parsnip or some swede in with the potatoes.',
  ],

  storage:
    'Keeps covered in the fridge for up to 3 days. Reheat at 180°C for about 25 minutes, until piping hot. Freeze for up to 3 months and thaw overnight in the fridge first.',

  dropcap: true,

  image: '/recipes/beef-cottage-pie-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/beef-cottage-pie-filling.webp',
      caption: 'The filling, simmered down until thick and glossy',
      width: 1536,
      height: 1530,
    },
    {
      url: '/recipes/beef-cottage-pie-mash.webp',
      caption: 'Mash spread to the edges and roughed up with a fork, before the mozzarella goes on',
      width: 1536,
      height: 1024,
    },
  ],
};

export default recipe;

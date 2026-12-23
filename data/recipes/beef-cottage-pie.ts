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
        { name: 'green chilli, finely chopped', amount: 1, unit: '' },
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
        'Stir the bicarbonate of soda into 1 tbsp of water, then work it through the mince with your hands and leave it for 5 minutes. It helps the mince brown faster and stay juicy. Keep to the ¼ tsp: more makes the meat taste soapy.',
        'Heat the oil in a wide pan over medium-high heat and brown the mince in two batches, pressing it flat and leaving it alone long enough to catch and colour before you break it up. Crowding the pan steams the meat grey instead of browning it. Lift each batch out onto a plate.',
        'Turn the heat down to medium-low. Add the shallot, onion and carrot to the fat left in the pan and cook gently for about 10 minutes, stirring now and then, until soft and sweet.',
        'Add the green chilli, garlic, flour, tomato purée and ketchup and stir for 2 minutes, so the flour cooks out and the purée darkens a little.',
        'Tip the beef back in with its juices, then pour in the 450ml of hot stock, scraping up anything stuck to the bottom. Add the soy sauce, mushroom powder and rosemary (and bay and thyme, if using). Simmer uncovered for 30 to 35 minutes, stirring now and then, until thick and glossy rather than soupy. Stir in the peas for the last 2 minutes. Taste and season with salt and pepper, and fish out the herbs.',
      ],
    },
    {
      heading: 'The mash',
      items: [
        'While the filling simmers, put the potatoes in a pan of cold salted water, bring to the boil and cook for 15 to 18 minutes, until a knife slides in with no resistance.',
        'Drain them well and leave them in the colander for a couple of minutes to steam dry. Mash with the butter, then add the warm milk a little at a time until soft but not loose. Season well. Stop as soon as it is smooth: overworked potatoes turn gluey.',
      ],
    },
    {
      heading: 'Bake',
      items: [
        'Heat the oven to 200°C fan (220°C conventional).',
        'Spoon the filling into an ovenproof dish and spread the mash over it, starting at the edges so it seals in the filling. Rough up the surface with a fork, since every ridge turns crisp and golden, then scatter the mozzarella over.',
        'Bake for 25 minutes, then switch to the grill at the same temperature for about 5 minutes more, until deeply golden and bubbling at the edges. Watch it under the grill, as it goes from golden to burnt quickly. Let it rest for 5 minutes before serving.',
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
    'A rich, glossy beef filling under a crust of fork-ridged mash and melted mozzarella, browned until it bubbles at the edges.',
  description:
    'The cottage pie is the beef cousin of the shepherd\'s pie, a British family supper built from mince and mash. This one is cooked for two hungry people, or three with greens on the side. The filling gets more savoury depth than most, from a splash of soy, a spoonful of mushroom seasoning and a little ketchup for sweetness, while a green chilli adds a quiet warmth. The mash is kept simple and roughed up with a fork, then finished with mozzarella and a few minutes under the grill.',
  attribution: 'A Nieves\'s Kitchen take on the British cottage pie',

  headnoteIngredients:
    'Mince with 10 to 15% fat browns well and stays juicy; leaner mince can turn dry. Soy sauce and mushroom seasoning powder are the quiet backbone of the filling, doing the deep, savoury work that a long braise would otherwise do. Small boiling potatoes are fine for the mash, though a floury potato like Maris Piper makes it fluffier.',
  headnoteInstructions:
    'Brown the mince properly in batches before anything else, because that colour is most of the flavour. Then let the filling simmer down until it is thick, so the mash sits on top rather than sinking in. The potatoes boil while the filling simmers, so it all comes together in about an hour and a half.',

  equipment: [
    'An ovenproof dish of about 1.5 litres, roughly 20cm square or a similar oval. Any deep baking dish of that size works.',
  ],

  tips: [
    'Let the filling cool for 10 minutes before you top it, if you have time: the mash spreads more easily and does not sink.',
    'Warm the milk before adding it to the mash. Cold milk cools the potatoes and makes them gluey.',
    'Make it ahead: assemble the pie, cool it, cover and chill for up to a day. Bake from cold for about 40 minutes before the grill.',
  ],

  notes: [
    'Stock cube: check it is halal, as some beef cubes contain non-halal fat or flavourings.',
    'Soy sauce: naturally brewed soy sauce can carry traces of alcohol from fermentation, so choose a halal-certified one if that matters to you.',
    'Mozzarella: look for one made with vegetarian (microbial) rennet, or halal certified. Mature Cheddar works just as well.',
  ],

  variations: [
    'For a classic shepherd\'s pie, swap the beef for halal lamb mince and the rosemary for thyme.',
    'Mash a parsnip or some swede in with the potatoes for a sweeter, earthier top.',
  ],

  storage:
    'Keep leftovers covered in the fridge for up to 3 days, and reheat in a 180°C oven for about 25 minutes until piping hot. The baked pie, or portions of it, freeze well for up to 3 months; thaw overnight in the fridge before reheating.',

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

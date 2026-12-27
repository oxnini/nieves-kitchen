// data/recipes/halal-full-english.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Halal Full English',
  country: 'United Kingdom',
  featuredIngredients: ['eggs'],
  category: 'main',
  difficulty: 'Medium',
  servings: 2,
  time: { active: 40, total: 50 },
  yield: 'Serves 2, two eggs and three rashers each',
  tags: ['comfort food', 'weekend feast', 'high-protein'],

  region: 'Western Europe',
  coordinates: { lat: 51.5074, lng: -0.1278 },

  ingredients: [
    {
      heading: 'Air fryer hash browns',
      items: [
        { name: 'floury potatoes, such as Maris Piper or King Edward, peeled', amount: 300, unit: 'g', note: 1 },
        { name: 'neutral oil (2 tbsp if you pan-fry them instead)', amount: 2, unit: 'tsp' },
        { name: 'fine salt', amount: 0.5, unit: 'tsp' },
        { name: 'onion granules (optional)', amount: 0.25, unit: 'tsp' },
        { name: 'black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The fry-up',
      items: [
        { name: 'halal turkey rashers', amount: 6, unit: '', note: 2 },
        { name: 'halal beef sausages, one each (optional)', amount: 2, unit: '', note: 3 },
        { name: 'or halal sujuk in place of the sausages, sliced into 5mm rounds (optional)', amount: 80, unit: 'g' },
        { name: 'chestnut mushrooms, halved, or quartered if large', amount: 200, unit: 'g' },
        { name: 'ripe tomatoes, halved', amount: 2, unit: '' },
        { name: 'baked beans, one small tin', amount: 200, unit: 'g' },
        { name: 'butter, for the mushrooms', amount: 5, unit: 'g' },
        { name: 'neutral oil, for the tomatoes and rashers', amount: 1, unit: 'tsp' },
        { name: 'salt and black pepper', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Eggs and toast',
      items: [
        { name: 'eggs', amount: 4, unit: '' },
        { name: 'butter, for the eggs', amount: 5, unit: 'g' },
        { name: 'thick slices of bread, white or wholemeal', amount: 2, unit: '', note: 4 },
        { name: 'ketchup or brown sauce, to serve', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'The running order',
      items: [
        'Read this first. The oven does the tomatoes, and sausages if you\'re having them, while the air fryer does the hash browns. Meanwhile, one large frying pan does the mushrooms, then the rashers.',
        'Then the oven turns down low to keep everything warm while the beans heat. Eggs and toast go last, because they won\'t wait. It takes about 50 minutes in all.',
      ],
    },
    {
      heading: 'Oven on, potatoes grated',
      items: [
        'Heat the oven to 200°C (180°C fan) with a roasting tin inside. Do this even without sausages, because the tomatoes roast in it too.',
        'Coarsely grate the potatoes into a bowl of cold water. Swish them around until the water turns cloudy, then drain. This stops the strands gluing together.',
        'Pile the potato into a clean tea towel, gather the corners and twist hard over the sink until no more water drips out. Loosen it, then twist again. It should feel dry, fluffy and noticeably lighter.',
        'Heat the air fryer to 200°C. Just before cooking, toss the potato with the 2 teaspoons of oil, salt, onion granules if using and a good grind of pepper. Pan-frying instead? Leave the oil out here.',
      ],
    },
    {
      heading: 'Oven and air fryer, side by side',
      items: [
        'Having sausages? Roast them in the hot tin for 25 minutes, turning halfway, until browned all over. Cut into the fattest one: it should be steaming hot with no pink and clear juices, or 75°C on a thermometer.',
        'Meanwhile, spread the potato loosely in the air fryer basket, no more than about 3cm deep. Cook at 200°C for 20 to 25 minutes, shaking every 5 minutes, until deep golden and crisp with a few darker edges.',
        'Small basket? Cook two batches. Start the first as soon as it\'s seasoned, and put any sausages in with the second. Tip the first batch back on top for the last 3 minutes to crisp up again.',
        'No air fryer? Once any sausages are in, heat 2 tablespoons of oil in the large frying pan over medium-high heat. Press the potato into an even layer about 1cm thick and leave for 6 to 8 minutes, until deep golden underneath.',
        'Cut the pan-fried potato into quarters, flip each one and cook for another 5 to 6 minutes. Slide onto a baking tray, keep it in the oven, and wipe out the pan.',
        'When the sausages have had 10 minutes, add the tomato halves to the tin, cut side up. Brush with half the oil, season, and roast for 15 minutes, until soft and starting to collapse.',
        'No sausages? Put the tomatoes in 10 minutes after the hash browns start.',
      ],
    },
    {
      heading: 'One frying pan, one thing at a time',
      items: [
        'When the tomatoes go in, or once the pan is free, melt the 5g of butter for the mushrooms over medium-high heat until it foams. Add the mushrooms cut side down and leave alone for 3 minutes, until browned underneath.',
        'Toss and cook for another 3 to 4 minutes, until golden and any liquid has gone. Salt them only now, then tip into an ovenproof dish.',
        'Put the pan back over medium heat with the rest of the oil. If using sujuk, fry it first for about 1 minute a side, until the edges curl and it\'s steaming hot. Lift it onto the mushrooms, leaving its fat behind.',
        'Fry the rashers for 2 to 3 minutes a side, in two batches if they won\'t lie flat, until cooked through, browned and crisp at the edges. Add them to the mushroom dish and take the pan off the heat.',
        'Take the roasting tin out and turn the oven down to 100°C (80°C fan), leaving the door open for a minute. Put the tin back with the mushroom dish, and two plates to warm.',
        'When the hash browns are ready, spread them on a baking tray and add them to the oven, uncovered. Covered, they go soft.',
        'Warm the beans in a small pan over low heat for about 5 minutes, stirring now and then, until just bubbling at the edges. Boiled hard, they thicken and catch.',
      ],
    },
    {
      heading: 'Last, the eggs and toast',
      items: [
        'While the beans warm, melt the 5g of butter for the eggs in the frying pan over low heat. Sujuk fat can stand in for some of it. Crack in the eggs before it foams, two at a time if it\'s crowded.',
        'Cover and cook for 3 to 4 minutes, until the whites are completely set and the yolks still wobble. Season with a pinch of salt and pepper.',
        'Toast the bread as the eggs go in. It needs no butter, because the yolk and the bean sauce do that job.',
        'Divide everything from the oven between the warm plates, spoon on the beans and set the eggs on top. Add the toast, and ketchup or brown sauce, and eat straight away.',
      ],
    },
  ],

  nutrition: { calories: 785, protein: 47, carbs: 67, fat: 37 },
  flavorProfile: { sweet: 2, salty: 4, sour: 1, bitter: 0, umami: 4, spicy: 0 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Crunchy hash brown strands, crisp turkey rashers, buttery mushrooms and two runny eggs, all on the plate hot at the same moment.',
  description:
    'This is the halal full English, with turkey rashers in place of pork bacon. I don\'t usually do sausages, but add a halal beef one each if you like. A few slices of sujuk are good too, and leave the best fat there is for frying an egg. I grate my own hash browns, wring them out in a tea towel and let them crisp into a loose, crunchy pile.',
  attribution: 'A Nieves\'s Kitchen take on the British fry-up',

  headnoteIngredients:
    'Buy halal-certified rashers, and sausages or sujuk if you\'re having them. Black pudding is left off the plate.',
  headnoteInstructions:
    'Everything here is easy. The only skill is the order. Allow about 10 minutes to grate and squeeze the potatoes while the oven heats. After that, it\'s mostly you and one frying pan.',

  equipment: [
    'An air fryer for the hash browns. A large frying pan does them well too, and the method covers both.',
  ],

  tips: [
    'Squeeze the potato harder than feels necessary. Any water left in turns to steam, and steamed potato never crisps.',
    'Mushrooms moved too early or salted too soon let out their water and stew instead of browning.',
    'Keep turkey rashers at medium heat. They have almost no fat, so on a high flame they go leathery.',
    'A lid on the eggs is the easiest way to a set white and a runny yolk, with no flipping and no basting.',
    'To get ahead, grate the potatoes the night before and keep them covered in cold water in the fridge. Drain and squeeze in the morning.',
    'The nutrition includes one sausage each. Sujuk comes out about the same, and it\'s lower without either.',
  ],

  notes: [
    'Potatoes: waxy ones turn rubbery. Short on time? Air fry frozen hash brown patties at 200°C for 12 to 15 minutes, turned once.',
    'Rashers: halal beef ones work too, and don\'t need the oil. Vegetarian? Fry thick slices of halloumi for 1 to 2 minutes a side (check for vegetarian rennet).',
    'Sausages: buy halal-certified, since even a beef sausage can be in a pork casing. For sujuk, follow the packet if it asks for longer cooking.',
    'Gluten-free: use gluten-free bread and check the sausages, since many contain rusk. The hash browns are already gluten-free.',
  ],

  variations: [
    'Scrambled eggs: stir four beaten eggs and a pinch of salt in the butter over low heat for 3 to 4 minutes. Take them off while still a little wet.',
    'Poached eggs: simmer in water with a splash of vinegar for 2 to 3 minutes, until the whites are set and the yolks runny.',
    'Livelier beans and eggs: stir butter, black pepper and a dash of Worcestershire sauce (check the label) into the beans, or spoon chili oil over the eggs.',
    'Bubble and squeak: swap the hash browns for leftover mash and cabbage or sprouts, pressed flat in a hot buttered pan for about 5 minutes a side.',
  ],

  storage:
    'Best the moment it\'s plated. Leftover hash browns keep 2 days in the fridge and crisp up in the air fryer at 200°C for 3 to 4 minutes, until steaming hot.',

  dropcap: true,

  image: '/recipes/halal-full-english-hero-2.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/halal-full-english-plate-2.webp',
      caption: 'Another morning\'s plate: rashers, roasted cherry tomatoes, mushrooms browned hard, beans and two fried eggs',
      width: 1233,
      height: 1275,
    },
  ],
};

export default recipe;

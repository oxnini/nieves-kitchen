// data/recipes/gochujang-beef-meatballs.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Gochujang Beef Meatballs',
  country: 'South Korea',
  category: 'main',
  difficulty: 'Medium',
  servings: 4,
  time: { active: 35, total: 45 },
  yield: 'Serves 4, sixteen meatballs, four each',
  tags: ['high-protein', 'comfort food', 'meal-prep friendly'],

  region: 'East Asia',
  coordinates: { lat: 37.5665, lng: 126.978 },
  influences: ['South Korea', 'China'],
  featuredIngredients: ['beef', 'honey'],

  ingredients: [
    {
      heading: 'Meatballs',
      items: [
        { name: 'beef mince, 12% fat', amount: 500, unit: 'g' },
        { name: 'panko breadcrumbs', amount: 45, unit: 'g', note: 1 },
        { name: 'milk', amount: 2, unit: 'tbsp', note: 1 },
        { name: 'large egg', amount: 1, unit: '' },
        { name: 'garlic cloves, grated', amount: 2, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'spring onions, whites finely chopped, greens saved for the peas', amount: 3, unit: '' },
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'oyster sauce', amount: 0.5, unit: 'tbsp', note: 3 },
        { name: 'gochujang', amount: 0.5, unit: 'tbsp', note: 4 },
        { name: 'salt', amount: 1, unit: 'tsp' },
        { name: 'white pepper', amount: 0.5, unit: 'tsp' },
        { name: 'neutral oil, for the first batch only', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'Glaze',
      items: [
        { name: 'light soy sauce', amount: 80, unit: 'ml', note: 2 },
        { name: 'water', amount: 80, unit: 'ml' },
        { name: 'gochujang', amount: 1, unit: 'tbsp', note: 4 },
        { name: 'honey', amount: 1, unit: 'tbsp', note: 5 },
        { name: 'white sugar', amount: 2, unit: 'tsp' },
        { name: 'oyster sauce', amount: 1, unit: 'tbsp', note: 3 },
        { name: 'garlic cloves, grated', amount: 3, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tbsp' },
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'rice vinegar', amount: 1, unit: 'tsp' },
        { name: 'cornflour, mixed with 1 tbsp cold water', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'Rice',
      items: [
        { name: 'jasmine rice', amount: 270, unit: 'ml', note: 6 },
        { name: 'water', amount: 270, unit: 'ml' },
        { name: 'salt', amount: 0.5, unit: 'tsp' },
      ],
    },
    {
      heading: 'Stir-fried peas',
      items: [
        { name: 'neutral oil', amount: 2, unit: 'tsp' },
        { name: 'garlic cloves, sliced thin', amount: 2, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'dried chili flakes', amount: 0.25, unit: 'tsp' },
        { name: 'frozen peas', amount: 400, unit: 'g' },
        { name: 'light soy sauce', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'rice vinegar', amount: 0.5, unit: 'tsp' },
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'sesame seeds, to finish (optional)', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Get everything ready',
      items: [
        'Stir the panko into the milk and leave it for 5 minutes to soften. This keeps the meatballs tender rather than bouncy.',
        'Add the mince, egg, garlic, ginger, spring onion whites, soy, oyster sauce, gochujang, salt and pepper. Mix with your hands only until it holds together.',
        'Wet your hands and roll into 16 balls, about the size of a golf ball. To keep them even, halve the mix, halve it again, then roll each quarter into four.',
        'Whisk the glaze ingredients except the cornflour in a jug until the gochujang has no lumps. Mix the cornflour with its tablespoon of cold water separately and leave it by the hob.',
        'Slice the garlic for the peas and put it in a small bowl with the ginger and chili flakes. Keep the spring onion greens next to it.',
        'Rinse the rice until the water runs clear, but don\'t soak it. Drain it properly, because leftover water throws the ratio off.',
      ],
    },
    {
      heading: 'The rice',
      items: [
        'Put the rice, water and salt in the pressure cooker and level the surface. Lock the lid and run the rice programme for 4 minutes.',
        'Start the meatballs now. The cooker takes 10 to 20 minutes to come up to pressure before its countdown even begins.',
        'When it beeps, cancel keep-warm and leave it alone for about 10 minutes, until all the pressure has dropped by itself. Don\'t vent it.',
      ],
    },
    {
      heading: 'The meatballs',
      items: [
        'Heat the teaspoon of oil in a nonstick pan over medium-high heat. Fry the meatballs in two batches, so they brown rather than steam. The second batch needs no oil, because the first leaves plenty of fat behind.',
        'Leave them alone until they release and colour, then turn. Give them about 2 minutes a side, turning 3 or 4 times, for 8 to 10 minutes in total. They\'re done when every side is browned and there\'s no pink inside.',
        'Lift them out and pour off the fat. Pour the glaze into the hot pan, scrape up the browned bits and stir in the cornflour mix.',
        'Turn the heat off the moment it bubbles. The pan is hot enough to finish the job, and a few seconds more would dry it out. Toss the meatballs through until glossy and sticky.',
      ],
    },
    {
      heading: 'The peas, and the plate',
      items: [
        'Get the oil hot in a wok over high heat. Add the garlic, ginger and chili flakes and keep them moving for 20 seconds, because garlic burns fast.',
        'Add the peas straight from the freezer and toss hard for 2 to 3 minutes, until they\'ve thawed and coloured lightly, and any water has steamed off.',
        'Pour the soy round the edge of the wok so it sizzles. Off the heat, add the rice vinegar, sesame oil, sesame seeds and spring onion greens. The vinegar stays sharper that way.',
        'Fluff the rice with a fork straight away. Spoon it into bowls, top with the meatballs and glaze, and put the peas alongside.',
      ],
    },
  ],

  nutrition: { calories: 640, protein: 36, carbs: 78, fat: 19 },
  flavorProfile: { sweet: 3, salty: 4, sour: 1, bitter: 0, umami: 4, spicy: 2 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Sticky gochujang meatballs over jasmine rice, with garlic and ginger peas sharp enough to cut through the sweetness.',
  description:
    'These are some of the best meatballs I have ever made. The gochujang goes into the mince as well as the glaze, so the meat has its own flavour instead of leaving it all on the outside. The glaze is sticky, full of garlic and ginger, and sweet enough that you keep going back for one more. You get four each, and they\'re properly generous.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteIngredients:
    'Buy mince with 12 to 15% fat, because it does most of its own frying. Honey gives the glaze more body than sugar would, so it coats well with less sweetener.',
  headnoteInstructions:
    'Do all the prep before the rice goes on. After that the rice, meatballs and peas overlap, and there\'s no gap to chop in.',

  equipment: [
    'An electric pressure cooker, which does the rice unattended while the meatballs brown. Any rice method you already trust works too.',
    'A wok or a wide sauté pan, so the peas fry over high heat instead of stewing.',
  ],

  tips: [
    'I go by eye more than the clock. Once every side is nicely browned, they\'re usually cooked through. Cut one open to be sure.',
    'The glaze keeps thickening off the heat. Slightly loose in the pan is exactly right on the plate.',
    'The salt in the meatballs is there to stand up to plain rice. Use three quarters of a teaspoon if you\'re watching sodium.',
    'For more veg, stir-fry tenderstem broccoli or green beans the same way as the peas, for 4 to 5 minutes instead of 3.',
    'For a richer version, use 15% mince, 2 tablespoons of frying oil, two rice cups and less veg. That\'s about 830 kcal a serving.',
  ],

  notes: [
    'Panko and milk: any dry breadcrumbs work, soaked the same way. For dairy-free, soak them in water instead.',
    'Soy sauce: check the label, since some contain alcohol.',
    'Oyster sauce: check this label too. If you have none, use a little extra soy and a pinch of sugar. You lose some body, but not much.',
    'Gochujang: some brands add alcohol, so check the label. In the glaze, 2 teaspoons of sriracha plus half a teaspoon of miso gets close, without the same depth.',
    'Honey: use 1½ tablespoons of soft brown sugar, packed, if you have none. The glaze takes a little longer to thicken and has slightly less body.',
    'Rice: for basmati, cook for 6 minutes rather than 4, with a touch more water.',
  ],

  variations: [
    'Cucumber pickle instead of the peas, and honestly it cuts the sweet glaze better than anything cooked does. Halve a cucumber lengthways, scrape out the seeds and slice it thin. Toss with 2 tablespoons of rice vinegar, half a teaspoon of salt, half a teaspoon of sugar and a pinch of chili flakes, then leave it for 20 minutes while everything else cooks and drain off the liquid it draws out.',
    'With chicken thigh mince: add a tablespoon of neutral oil to the pan, since it gives off far less fat.',
    'With five spice: a quarter teaspoon in the meatball mix takes it towards China. Good, but a different dish.',
    'Hotter: add an extra teaspoon of gochujang to the glaze, or a pinch of gochugaru over the finished plate.',
  ],

  storage:
    'Meatballs keep 3 days in the fridge. Chill the rice within an hour and eat within a day. Reheat once, with a splash of water, until steaming hot. The meatballs freeze well, glazed or unglazed.',

  dropcap: true,

  image: '/recipes/gochujang-beef-meatballs-hero-2.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/gochujang-beef-meatballs-glaze.webp',
      caption: 'Off the heat at the first bubble, tossed through until glossy and sticky',
      width: 1050,
      height: 1400,
    },
  ],
};

export default recipe;

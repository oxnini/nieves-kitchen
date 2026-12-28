// data/recipes/chicken-katsu.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Chicken Katsu Curry',
  country: 'Japan',
  featuredIngredients: ['chicken'],
  category: 'main',
  difficulty: 'Medium',
  servings: 2,
  time: { active: 50, total: 65 },
  yield: 'Serves 2, one cutlet each with curry and rice',
  tags: ['high-protein', 'comfort food'],

  // Tokyo, where the yoshoku cutlet became katsu.
  region: 'East Asia',
  coordinates: { lat: 35.67, lng: 139.77 },

  ingredients: [
    {
      heading: 'The chicken',
      items: [
        { name: 'skinless chicken breasts, about 150g each', amount: 2, unit: '', note: 1 },
        { name: 'fine salt', amount: 0.5, unit: 'tsp' },
        { name: 'ground white or black pepper', amount: 0.25, unit: 'tsp' },
      ],
    },
    {
      heading: 'The crumb',
      items: [
        { name: 'plain flour', amount: 30, unit: 'g' },
        { name: 'large egg', amount: 1, unit: '' },
        { name: 'water, for the egg', amount: 1, unit: 'tbsp' },
        { name: 'panko breadcrumbs', amount: 60, unit: 'g', note: 2 },
      ],
    },
    {
      heading: 'To cook',
      items: [
        { name: 'neutral oil, for shallow frying', amount: 450, unit: 'ml' },
        { name: 'or, for the air fryer: neutral oil, to toast the panko', amount: 1, unit: 'tbsp' },
        { name: 'and, for the air fryer: oil spray', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Curry sauce',
      items: [
        { name: 'neutral oil', amount: 1, unit: 'tsp' },
        { name: 'onion, thinly sliced', amount: 1, unit: '' },
        { name: 'small carrot, coarsely grated', amount: 1, unit: '' },
        { name: 'garlic clove, grated', amount: 1, unit: '' },
        { name: 'fresh ginger, grated', amount: 1, unit: 'tsp' },
        { name: 'water', amount: 350, unit: 'ml' },
        { name: 'Japanese curry roux', amount: 40, unit: 'g', note: 3 },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'short-grain (sushi) rice', amount: 120, unit: 'g', note: 4 },
        { name: 'water, for the rice', amount: 160, unit: 'ml' },
        { name: 'white or pointed cabbage, finely shredded', amount: 100, unit: 'g' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Before you start',
      items: [
        'Get the rice on first. Rinse it in a sieve until the water runs almost clear, then put it in a small lidded pan with the 160ml of water. Bring to the boil over medium-high heat.',
        'Cover, turn the heat to its lowest and cook for 12 minutes. Take it off the heat and leave it, lid on, for 10 minutes. It\'ll hold like that while you fry.',
        'Lay a chicken breast flat. Holding the knife level with the board, slice into the thick side, stop about 1cm short of the far edge, and open it out like a book.',
        'Cover with baking paper and pound with a rolling pin until it\'s an even 1.5cm all over, so the middle cooks as fast as the crumb browns. Repeat with the second breast.',
        'Season both sides with the salt and pepper and leave them on a plate while you make the curry.',
      ],
    },
    {
      heading: 'The curry sauce',
      items: [
        'Warm the teaspoon of oil in a medium saucepan over medium heat. Cook the onion for 8 to 10 minutes, stirring now and then, until soft and golden. Add a splash of water if it starts to catch.',
        'Stir in the carrot, garlic and ginger and cook for 2 minutes. Pour in the 350ml of water, bring it to the boil and simmer for 5 minutes.',
        'Take the pan off the heat, break in the curry roux and stir until it melts, so it doesn\'t clump. Put it back on low heat and simmer, stirring, for 5 minutes, until it coats the back of a spoon.',
        'Too thick? Loosen it with a splash of water. Keep it warm on the lowest heat, and put the shredded cabbage in a bowl of iced water to crisp up.',
      ],
    },
    {
      heading: 'The crumb',
      items: [
        'Air fryer only: warm the tablespoon of oil in a frying pan over medium heat, add the panko and stir for 3 to 5 minutes, until most of it is light golden. Tip straight onto a plate to cool.',
        'Set out three shallow dishes: the flour, the egg beaten with the tablespoon of water, and the panko. Pat the chicken dry with kitchen paper.',
        'One at a time, turn the cutlets in the flour and shake off all the excess, or it goes gluey. Dip in the egg, let it drip, then press firmly into the panko on both sides and round the edges.',
        'Leave the coated cutlets on a plate for 10 minutes. Don\'t skip this: it\'s what stops the crumb sliding off later.',
      ],
    },
    {
      heading: 'Fry in the pan',
      items: [
        'While the cutlets rest, pour the oil into a large, heavy frying pan, about 1cm deep. Heat it over medium heat to 170°C, about 5 minutes. Never leave hot oil unattended.',
        'No thermometer? Drop in a pinch of panko. It should sizzle at once and turn golden in about 30 seconds.',
        'Lay the cutlets in, away from you, one at a time if there isn\'t space between them. Fry for 3 to 4 minutes without moving them, until deep golden underneath.',
        'Turn once and fry the second side for 3 to 4 minutes. If the crumb darkens too fast, turn the heat down a notch.',
        'The thickest part should read 74°C, or be white all the way through with clear juices. Not there yet? Give each side another 1 to 2 minutes on medium-low. Rest on a wire rack for 3 minutes.',
      ],
    },
    {
      heading: 'Or cook them in the air fryer',
      items: [
        'Heat the air fryer to 200°C for 3 to 5 minutes while the cutlets rest. Spray the basket with oil, lay in the toasted-crumb cutlets with space between, and spray the tops so no dry crumb shows.',
        'Air fry for 6 to 7 minutes. Turn, spray the new top side and cook for another 6 to 8 minutes, until deep golden and 74°C in the thickest part.',
        'If the crumb is getting dark before the middle is done, drop to 180°C for the last few minutes. Rest them on a rack for 3 minutes.',
      ],
    },
    {
      heading: 'To the plate',
      items: [
        'Cut each cutlet into strips about 2cm wide, pressing straight down in one firm stroke so the crumb stays on. Drain the cabbage and pat it dry.',
        'Fluff the rice and pile it onto plates with the katsu and cabbage. Spoon the curry over the rice, beside the katsu, so the crumb stays crisp. Eat straight away.',
      ],
    },
  ],

  nutrition: { calories: 785, protein: 47, carbs: 93, fat: 25 },
  flavorProfile: { sweet: 2, salty: 3, sour: 0, bitter: 0, umami: 3, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Chicken pounded flat, pressed into panko and fried until it crackles, with rice and a pool of glossy, gently spiced curry.',
  description:
    'Katsu curry is Japanese comfort food: a golden cutlet, rice and a thick sauce that\'s more sweet and savoury than hot. I usually cook mine in the air fryer, because it\'s easier and healthier. The trick is mixing some oil into the panko, then really spraying it down, so you still get that satisfying deep-fried feel. If you\'d rather use a pan, that\'s written out too.',
  attribution: 'A Nieves\'s Kitchen take on Japanese katsu curry',

  headnoteIngredients:
    'Go for panko with big, airy flakes. The roux comes mild, medium or hot, in supermarkets and Asian shops. Pointed cabbage shreds finer and tastes sweeter than white, but either works.',
  headnoteInstructions:
    'Rice first, then curry, then chicken, because the sauce is happy to wait. Pick the pan or the air fryer before you start crumbing.',

  equipment: [
    'A wire rack over a tray, for resting. A plate will do, but skip the kitchen paper, which traps steam and softens the bottom.',
    'A cooking thermometer, for the oil and the chicken. Without one, use the signs in the method.',
  ],

  tips: [
    'I don\'t have a hard rule about where the curry goes, but I keep the katsu off anything too hot, or it goes soggy.',
    'Oil that\'s too hot burns the panko before the middle is cooked. Too cool, and the crumb drinks it up and turns greasy.',
    'Completely optional: if you think of it the night before, salt the chicken then and keep it in the fridge. It should come out juicier.',
    'Also optional: whisk half a tablespoon of neutral oil into the egg. It should help the crumb cling, though I haven\'t tried it yet.',
    'Freeze coated, uncooked cutlets flat on a tray, then bag them, for up to a month. Thaw overnight in the fridge and cook as normal.',
  ],

  notes: [
    'Chicken: 4 boneless, skinless thighs are juicier and harder to overcook. Pound them even. Allow about 3 minutes a side, still to 74°C. Adds about 60 kcal a plate.',
    'Panko: day-old white bread, crusts off, blitzed into coarse crumbs, works too. It browns faster and is less crunchy, so watch the heat.',
    'Curry roux: choose a halal-certified one, and check for milk if you avoid it. 40g is 2 to 3 squares. Follow your pack\'s water amount. No roux? There\'s a sauce from scratch under variations.',
    'Rice: hungrier? Cook 75g each with 200ml water, about 55 kcal more a plate. Jasmine or basmati are fine too.',
  ],

  variations: [
    'Curry sauce from scratch, no roux: cook the onion, carrot, garlic and ginger as above in 1 tbsp oil, then stir in 2 tbsp plain flour, 1 tbsp mild curry powder and 1 tsp garam masala for 1 minute. Whisk in 400ml hot stock made with 1 halal stock cube (check the label), a splash at a time, then add 1 tsp honey and 1 tsp soy sauce. Simmer gently for 10 to 15 minutes, until it coats the back of a spoon.',
    'Tonkatsu sauce instead of curry: 3 tbsp ketchup, 2 tbsp Worcestershire sauce, 1 tbsp oyster sauce, 1 tsp honey, 1 tsp soy sauce. Check the labels. Serve with lemon.',
    'Katsu sando: pound to 1cm and check for 74°C after 2 to 3 minutes a side. Sandwich in soft white bread with mayonnaise, tonkatsu sauce and cabbage. Press 5 minutes.',
    'Double crumb, for a thicker, crunchier crust: dip the coated cutlets in egg and panko again. You\'ll need a second egg and about 30g more panko.',
  ],

  storage:
    'Katsu keeps 2 days in the fridge, sauce 3 days (3 months frozen). Reheat until piping hot, the katsu in an air fryer (180°C, 4 to 5 minutes) or oven (200°C, 180°C fan, 10 minutes).',

  dropcap: true,

  image: '/recipes/chicken-katsu-hero.webp',
  imageIsStock: false,
};

export default recipe;

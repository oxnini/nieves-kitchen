// data/recipes/honey-garlic-chicken-stir-fry.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Honey Garlic Chicken Stir-Fry',
  country: 'China',
  featuredIngredients: ['chicken', 'garlic', 'honey'],
  category: 'main',
  difficulty: 'Easy',
  servings: 3,
  time: { active: 30, total: 40 },
  yield: 'Serves 3 with rice',
  tags: ['high-protein', 'comfort food'],

  region: 'East Asia',
  coordinates: { lat: 23.02, lng: 113.12 },

  ingredients: [
    {
      heading: 'The chicken',
      items: [
        { name: 'chicken breast, cut into 3cm chunks', amount: 500, unit: 'g', note: 1 },
        { name: 'light soy sauce', amount: 2, unit: 'tsp', note: 2 },
        { name: 'cold water', amount: 2, unit: 'tbsp' },
        { name: 'white pepper', amount: 0.25, unit: 'tsp' },
        { name: 'cornflour', amount: 40, unit: 'g' },
      ],
    },
    {
      heading: 'The sauce',
      items: [
        { name: 'runny honey', amount: 3, unit: 'tbsp' },
        { name: 'light soy sauce', amount: 2, unit: 'tbsp', note: 2 },
        { name: 'oyster sauce', amount: 1, unit: 'tbsp', note: 2 },
        { name: 'rice vinegar', amount: 1, unit: 'tbsp', note: 3 },
        { name: 'cornflour', amount: 1, unit: 'tsp' },
        { name: 'chili flakes', amount: 0.5, unit: 'tsp' },
        { name: 'water', amount: 4, unit: 'tbsp' },
      ],
    },
    {
      heading: 'The stir-fry',
      items: [
        { name: 'neutral oil', amount: 3, unit: 'tbsp' },
        { name: 'white onion, cut into 3cm chunks, layers separated', amount: 1, unit: '' },
        { name: 'baby corn, halved lengthways', amount: 125, unit: 'g' },
        { name: 'pepper, any colour, cut into 3cm pieces', amount: 0.5, unit: '' },
        { name: 'Tenderstem broccoli, thick stems halved lengthways', amount: 200, unit: 'g', note: 4 },
        { name: 'water, to steam the vegetables', amount: 2, unit: 'tbsp' },
        { name: 'garlic cloves, finely chopped', amount: 6, unit: '' },
        { name: 'fresh ginger, finely grated', amount: 1, unit: 'tbsp' },
        { name: 'spring onions, cut into 4cm lengths', amount: 4, unit: '' },
      ],
    },
    {
      heading: 'To finish',
      items: [
        { name: 'toasted sesame oil', amount: 1, unit: 'tsp' },
        { name: 'toasted sesame seeds', amount: 1, unit: 'tbsp' },
        { name: 'steamed jasmine rice, to serve', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Get everything ready',
      items: [
        'Put the chicken in a bowl with the 2 teaspoons of light soy, the 2 tablespoons of cold water and the white pepper, and massage it for about 30 seconds. Leave it for 15 minutes, until nearly all the liquid has soaked in. That extra water is what keeps breast meat juicy over a high heat.',
        'Put the rice on now, so it is ready when the stir-fry is.',
        'Stir all the sauce ingredients together in a small bowl until no lumps of cornflour are left. Cut the vegetables, and keep the garlic and ginger together in their own small bowl.',
      ],
    },
    {
      heading: 'Fry the chicken',
      items: [
        'When the pan is about to go on, and not before, pour off any liquid left in the chicken bowl, scatter over the 40g of cornflour and toss until every piece is coated and looks a little patchy and craggy. Those rough bits turn crisp and hold the sauce.',
        'Heat 2 tablespoons of the oil in a wok or wide frying pan over medium-high heat until it shimmers. Shake off any loose cornflour, then lay in half the chicken with space between the pieces. Leave it alone for 2 to 3 minutes, until the undersides are golden.',
        'Turn the pieces and cook for 2 minutes more, until golden on the other side and almost cooked through. Lift them onto a plate and fry the rest the same way, with a little more oil if the pan looks dry.',
      ],
    },
    {
      heading: 'The vegetables',
      items: [
        'Wipe out any burnt flour with kitchen paper held in tongs. Turn the heat up to high and add the last tablespoon of oil, then the onion, baby corn and pepper. Toss for 2 minutes, until they catch brown in places.',
        'Add the broccoli and the 2 tablespoons of water, cover with a lid or a baking tray and steam for 1 to 2 minutes, until the broccoli is bright green and the stems still have some bite. Uncover and let any water boil away.',
      ],
    },
    {
      heading: 'Garlic, then sauce',
      items: [
        'Turn the heat down to medium and push the vegetables to the sides. Drop the garlic and ginger into the middle and stir for 30 seconds, until they smell sweet and are only just turning pale gold. Brown garlic tastes bitter, and honey will not hide it.',
        'Stir the sauce again, pour it in and let it bubble for 30 seconds to 1 minute, until it turns glossy.',
        'Add the chicken with its juices and the spring onions, and toss for about 1 minute, until the sauce clings to everything. Cut the biggest piece in half to check: it should be white and juicy with no pink, or 74°C on a thermometer. If the sauce gets too sticky before then, add a splash of water.',
        'Take the pan off the heat and stir in the sesame oil. Taste it. If it is too sweet for you, a few drops more vinegar will fix it. Scatter over the sesame seeds and serve straight away with the rice.',
      ],
    },
  ],

  nutrition: { calories: 525, protein: 45, carbs: 42, fat: 20 },
  flavorProfile: { sweet: 3, salty: 3, sour: 1, bitter: 1, umami: 4, spicy: 1 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Juicy chicken in a thin, golden crust, charred greens and sweet corn, all caught in a glossy honey sauce with six cloves of garlic behind it.',
  description:
    'This is my quick dinner when I want something high in protein, with the veg and the chicken in one pan. It\'s sticky and garlicky, with a lot of green in it. It borrows from the Chinese takeaway: honey, soy and garlic, cooked down until they shine. The usual problem with honey garlic chicken is that it is only sweet, so this sauce has soy and oyster sauce to make it savoury, rice vinegar to keep it bright and a pinch of chili to warm it up.',
  attribution: 'A Nieves\'s Kitchen take on a Chinese takeaway favourite',

  headnoteIngredients:
    'Six cloves of garlic is the right number. They mellow in the pan, and the honey needs something to stand up to it. The vegetables are a guide, since the sauce is happy with most things. I put in whatever I have in the fridge, about 500g in all. Green beans, onions, bell pepper and broccoli all work well, and I love spring onions in it. Green beans go in with the onion, as they need a bit longer. The nutrition is for the stir-fry alone, without the rice.',
  headnoteInstructions:
    'The chicken needs 15 minutes with its soy and water, which is just enough time to put the rice on, mix the sauce and cut the vegetables. After that the cooking takes about 20 minutes and moves quickly, so have everything beside the hob before you start.',

  equipment: [
    'A wok or a wide frying pan, 28cm or more, so the chicken fries in one layer instead of steaming. In a smaller pan, fry it in three batches.',
  ],

  tips: [
    'Coat the chicken at the last minute. Cornflour left sitting on damp chicken turns to paste, and paste does not crisp.',
    'Leave the chicken alone once it is in the pan. It lets go by itself when the crust has set, and moving it early tears the coating off.',
    'Take the chicken out just before it is done. It finishes in the sauce, and those last minutes are where breast meat usually dries out.',
    'Keep the honey out of the pan until the end. It goes from glossy to burnt quickly, so the sauce needs only a minute or two of bubbling.',
  ],

  notes: [
    'Chicken: boneless thighs work beautifully and are harder to overcook. Give them about a minute longer on each side.',
    'Soy and oyster sauces: check the labels, since some contain alcohol. For gluten-free, use tamari and a gluten-free oyster sauce.',
    'Rice vinegar: cider vinegar or lemon juice does the same job.',
    'Tenderstem: ordinary broccoli in small florets is just as good. Give it a minute longer under the lid.',
  ],

  variations: [
    'Buttery: stir 15g of cold butter into the sauce at the very end, off the heat, for a richer, silkier glaze. It is no longer dairy-free.',
    'Hotter: fry a sliced red chili with the garlic, or finish with a spoonful of chili oil.',
    'Prawns: use 400g of large raw peeled prawns, patted dry. Skip the soak, coat them in the cornflour and fry for about 1 minute on each side, until pink and opaque all the way through.',
    'Noodles instead of rice: toss 300g of cooked egg noodles through at the end with an extra splash of soy and water.',
  ],

  storage:
    'Best straight from the pan, while the crust still has some bite. Leftovers keep covered in the fridge for up to 2 days. Reheat in a hot pan with a splash of water until steaming hot all the way through. The coating softens, but the flavour is even better.',

  dropcap: true,

  image: '/recipes/honey-garlic-chicken-stir-fry-hero.webp',
  imageIsStock: false,
};

export default recipe;

// data/recipes/air-fryer-gochujang-chicken.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Crispy Air-Fryer Gochujang Chicken',
  country: 'South Korea',
  category: 'main',
  difficulty: 'Easy',
  servings: 2,
  time: { active: 20, total: 35 },
  yield: 'Serves 2 to 3 with rice',
  tags: ['high-protein', 'spicy', 'quick'],

  region: 'East Asia',
  coordinates: { lat: 37.5665, lng: 126.978 },
  featuredIngredients: ['chicken', 'honey'],

  ingredients: [
    {
      heading: 'Chicken and coating',
      items: [
        { name: 'halal chicken breast', amount: 500, unit: 'g' },
        { name: 'garlic powder', amount: 0.75, unit: 'tsp' },
        { name: 'fine salt', amount: 0.33, unit: 'tsp' },
        { name: 'ground black pepper, a pinch', amount: 0, unit: '' },
        { name: 'sweet potato starch, roughly', amount: 3, unit: 'tbsp', note: 1 },
        { name: 'olive oil spray', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Glaze',
      items: [
        { name: 'halal gochujang', amount: 1.5, unit: 'tbsp', note: 2 },
        { name: 'honey', amount: 1, unit: 'tbsp' },
        { name: 'rice vinegar', amount: 1.5, unit: 'tsp' },
        { name: 'warm water, only if needed', amount: 1.5, unit: 'tsp' },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'cooked plain white rice', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Coat the chicken',
      items: [
        'Get the rice underway. Pat the chicken dry with kitchen paper, then slice it into even strips about 1cm thick.',
        'Toss the strips with the garlic powder, salt and pepper. Coat them in the sweet potato starch, shake off the excess and mist with olive oil so there are no dry patches.',
      ],
    },
    {
      heading: 'Air-fry',
      items: [
        'Arrange the strips in a single layer with a little space between them. Air-fry at 205°C for about 12 minutes, shaking the basket two or three times. Each time you shake, mist any pale, dry-looking patches with a little more oil. If your air fryer tops out at 200°C, cook at 200°C and allow a minute or two longer (see note 3). If the basket is small, cook in batches rather than piling the strips on top of each other.',
        'Cook until the thickest strip reaches 75°C at the centre for 30 seconds. If you don\'t have a thermometer, cut through the thickest piece: it should be steaming hot throughout, with no pink meat and clear juices. Cook longer if needed.',
        'For an extra-crunchy shell, give the cooked chicken a second round of 3 to 5 minutes at the same temperature just before glazing. It is optional, and the strips are good without it.',
      ],
    },
    {
      heading: 'Glaze and serve',
      items: [
        'While the chicken cooks, stir together the gochujang, honey and rice vinegar. Add warm water a little at a time if the glaze is too thick to toss. For a thicker glaze, skip the water and gently simmer the glaze on its own until it lightly coats a spoon, then take it off the heat.',
        'Just before serving, toss the hot chicken in enough glaze to coat it lightly. Serve straight away with the white rice. Don\'t simmer the coated chicken in the glaze or let it sit in the sauce.',
      ],
    },
  ],

  nutrition: { calories: 400, protein: 58, carbs: 28, fat: 5 },
  flavorProfile: { sweet: 3, salty: 2, sour: 1, bitter: 0, umami: 2, spicy: 3 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Thin strips in a crisp sweet potato starch coat, tossed at the last moment in a sticky, sweet-spicy gochujang glaze.',
  description:
    'Thin chicken strips in a crisp sweet potato starch coating, tossed in a sticky sweet-spicy gochujang glaze. This is the quicker, simpler sister of my double-fried gochujang chicken: no egg, no oil to heat, just a light dusting of starch, a mist of olive oil and the air fryer. The glaze is three things stirred together while the chicken cooks. Serve it with plain white rice.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteInstructions:
    'About 12 minutes is the air-frying time for each batch, not the whole dinner, so start the rice first. Stir the glaze together while the chicken cooks, then toss and eat straight away.',

  tips: [
    'Slice the strips evenly, about 1cm thick, so they all cook at the same rate.',
    'Make sure the oil spray reaches every patch of starch. Dry spots stay powdery instead of crisping.',
    'Toss the chicken in the glaze at the very last moment, and only lightly. Left to sit in sauce, the coating goes soft.',
  ],

  notes: [
    'Sweet potato starch: sold in Korean and East Asian shops, it gives a light, crackly shell. Potato starch or cornflour are the usual swaps in air-fryer Korean chicken and should work too, though this recipe was made with sweet potato starch.',
    'Gochujang: some brands add alcohol as a preservative, and most contain wheat, so check the label or choose a halal-certified one.',
    'Air fryer heat: if yours only goes to 200°C, that is the usual setting for air-fryer Korean chicken. Add a minute or two and go by the thermometer or the cut test rather than the clock.',
  ],

  storage:
    'Best eaten the moment it is tossed. If you have leftovers, keep the chicken and any unused glaze separately in the fridge for up to 2 days, and reheat the chicken in the air fryer until steaming hot throughout before tossing it in warmed glaze.',

  dropcap: true,

  image: '/recipes/air-fryer-gochujang-chicken-hero.webp',
  imageIsStock: false,
};

export default recipe;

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
        'Get the rice on. Pat the chicken dry with kitchen paper, then slice it into strips about 1cm thick.',
        'Toss the strips with the garlic powder, salt and pepper. Coat them in the sweet potato starch and shake off the excess.',
        'Mist with olive oil until you can\'t see any dry patches.',
      ],
    },
    {
      heading: 'Air-fry',
      items: [
        'Lay the strips in a single layer with a little space between them. If they don\'t all fit, cook in batches rather than piling them up.',
        'Air-fry at 205°C for about 12 minutes, shaking the basket two or three times. Mist any pale, dry-looking patches with more oil at each shake. If yours only goes to 200°C, allow a minute or two longer.',
        'Check that the thickest strip reaches 75°C at the centre for 30 seconds. No thermometer? Cut it open: it should be steaming hot throughout, with no pink meat and clear juices. If it isn\'t, cook it longer.',
        'For an extra-crunchy shell, air-fry the cooked strips for another 3 to 5 minutes at the same temperature, just before glazing. This is optional, and they\'re good without it.',
      ],
    },
    {
      heading: 'Glaze and serve',
      items: [
        'While the chicken cooks, stir together the gochujang, honey and rice vinegar. If it\'s too thick to toss, add the warm water a little at a time.',
        'Just before serving, toss the hot chicken in enough glaze to coat it lightly. Don\'t simmer it in the glaze. Eat it straight away with the rice.',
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
    'Thin strips of chicken in a light, crackly coat, with a sticky, sweet-spicy glaze and a bowl of plain rice.',
  description:
    'This is the quicker, simpler sister of my double-fried gochujang chicken. There\'s no egg to beat and no oil to heat, just a dusting of sweet potato starch, a mist of olive oil and the air fryer. The glaze is three things in a bowl and a quick stir.',
  attribution: 'A Nieves\'s Kitchen original',

  headnoteInstructions:
    'The 12 minutes of air-frying is for each batch, not the whole dinner, so allow longer if your basket is small.',

  tips: [
    'Slice the strips as evenly as you can, so they all cook at the same rate.',
    'Be generous with the oil spray. Dry starch stays powdery instead of crisping.',
    'Glaze only what you\'re about to eat. Left to sit in sauce, the coating goes soft.',
    'For a thicker glaze, skip the water and simmer it gently on its own until it lightly coats a spoon, then turn off the heat.',
  ],

  notes: [
    'Sweet potato starch: look in Korean and East Asian shops. Potato starch or cornflour should work too, though this recipe was made with sweet potato starch.',
    'Gochujang: some brands add alcohol as a preservative, and most contain wheat, so check the label or choose a halal-certified one.',
  ],

  storage:
    'Keep leftover chicken and unused glaze separately in the fridge for up to 2 days. Reheat the chicken in the air fryer until steaming hot throughout, and warm the glaze before tossing.',

  dropcap: true,

  image: '/recipes/air-fryer-gochujang-chicken-hero.webp',
  imageIsStock: false,
};

export default recipe;

// data/recipes/thai-green-curry.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Thai Green Curry',
  country: 'Thailand',
  category: 'main',
  difficulty: 'Medium',
  servings: 4,
  time: { active: 45, total: 55 },
  yield: 'Serves 4, with jasmine rice',
  tags: ['spicy', 'high-protein', 'one-pot', 'meal-prep friendly'],

  region: 'Southeast Asia',
  coordinates: { lat: 13.7563, lng: 100.5018 },
  featuredIngredients: ['chicken'],

  ingredients: [
    {
      heading: 'The rice',
      items: [
        { name: 'jasmine rice, about 75g a person, more or less to taste', amount: 300, unit: 'g' },
        { name: 'salt', amount: 0.5, unit: 'tsp' },
        { name: 'neutral oil (optional)', amount: 1, unit: 'tsp' },
      ],
    },
    {
      heading: 'The chicken',
      items: [
        { name: 'halal chicken mini fillets', amount: 500, unit: 'g', note: 1 },
        { name: 'bicarbonate of soda', amount: 0.5, unit: 'tsp' },
      ],
    },
    {
      heading: 'Crispy shallots',
      items: [
        { name: 'shallots', amount: 3, unit: '', note: 2 },
        { name: 'neutral oil, plus a little spray oil', amount: 1, unit: 'tsp' },
        { name: 'salt, a good pinch', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'Tofu (optional)',
      items: [
        { name: 'firm tofu', amount: 200, unit: 'g', note: 3 },
        { name: 'neutral oil', amount: 1.5, unit: 'tbsp' },
      ],
    },
    {
      heading: 'The curry',
      items: [
        { name: 'Thai green curry paste (I use Mae Ploy)', amount: 4, unit: 'tbsp' },
        { name: 'full-fat coconut milk, unshaken', amount: 400, unit: 'ml' },
        { name: 'vegetable or halal chicken stock, low salt', amount: 200, unit: 'ml', note: 4 },
        { name: 'fish sauce, plus more to taste', amount: 0.5, unit: 'tbsp' },
        { name: 'soft light brown sugar', amount: 1, unit: 'tsp', note: 5 },
        { name: 'white sugar', amount: 1, unit: 'tsp', note: 5 },
        { name: 'makrut lime leaves, torn (highly recommended)', amount: 6, unit: '', note: 6 },
      ],
    },
    {
      heading: 'The vegetables',
      items: [
        { name: 'red pepper, sliced', amount: 1, unit: '' },
        { name: 'baby corn, halved lengthways', amount: 100, unit: 'g' },
        { name: 'broccoli, in small florets', amount: 200, unit: 'g' },
        { name: 'mangetout or sugar snap peas', amount: 100, unit: 'g' },
        { name: 'Thai basil leaves, a handful (recommended)', amount: 0, unit: '', note: 6 },
      ],
    },
    {
      heading: 'To serve',
      items: [
        { name: 'lime, cut into wedges', amount: 1, unit: '' },
        { name: 'fresh coriander, lots of it', amount: 0, unit: '' },
        { name: 'fresh red or green chili, sliced (optional)', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Rice and chicken',
      items: [
        'Rinse the rice until the water runs clear. Cook it your usual way, with the salt, and the oil if using.',
        'Pull the white tendon out of each chicken fillet: grip its end with kitchen paper, run the back of a knife along it, and it slides out. Cut each fillet into three strips.',
        'Velvet the chicken: rub the bicarbonate of soda all over it and leave for exactly 15 minutes. This stops the meat tightening as it cooks. Start the shallots while you wait.',
        'Rinse the chicken very, very well under cold water, rubbing the strips as you go, then pat dry. Any bicarb left on will taste soapy.',
      ],
    },
    {
      heading: 'Crispy shallots',
      items: [
        'Slice the shallots as thinly as you can, ideally on a mandoline. Toss them between your hands to separate the rings, then toss with the teaspoon of oil and the salt.',
        'Spread them in the air fryer basket and spray the top lightly with oil. Air fry at 120°C, never hotter, for about 25 minutes, shaking every 5 minutes so they brown evenly. Get on with the curry between shakes.',
        'About halfway through, turn it down to 115°C, or 110°C if they\'re colouring quickly. Every machine is different and they burn very easily, so watch them closely towards the end.',
        'Take them out when they\'re deep golden, a shade lighter than you think. They darken and crisp up more as they cool on kitchen paper.',
      ],
    },
    {
      heading: 'Crisp the tofu (optional)',
      items: [
        'If you\'re adding tofu, pat it dry and cut it into cubes or large rectangles.',
        'Heat the oil in a wide pan over medium-high heat. Fry the tofu for about 8 minutes, turning, until every side is crisp and browned. Lift it onto a plate and leave the oil in the pan.',
      ],
    },
    {
      heading: 'Crack the cream and fry the paste',
      items: [
        'Spoon the thick cream from the top of the unshaken coconut milk, about a quarter of the can, into a wide pan (the tofu one, if you used it) over medium heat.',
        'Let it bubble for 3 to 5 minutes, until it splits: the oil separates around the edges and it smells toasty and nutty. The paste fries in that oil. Not splitting? Keep it going on low a little longer, then just move on.',
        'Turn the heat down low, lower still in stainless steel, and add the curry paste. Keep your face back, as the chili fumes are strong.',
        'Fry it for a good 4 to 5 minutes, stirring all the time so it doesn\'t catch, until it\'s a little darker and deeply fragrant. This is where the flavour comes from.',
      ],
    },
    {
      heading: 'Build the sauce',
      items: [
        'Stir in the rest of the coconut milk and the stock until the paste has dissolved. Add the lime leaves, fish sauce and both sugars. Using green beans? Trim, halve and add them now.',
        'Simmer gently for about 5 minutes, then taste. A bit flat? Add a pinch more sugar and up to 1 tsp more fish sauce. Too hot? Loosen it with a splash of water.',
      ],
    },
    {
      heading: 'Chicken and vegetables',
      items: [
        'Add the chicken and keep the heat low, so only small bubbles break the surface. Cook for 5 to 6 minutes, until just cooked through. A hard boil toughens chicken breast.',
        'Add the red pepper and baby corn, and the tofu if you made it. Cook for 2 minutes.',
        'Add the broccoli and mangetout for 2 to 3 minutes more, so they stay bright and crunchy. They keep softening as the curry sits, so go later rather than earlier.',
      ],
    },
    {
      heading: 'Finish and serve',
      items: [
        'Take the pan off the heat and stir in the Thai basil, if you have it. Taste once more. Add a splash of water if it\'s too spicy, or a little salt.',
        'Serve beside the rice with the shallots piled on top, lots of coriander, and sliced chili if you like. Squeeze the lime over your own plate, not into the pot: it tastes brighter, and leftovers keep better.',
      ],
    },
  ],

  nutrition: { calories: 420, protein: 35, carbs: 18, fat: 23 },
  flavorProfile: { sweet: 2, salty: 3, sour: 2, bitter: 0, umami: 3, spicy: 4 },

  isVegetarian: false,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: true,

  quote:
    'Silky chicken in a creamy, fragrant green curry, with a pile of crispy shallots and a squeeze of lime at the table.',
  description:
    'Green curry is the one I come back to most. It\'s quick enough for a weeknight and it never feels like a compromise. This is how I make it now: breast that stays silky, paste fried slowly until the whole kitchen smells of it, and plenty of crunch on top. The vegetables are whatever is in the fridge, and if there\'s leftover tofu, it goes in too.',
  attribution: 'A Nieves\'s Kitchen staple',

  headnoteIngredients:
    'Use a good paste. I use Mae Ploy, which is properly hot: 4 tablespoons makes a spicy curry, so start with 2 or 3 if you\'re unsure. And don\'t shake the coconut milk.',
  headnoteInstructions:
    'Three habits make this work. Velvet the chicken, fry the paste low and slow in split coconut cream, and add the vegetables late, tasting as you go.',

  equipment: [
    'A mandoline for paper-thin shallots. A sharp knife works too, it just takes longer.',
    'An air fryer to crisp them. You can deep-fry them in a small pan instead (see variations), or buy them ready made.',
  ],

  tips: [
    'I highly recommend the lime leaves and Thai basil. They make it taste like the curry you get in Thailand. It\'s still very good without.',
    'Maesri and Aroy-D are good pastes too. Thai Kitchen is much milder, so if it\'s all you have, you\'ll need about twice as much.',
    'Optional, to freshen up jarred paste: fry a grated garlic clove, a little grated ginger and a spoonful of lemongrass paste with it.',
    'Keep back a spoonful of the thick coconut cream and drizzle it over each bowl, the way many Thai restaurants finish it.',
    'Make extra shallots. They keep for a few days in an airtight jar and are good on rice, eggs and noodles.',
    'The nutrition is for the curry and shallots alone, without rice or tofu, since everyone eats a different amount of rice.',
  ],

  notes: [
    'Chicken: using thighs? Skip the velveting, slice them and give them 7 to 8 minutes at a gentle simmer.',
    'Crispy shallots: short on time? Shop-bought ones are absolutely fine. Most Asian supermarkets sell them in tubs.',
    'Protein: chicken, tofu and prawns all work, alone or together. Add raw prawns in the last 3 minutes, just until they turn pink.',
    'Stock: water works too, with salt added as you taste. Whichever you use, keep it low in salt, because the paste and fish sauce are already salty.',
    'Sugar: two sounds fussy, but brown adds a little caramel, white keeps it clean, and together they taste better than either. Traditional palm sugar replaces both: use 2 teaspoons.',
    'No lime leaves? Add a strip of lime zest with the coconut milk and remove before serving. No Thai basil? Use ordinary basil, or more coriander at the end.',
  ],

  variations: [
    'No air fryer: cover the shallots with oil in a pan. Start cold, over medium heat, stirring often, for 10 to 15 minutes, until pale golden. Drain on kitchen paper.',
    'Other vegetables: green beans go in with the liquid. Aubergine, Thai eggplant and bamboo shoots go in with the chicken, and peas go in last, with the broccoli.',
    'No time to velvet: add plain strips of breast at the very end, at the lowest simmer, for just a couple of minutes, until cooked through.',
  ],

  storage:
    'Keeps 3 to 4 days in an airtight container in the fridge. Reheat gently until steaming hot, without boiling, and make fresh rice. Planning leftovers? Add some of the vegetables only when you reheat.',

  dropcap: true,

  image: '/recipes/thai-green-curry-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/thai-green-curry-pan.webp',
      caption: 'Still in the pan, the sauce loose and creamy around broccoli, snap peas, baby corn and tofu',
      width: 1448,
      height: 1086,
    },
    {
      url: '/recipes/thai-green-curry-garnishes.webp',
      caption: 'Lime, coriander, green chili and crispy shallots, set out for everyone to finish their own bowl',
      width: 1447,
      height: 1087,
    },
    {
      url: '/recipes/thai-green-curry-bowl.webp',
      caption: 'Served beside jasmine rice, with crispy shallots on the rice and a wedge of lime',
      width: 1448,
      height: 1086,
    },
  ],
};

export default recipe;

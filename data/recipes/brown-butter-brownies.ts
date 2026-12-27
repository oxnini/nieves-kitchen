// data/recipes/brown-butter-brownies.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Brown Butter Fudgy Brownies',
  featuredIngredients: ['butter'],
  category: 'dessert',
  difficulty: 'Easy',
  servings: 16,
  time: { active: 30, total: 215, resting: 150 },
  yield: 'One 20cm square tin, 16 squares',
  tags: ['baking', 'treat', 'vegetarian', 'comfort food'],

  ingredients: [
    {
      heading: 'The chocolate butter',
      items: [
        { name: 'unsalted butter, plus a little to grease the tin', amount: 120, unit: 'g' },
        { name: 'dark chocolate, 60 to 70% cocoa, broken up', amount: 120, unit: 'g', note: 1 },
        { name: 'instant coffee or espresso powder', amount: 0.5, unit: 'tsp' },
      ],
    },
    {
      heading: 'The batter',
      items: [
        { name: 'large eggs', amount: 2, unit: '' },
        { name: 'granulated sugar', amount: 80, unit: 'g' },
        { name: 'dark brown soft sugar', amount: 120, unit: 'g' },
        { name: 'vanilla paste or powder', amount: 1, unit: 'tsp', note: 2 },
        { name: 'fine salt', amount: 0.25, unit: 'tsp' },
        { name: 'plain flour', amount: 60, unit: 'g' },
      ],
    },
    {
      heading: 'The chunks',
      items: [
        { name: 'white chocolate, chopped', amount: 40, unit: 'g', note: 1 },
        { name: 'dark chocolate, chopped (half in the batter, half on top)', amount: 20, unit: 'g', note: 1 },
      ],
    },
  ],

  steps: [
    {
      heading: 'Brown the butter',
      items: [
        'Heat the oven to 180°C (165°C fan) with a shelf in the middle. Grease the 20cm square tin and line it with baking parchment, leaving an overhang on two sides for lifting the brownies out.',
        'Put a heatproof bowl by the hob. Melt the butter in a light-coloured pan over medium heat, swirling often. First it foams and crackles. That\'s just the water cooking off.',
        'When the crackling goes quiet, don\'t walk away. Keep swirling and watch the specks at the bottom go from pale to golden to hazelnut brown. This last part is quick.',
        'Stop at hazelnut brown, when the butter is golden and smells of toasted nuts, 5 to 8 minutes in all. Pour it into the bowl straight away, because the hot pan keeps cooking it. Scrape in every speck. They\'re the flavour.',
        'Off the heat, whisk in the 120g of broken dark chocolate and the coffee powder until smooth and glossy, with no granules left. You won\'t taste coffee, just deeper chocolate.',
        'Leave it to cool for a few minutes, until warm rather than hot, so it doesn\'t scramble the eggs.',
      ],
    },
    {
      heading: 'Mix',
      items: [
        'In a large bowl, stir together the flour, both sugars, the salt and the vanilla, breaking up any lumps of brown sugar.',
        'In another bowl, whisk the eggs hard for 2 to 3 minutes, until pale and foamy. This is what gives you the thin, shiny top.',
        'Whisk the cooled chocolate butter into the eggs, then pour it all into the flour mix. Fold with a spatula until there are no dry streaks, then stop. Overmixing makes them cakey.',
        'Fold in the white chocolate and 10g of the chopped dark chocolate.',
      ],
    },
    {
      heading: 'Bake and wait',
      items: [
        'Scrape the batter into the lined tin, level it, and scatter the remaining 10g of chopped dark chocolate over the top.',
        'Bake for about 32 minutes, checking from 28. They\'re ready when the top is shiny and set, and the middle still wobbles slightly when you nudge the tin.',
        'Check with a skewer too. It should come out of the centre with moist, sticky crumbs, not wet batter. They keep setting as they cool, so slightly under is better than over.',
        'Leave them to cool completely in the tin, 1½ to 2 hours. Then chill for 30 minutes to firm the middle, so you get clean squares instead of smears.',
        'Lift the slab out by the parchment and cut it into 16 squares with a large knife, wiping the blade clean between cuts.',
      ],
    },
  ],

  nutrition: { calories: 190, protein: 2, carbs: 21, fat: 11 },
  flavorProfile: { sweet: 5, salty: 1, sour: 0, bitter: 2, umami: 0, spicy: 0 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'Dense, fudgy and deeply chocolatey, with the toasted-nut taste of browned butter all the way through.',
  description:
    'Small squares, rich enough that one is plenty. There\'s very little flour and a lot of dark brown sugar, so the middles stay soft. Browning the butter first adds a toffee-ish flavour that plain melted butter never quite reaches. Pockets of white chocolate and a few dark chunks finish them off. I usually eat mine at room temperature, but chilled they\'re almost like a truffle.',
  attribution: 'A Nieves\'s Kitchen take on the fudgy brownie',

  headnoteIngredients:
    'Use a dark chocolate you\'d happily eat on its own, since it\'s most of the flavour. Unsalted butter lets you set the salt yourself, and makes the browning easier to see.',
  headnoteInstructions:
    'Allow about 3½ hours from the first melt to the first square. Most of that is cooling, so you\'re free to wander off.',

  equipment: [
    'A 20cm square tin. Slightly bigger makes thinner brownies that bake a few minutes faster. Smaller makes thicker ones that need longer.',
  ],

  tips: [
    'Not sure the butter is ready? Stop early. Golden specks just taste milder. Very dark or black ones taste bitter, so start again.',
    'A light-coloured pan lets you see the specks turn. If yours is dark, spoon a little butter onto a white plate to check.',
    'If the top still looks dull and matt at 28 minutes, they need longer.',
    'For really sharp edges, dip a long knife in hot water and wipe it dry before every cut. Optional, but pretty.',
  ],

  notes: [
    'Chocolate: check the labels on the dark and white chocolate for anything non-halal, such as alcohol-based flavourings.',
    'Vanilla: extract is usually made with alcohol, so use vanilla powder, or a paste whose label shows no alcohol.',
  ],

  variations: [
    'Nutty: swap the white chocolate for a handful of chopped toasted hazelnuts or walnuts, which go well with the brown butter.',
    'Salted: scatter a few flakes of sea salt over the top before baking.',
  ],

  storage:
    'Airtight, they keep 4 days at room temperature, or a week in the fridge, even fudgier. Freeze individually wrapped for up to 3 months. Thaw at room temperature, or eat straight from the freezer.',

  dropcap: true,

  image: '/recipes/brown-butter-brownies-hero.webp',
  imageIsStock: false,
};

export default recipe;

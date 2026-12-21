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
        'Heat the oven to 180°C (165°C fan) with a shelf in the middle. Grease the 20cm square tin and line it with baking parchment, leaving a little overhang on two sides so you can lift the brownies out later.',
        'Melt the butter in a light-coloured pan over medium heat, swirling it now and then. It foams, goes quiet, then the specks on the bottom start to colour. Keep swirling until the butter is golden and the specks are nutty brown and it smells of toasted hazelnuts, 3 to 5 minutes in all. Scrape it straight out of the pan into a heatproof bowl, every brown bit included: those specks are the flavour.',
        'Off the heat, add the 120g of broken dark chocolate and the coffee powder and whisk until the chocolate has melted into a smooth, glossy chocolate butter and no coffee granules are left. The coffee does not taste of coffee here: it just makes the chocolate taste deeper. Leave it to cool for a few minutes, until it is warm rather than hot, so it does not scramble the eggs.',
      ],
    },
    {
      heading: 'Mix',
      items: [
        'In a large bowl, stir together the flour, both sugars, the salt and the vanilla, breaking up any lumps of brown sugar.',
        'In another bowl, whisk the eggs hard for 2 to 3 minutes, until pale and foamy. This bakes into a thin, shiny top over the fudgy middle.',
        'Whisk the cooled chocolate butter into the eggs, then pour it all into the flour mix and fold with a spatula until just combined, with no dry streaks left. Stop there: overmixing makes them cakey.',
        'Fold in the white chocolate and 10g of the chopped dark chocolate.',
      ],
    },
    {
      heading: 'Bake and wait',
      items: [
        'Scrape the batter into the lined tin, level it, and scatter the remaining 10g of chopped dark chocolate over the top.',
        'Bake for about 32 minutes, starting to check at 28. They are ready when the top is shiny and set and the middle still has a slight wobble when you nudge the tin. A skewer in the centre should come out with moist, sticky crumbs, not wet batter. They keep setting as they cool, so err on the side of underbaked.',
        'Leave them to cool completely in the tin, 1½ to 2 hours. Then chill for 30 minutes, which firms the middle so you get clean squares instead of smears.',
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
    'Dense, fudgy and deeply chocolatey, with the toasted-nut depth of browned butter running all the way through.',
  description:
    'Small, dense, fudgy squares, rich enough that one is plenty. Very little flour and a big share of dark brown sugar keep the middles soft and fudgy, almost like a truffle once they have chilled. Browning the butter before the chocolate goes in adds a deep, toffee-ish, nutty flavour that plain melted butter never quite reaches, and a pinch of coffee makes the chocolate taste even darker. Pockets of white chocolate and a scatter of dark chunks finish them, under a thin, shiny top. The only hard part is waiting for them to cool.',
  attribution: 'A Nieves\'s Kitchen take on the fudgy brownie',

  headnoteIngredients:
    'Use a dark chocolate you would happily eat, between 60 and 70% cocoa: it is most of the flavour. The flour is kept low on purpose, which is why these are fudgy rather than cakey. Unsalted butter lets you set the salt yourself, and it shows you the browning more clearly.',
  headnoteInstructions:
    'Three moments decide these. Brown the butter until it smells nutty, and scrape in every speck. Fold the flour in only until it disappears, because overmixing makes them cakey. And take them out while the middle still wobbles a little, then let them cool fully before cutting. From the first melt to the first square is about 3½ hours, almost all of it cooling.',

  equipment: [
    'A 20cm square tin. A slightly bigger tin makes thinner brownies that bake a few minutes faster; a smaller one makes thicker ones that need a little longer.',
  ],

  tips: [
    'Brown the butter in a light-coloured pan if you have one, so you can see the specks turn from golden to brown. Dark brown is perfect; black is burnt, so start again.',
    'If the top looks dull and matt at 28 minutes, they need longer; if it is shiny with a gentle wobble in the middle, they are done.',
    'For clean edges, use a long, sharp knife dipped in hot water and wiped dry between every cut.',
  ],

  notes: [
    'Chocolate: check the labels on the dark and white chocolate for anything non-halal, such as alcohol-based flavourings.',
    'Vanilla: extract is usually made with alcohol, so use vanilla powder, or a paste whose label shows no alcohol.',
  ],

  variations: [
    'Swap the white chocolate for a handful of chopped toasted hazelnuts or walnuts, which leans into the nutty brown butter.',
    'Scatter a few flakes of sea salt over the top before baking for a salted brown butter brownie.',
  ],

  storage:
    'Keep in an airtight tin at room temperature for up to 4 days, or in the fridge for a week, where they turn even fudgier. They freeze well for up to 3 months, wrapped individually; thaw at room temperature, or eat them straight from the freezer.',

  dropcap: true,

  image: '/recipes/brown-butter-brownies-hero.webp',
  imageIsStock: false,
};

export default recipe;

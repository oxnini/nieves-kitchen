// data/recipes/banana-bread.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Brown Butter Banana Bread',
  featuredIngredients: ['butter'],
  category: 'dessert',
  difficulty: 'Easy',
  servings: 10,
  time: { active: 30, total: 145, resting: 45 },
  yield: '1 loaf, 10 slices',
  tags: ['baking', 'treat', 'vegetarian', 'comfort food'],

  ingredients: [
    {
      heading: 'The loaf',
      items: [
        { name: 'unsalted butter', amount: 115, unit: 'g', note: 1 },
        { name: 'very ripe bananas, peeled weight (about 3 large)', amount: 380, unit: 'g', note: 2 },
        { name: 'dark brown soft sugar', amount: 110, unit: 'g' },
        { name: 'caster or granulated sugar', amount: 55, unit: 'g' },
        { name: 'large eggs, at room temperature', amount: 2, unit: '' },
        { name: 'vanilla extract', amount: 2, unit: 'tsp', note: 3 },
        { name: 'plain flour', amount: 220, unit: 'g', note: 4 },
        { name: 'bicarbonate of soda, level', amount: 1, unit: 'tsp' },
        { name: 'ground cinnamon', amount: 1, unit: 'tsp' },
        { name: 'fine salt', amount: 0.75, unit: 'tsp' },
        { name: 'dark chocolate (70%), chopped into chunks', amount: 90, unit: 'g', note: 5 },
      ],
    },
    {
      heading: 'The top',
      items: [
        { name: 'dark chocolate (70%), chopped into chunks', amount: 30, unit: 'g' },
        { name: 'pecans, toasted and chopped', amount: 25, unit: 'g', note: 6 },
        { name: 'demerara or granulated sugar', amount: 1, unit: 'tbsp' },
        { name: 'a little soft butter, for the tin', amount: 0, unit: '' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Get ready',
      items: [
        'Heat the oven to 180°C (160°C fan). Grease a 900g (2lb) loaf tin and line it with one strip of baking paper that hangs over the long sides, for lifting. Sit the eggs in warm tap water for 5 minutes if they\'re fridge-cold.',
        'Toast the 25g of pecans on a small tray in the oven for 6 to 8 minutes, until they smell nutty and are a shade darker. Cool, then chop roughly.',
      ],
    },
    {
      heading: 'Brown the butter',
      items: [
        'Melt the butter in a small, light-coloured pan over medium heat, swirling often. It foams, crackles, then goes quiet as golden flecks appear. Stop when they\'re hazelnut brown and smell nutty, 5 to 8 minutes in all. Black flecks mean it\'s burnt, so start again.',
        'Scrape the butter and all its brown flecks into a large bowl straight away, or it keeps cooking in the pan. Leave for 10 minutes, until warm rather than hot, so it won\'t cook the eggs.',
        'Meanwhile, mash the bananas with a fork, leaving a few small lumps. Chop the chocolate, keeping 30g of the biggest pieces for the top.',
      ],
    },
    {
      heading: 'The batter',
      items: [
        'Whisk both sugars into the butter, wait a minute, then whisk again until glossy. Beat in the eggs one at a time, then the vanilla. Stir in the bananas.',
        'In another bowl, mix the flour, bicarbonate of soda, cinnamon and salt. Fold into the wet mix until you can\'t see dry streaks, adding the 90g of chocolate for the last couple of turns. Stop there, as overmixing makes it tough.',
      ],
    },
    {
      heading: 'Top and bake',
      items: [
        'Scrape the batter into the tin and level it. Pat the 30g of chocolate and the pecans about halfway in, so they don\'t fall off, then sprinkle over the demerara.',
        'Bake for 50 to 65 minutes, checking from 45. If the top is deep brown at 35 minutes, lay foil loosely over it.',
        'Push a skewer into the middle, missing the chocolate. Wet batter means 5 more minutes, then check again. A few moist crumbs means it\'s ready. A completely clean skewer means take it out now, before it dries.',
        'Cool in the tin for 15 minutes, then lift out onto a rack for at least 30 minutes more, or it will tear. Cut into 10 slices with a serrated knife.',
      ],
    },
  ],

  nutrition: { calories: 375, protein: 6, carbs: 49, fat: 18 },
  flavorProfile: { sweet: 4, salty: 1, sour: 0, bitter: 1, umami: 0, spicy: 0 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'One of my comfort foods: brown butter, very ripe bananas and dark chocolate, under a crackly sugar and pecan top.',
  description:
    'This is one of my comfort foods, and one of the things I like most to bake. I like it warm. Some mornings I heat a slice up a bit and have it with my coffee. Brown butter and dark sugar make it taste of toffee, and the pecans go on top, where they stay crunchy. You need two bowls, a small pan and no mixer.',
  attribution: 'A Nieves\'s Kitchen take on the classic banana loaf',

  headnoteIngredients:
    'Use bananas with heavily freckled or black skins, as they\'re sweeter and mash more easily. Weigh them peeled, because three can be anything from 300g to 450g.',
  headnoteInstructions:
    'Brown the butter first and do the rest while it cools. After that, the main thing is not to overbake it.',

  equipment: [
    'A 900g (2lb) loaf tin, about 23 x 13cm. Fill it three quarters full at most. Bake any extra in a ramekin, checking at 20 minutes.',
  ],

  tips: [
    'For a slice with your coffee, microwave it for 15 to 20 seconds, until just warm.',
    'Up to 20g more or less banana is fine. Too little makes it dry, too much makes it heavy and damp.',
    'Frozen bananas work too. Thaw them in a sieve, leave the watery liquid behind and weigh 380g of what\'s left.',
    'For a taller loaf, rest the batter in the bowl for 20 to 30 minutes before baking. This is optional.',
    'It cuts most neatly the next day.',
  ],

  notes: [
    'Butter: if yours is salted, cut the fine salt to ¼ teaspoon.',
    'Bananas still yellow? Roast them whole at 180°C (160°C fan) for 15 to 20 minutes, or air fry at 150°C for 12, until black and soft. Add 1 extra tablespoon of dark sugar.',
    'Vanilla: check the label on your vanilla extract, as many contain alcohol.',
    'Gluten-free: swap in the same weight of gluten-free plain flour, plus ¼ teaspoon of xanthan gum if the blend has none. Cool completely before slicing.',
    'Chocolate: a chopped bar melts into pools and chips hold their shape. Use 55% if you like it less bitter.',
    'Pecans: walnuts work too. For a nut-free loaf, leave them out (about 355 kcal a slice).',
  ],

  variations: [
    'Plain. Leave out the chocolate and pecans and keep the demerara on top. About 285 kcal a slice.',
    'Banana on top. Replace the topping with a just-ripe banana, halved lengthways, cut side up with a 2cm gap between the halves. Scatter over the demerara. Test the loaf in the gap, not through the banana.',
    'Crumble top. Rub 30g of cold butter into 40g of plain flour, 30g of light brown sugar and ½ teaspoon of cinnamon until clumpy. Use it instead of the topping, and cover with foil if deep brown by 30 minutes.',
  ],

  storage:
    'Wrap well and keep at room temperature for 3 to 4 days, as the fridge dries it out. Freeze slices for up to 3 months, then thaw for an hour or toast from frozen.',

  dropcap: true,

  image: '/recipes/banana-bread-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/banana-bread-slices.webp',
      caption: 'A moist crumb flecked with chocolate, under the pecan crust',
      width: 1536,
      height: 1024,
    },
  ],
};

export default recipe;

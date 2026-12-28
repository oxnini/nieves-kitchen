// data/recipes/lemon-loaf.ts
import type { RecipeInput } from './_types';

const recipe: RecipeInput = {
  title: 'Lemon Loaf',
  category: 'dessert',
  difficulty: 'Easy',
  servings: 8,
  time: { active: 30, total: 170, resting: 100 },
  yield: 'One 900g (2lb) loaf tin, 8 slices',
  tags: ['baking', 'treat', 'vegetarian'],

  ingredients: [
    {
      heading: 'The loaf',
      items: [
        { name: 'large lemons, for the zest and all the juice', amount: 2, unit: '', note: 1 },
        { name: 'granulated or caster sugar', amount: 140, unit: 'g' },
        { name: 'large eggs, at room temperature', amount: 2, unit: '' },
        { name: 'lemon juice', amount: 20, unit: 'ml' },
        { name: 'sunflower or vegetable oil', amount: 80, unit: 'ml', note: 2 },
        { name: 'plain full-fat yogurt', amount: 120, unit: 'g', note: 3 },
        { name: 'plain flour', amount: 130, unit: 'g', note: 4 },
        { name: 'baking powder', amount: 0.75, unit: 'tsp' },
        { name: 'bicarbonate of soda', amount: 0.125, unit: 'tsp' },
        { name: 'fine salt', amount: 0.5, unit: 'tsp' },
        { name: 'a little oil or butter, for the tin', amount: 0, unit: '' },
      ],
    },
    {
      heading: 'The syrup',
      items: [
        { name: 'lemon juice', amount: 30, unit: 'ml' },
        { name: 'granulated or caster sugar', amount: 20, unit: 'g' },
      ],
    },
    {
      heading: 'The icing (optional)',
      items: [
        { name: 'icing sugar', amount: 85, unit: 'g' },
        { name: 'lemon juice', amount: 20, unit: 'ml' },
      ],
    },
  ],

  steps: [
    {
      heading: 'Get ready',
      items: [
        'Heat the oven to 180°C (160°C fan) with a shelf in the middle. Grease a 900g (2lb) loaf tin. Line the base and long sides with one strip of baking paper that hangs over, for lifting the loaf out.',
        'Eggs still cold? Sit them in warm tap water for 5 minutes.',
        'Zest both lemons into a large bowl, taking only the yellow, because the white is bitter. Then squeeze them: you need 20ml of juice for the batter, 30ml for the syrup and 20ml for the icing.',
      ],
    },
    {
      heading: 'The batter',
      items: [
        'Rub the 140g of sugar into the zest with your fingertips for 1 to 2 minutes, until it\'s damp, pale yellow and smells strongly of lemon. This is where most of the flavour comes from.',
        'Add the eggs and whisk hard for about 1 minute, until paler and a bit airy. Whisk in the 20ml of lemon juice, then the oil in a slow stream, then the yogurt, until smooth.',
        'In a second bowl, whisk the flour, baking powder, bicarbonate of soda and salt together.',
        'Fold half into the wet mix with a spatula, then the rest, only until you can\'t see dry flour. Overmixing makes it tough. Pour into the tin and level the top.',
      ],
    },
    {
      heading: 'Bake and soak',
      items: [
        'Bake for 35 to 45 minutes. Keep the door shut for the first 30 minutes, then check every 3 to 5 minutes. If the top is browning too fast, lay foil loosely over it.',
        'It\'s done when the top springs back and a skewer in the very centre comes out with a few moist crumbs. Wet batter means it needs longer. Take it out as soon as it\'s ready, because it dries out quickly.',
        'While it bakes, make the syrup. Warm the 30ml of lemon juice and 20g of sugar in a small pan over low heat for 1 to 2 minutes, stirring, until the sugar dissolves and it just starts to bubble.',
        'Leave the loaf in the tin for 10 minutes, then lift it out and peel the paper back. Poke holes all over the top and brush the warm syrup over the top and sides until it\'s all used.',
      ],
    },
    {
      heading: 'Cool, then ice if you like',
      items: [
        'Leave it until completely cool, at least 1 hour. You can stop here and slice it.',
        'For the icing, mix the 85g of icing sugar with half of the 20ml of lemon juice. Add the rest a few drops at a time, and stop when it\'s thick but spreads. You may not need it all.',
        'Pour it over the top, nudge it to the edges and let it set for about 30 minutes before slicing.',
      ],
    },
  ],

  nutrition: { calories: 300, protein: 4, carbs: 45, fat: 11 },
  flavorProfile: { sweet: 4, salty: 1, sour: 3, bitter: 0, umami: 0, spicy: 0 },

  isVegetarian: true,
  isVegan: false,
  isGlutenFree: false,
  isDairyFree: false,

  quote:
    'A moist, very lemony loaf soaked in warm lemon syrup, with a thick lemon icing if you want it.',
  description:
    'I like this lemony, so the lemon goes in three times: zest rubbed into the sugar, warm syrup soaked into the loaf, and icing on top. The icing is only a suggestion. Leave it off if you don\'t want the extra touch of wetness, or make a lighter version. Oil and yogurt keep the crumb moist, and it\'s all mixed by hand in two bowls.',
  attribution: 'A Nieves\'s Kitchen take on the coffee-shop lemon loaf',

  headnoteIngredients:
    'Two large lemons cover everything. Squeeze them fresh, because bottled juice tastes flat. Full-fat yogurt gives the softest crumb, but fat-free works too (see note 3).',
  headnoteInstructions:
    'One rule to remember: the syrup goes on warm, the icing goes on cold. You can bake it the day before and ice it on the day.',

  equipment: [
    'A 900g (2lb) loaf tin, about 23 x 13cm. The loaf comes out fairly short in it. A 450g (1lb) tin gives a taller loaf: start checking at 40 minutes.',
  ],

  tips: [
    'For a lighter icing, mix 50g of icing sugar with 1 tablespoon of lemon juice. It pours on easily and sets into a thin glaze.',
    'Zest before you squeeze, since a squeezed half is almost impossible to grate. Roll each lemon on the counter first for more juice.',
    'Gummy in the middle? It was underbaked, or cut while warm. Sunk? The oven was probably opened too early.',
    'Optional: for a stronger bakery-style taste, add ½ teaspoon of lemon extract with the juice. Check the label.',
  ],

  notes: [
    'Lemons: unwaxed if you can, since you eat the zest. Scrub waxed ones under hot water and dry them. If yours are small, buy a third.',
    'Oil: any neutral oil works. Part light olive oil is good too. Extra virgin is fruitier, and suits the orange version.',
    'Yogurt: with fat-free, use 95ml of oil instead of 80ml. Greek yogurt or sour cream also work, and a thick plant-based yogurt makes it dairy-free.',
    'Flour: with self-raising, leave out the baking powder but keep the bicarbonate. A gluten-free plain blend works too, with ¼ teaspoon of xanthan gum if it has none.',
  ],

  variations: [
    'Orange: use the zest of 2 large oranges (or 3 medium), saving a pinch. Simmer 120ml of the juice for 6 to 8 minutes, until about 2 tablespoons are left, then cool. Use that plus 1 teaspoon of lemon juice in the batter, with 120g fat-free yogurt and 95ml oil. For the syrup, warm 2 tablespoons of orange juice, 1 teaspoon of lemon juice and 20g of sugar. Ice with 85g of icing sugar and about 1 tablespoon of orange juice, and scatter over the saved zest.',
    'Blueberry swirl: simmer 150g of frozen blueberries, 2 tablespoons of sugar and 1 teaspoon of lemon juice for 5 to 6 minutes, until the berries burst. Stir in 1 teaspoon of cornflour mixed with 1 tablespoon of water, simmer for 1 minute until thick, and cool completely. Save 1 to 2 teaspoons and swirl the rest through the batter in the tin. Bake for 5 to 10 minutes longer. For the icing, mash the saved berries with 100g of icing sugar and 1 tablespoon of lemon juice.',
    'Crunchy drizzle: skip the syrup and icing. Stir 70g of granulated sugar into 40ml of cold lemon juice, and spoon it over the holes while the loaf is hot. It sets into a crackly crust.',
    'Quick add-ins: whisk 1 tablespoon of poppy seeds into the flour, or fold in 100g of blueberries (fresh or frozen) tossed in 1 teaspoon of the flour. With blueberries, bake for 5 to 10 minutes longer.',
  ],

  storage:
    'Keeps 3 to 4 days in an airtight tin at room temperature. To freeze, wrap the syruped loaf before icing, whole or sliced, for up to 3 months. Thaw it wrapped, then ice.',

  dropcap: true,

  image: '/recipes/lemon-loaf-hero.webp',
  imageIsStock: false,
  images: [
    {
      url: '/recipes/lemon-loaf-blueberry.webp',
      caption: 'The blueberry version from the variations, with a little lemon zest and gold leaf on the glaze',
      width: 1536,
      height: 1024,
    },
    {
      url: '/recipes/lemon-loaf-blueberry-swirl.webp',
      caption: 'Blueberry compote swirled through the batter, ready for the oven',
      width: 1536,
      height: 1024,
    },
  ],
};

export default recipe;

/* Minutes to get ready and minutes of cooking for each recipe, for the line
   above the method and for Google, which asks for both.

   `prep` is chopping, mixing and short soaks; `cook` is the time something is
   on the hob or in the oven, start to finish. Resting, proving, chilling and
   cooling belong to the recipe's own `time.resting`, so prep + cook + resting is
   never more than its total (tests/cook-times.test.ts). A new recipe needs a line. */

export interface CookTimes { prep: number; cook: number }

const t = (prep: number, cook: number): CookTimes => ({ prep, cook });

export const COOK_TIMES: Record<string, CookTimes> = {
  'air-fryer-gochujang-chicken': t(20, 15),
  'banana-bread': t(35, 65),
  'beef-and-broccoli': t(55, 10),
  'beef-chow-mein': t(25, 15),
  'beef-cottage-pie': t(20, 65),
  'beef-doner': t(45, 25),
  'beef-udon-noodles': t(20, 10),
  'brown-butter-brownies': t(25, 40),
  'chewy-chocolate-chip-cookies': t(35, 25),
  'chicken-gyros': t(20, 25),
  'chicken-katsu': t(25, 40),
  'chinese-prawn-spaghetti': t(10, 20),
  'cinnamon-swirl-cake': t(30, 30),
  'classic-lasagna': t(20, 45),
  'congee': t(10, 40),
  'crispy-chili-beef': t(35, 25),
  'cumin-lamb': t(80, 20),
  'dumpling-lasagna': t(20, 15),
  'egg-fried-rice': t(10, 15),
  'french-toast': t(10, 15),
  'gambas-al-ajillo': t(20, 10),
  'gochujang-beef-meatballs': t(20, 25),
  'gochujang-fried-chicken': t(25, 25),
  'golden-tofu-soba-bowl': t(10, 20),
  'hainanese-chicken-rice': t(20, 50),
  'halal-full-english': t(15, 35),
  'harissa-beef-tagine': t(20, 170),
  'harissa-chicken-cutlets-sweet-potatoes': t(15, 45),
  'honey-garlic-chicken-stir-fry': t(25, 15),
  'honey-soy-salmon': t(10, 25),
  'hot-honey-halloumi': t(15, 10),
  'kimchi-fried-rice': t(10, 20),
  'korean-smash-burger': t(15, 10),
  'kung-pao-chicken': t(25, 10),
  'kuraci-rezen': t(30, 40),
  'lemon-loaf': t(30, 40),
  'potato-corn-soup-grilled-cheese': t(10, 30),
  'prawn-summer-rolls': t(40, 20),
  'salmon-rice-bowl': t(9, 3),
  'shakshuka': t(15, 35),
  'slovak-beef-goulash': t(25, 235),
  'slovak-langos': t(15, 15),
  'smash-beef-tacos': t(30, 35),
  'spaghetti-aglio-e-olio': t(10, 15),
  'spanish-tortilla': t(15, 50),
  'sunday-roast-chicken': t(35, 75),
  'talbina': t(5, 5),
  'thai-green-curry': t(25, 30),
  'tomato-egg-stir-fry': t(10, 20),
  'turkish-eggs': t(10, 20),
  'uyghur-lamb-polo': t(20, 150),
  'xinjiang-lamb-dumplings': t(40, 15),
  'yam-talay': t(35, 15),
  'zemiakove-placky': t(30, 25),
};

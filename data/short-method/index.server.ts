// data/short-method/index.server.ts
//
// Every short method, loaded at once, for Server Components, scripts and tests.
// Never import this from a client component: it would put all of them in the
// browser bundle. Use `loadShortMethod` from ./index there instead.
import airFryerGochujangChicken from './air-fryer-gochujang-chicken';
import bananaBread from './banana-bread';
import beefAndBroccoli from './beef-and-broccoli';
import beefChowMein from './beef-chow-mein';
import beefCottagePie from './beef-cottage-pie';
import beefDoner from './beef-doner';
import beefUdonNoodles from './beef-udon-noodles';
import brownButterBrownies from './brown-butter-brownies';
import chewyChocolateChipCookies from './chewy-chocolate-chip-cookies';
import chickenGyros from './chicken-gyros';
import chickenKatsu from './chicken-katsu';
import chinesePrawnSpaghetti from './chinese-prawn-spaghetti';
import cinnamonSwirlCake from './cinnamon-swirl-cake';
import classicLasagna from './classic-lasagna';
import congee from './congee';
import crispyChiliBeef from './crispy-chili-beef';
import cuminLamb from './cumin-lamb';
import dumplingLasagna from './dumpling-lasagna';
import eggFriedRice from './egg-fried-rice';
import frenchToast from './french-toast';
import gambasAlAjillo from './gambas-al-ajillo';
import gochujangBeefMeatballs from './gochujang-beef-meatballs';
import gochujangFriedChicken from './gochujang-fried-chicken';
import goldenTofuSobaBowl from './golden-tofu-soba-bowl';
import hainaneseChickenRice from './hainanese-chicken-rice';
import halalFullEnglish from './halal-full-english';
import harissaBeefTagine from './harissa-beef-tagine';
import harissaChickenCutletsSweetPotatoes from './harissa-chicken-cutlets-sweet-potatoes';
import honeyGarlicChickenStirFry from './honey-garlic-chicken-stir-fry';
import honeySoySalmon from './honey-soy-salmon';
import hotHoneyHalloumi from './hot-honey-halloumi';
import kimchiFriedRice from './kimchi-fried-rice';
import koreanSmashBurger from './korean-smash-burger';
import kungPaoChicken from './kung-pao-chicken';
import kuraciRezen from './kuraci-rezen';
import lemonLoaf from './lemon-loaf';
import potatoCornSoupGrilledCheese from './potato-corn-soup-grilled-cheese';
import prawnSummerRolls from './prawn-summer-rolls';
import salmonRiceBowl from './salmon-rice-bowl';
import shakshuka from './shakshuka';
import slovakBeefGoulash from './slovak-beef-goulash';
import slovakLangos from './slovak-langos';
import smashBeefTacos from './smash-beef-tacos';
import spaghettiAglioEOlio from './spaghetti-aglio-e-olio';
import spanishTortilla from './spanish-tortilla';
import sundayRoastChicken from './sunday-roast-chicken';
import talbina from './talbina';
import thaiGreenCurry from './thai-green-curry';
import tomatoEggStirFry from './tomato-egg-stir-fry';
import turkishEggs from './turkish-eggs';
import uyghurLambPolo from './uyghur-lamb-polo';
import xinjiangLambDumplings from './xinjiang-lamb-dumplings';
import yamTalay from './yam-talay';
import zemiakovePlacky from './zemiakove-placky';

const SHORT_METHODS: Record<string, string[][]> = {
  'air-fryer-gochujang-chicken': airFryerGochujangChicken,
  'banana-bread': bananaBread,
  'beef-and-broccoli': beefAndBroccoli,
  'beef-chow-mein': beefChowMein,
  'beef-cottage-pie': beefCottagePie,
  'beef-doner': beefDoner,
  'beef-udon-noodles': beefUdonNoodles,
  'brown-butter-brownies': brownButterBrownies,
  'chewy-chocolate-chip-cookies': chewyChocolateChipCookies,
  'chicken-gyros': chickenGyros,
  'chicken-katsu': chickenKatsu,
  'chinese-prawn-spaghetti': chinesePrawnSpaghetti,
  'cinnamon-swirl-cake': cinnamonSwirlCake,
  'classic-lasagna': classicLasagna,
  'congee': congee,
  'crispy-chili-beef': crispyChiliBeef,
  'cumin-lamb': cuminLamb,
  'dumpling-lasagna': dumplingLasagna,
  'egg-fried-rice': eggFriedRice,
  'french-toast': frenchToast,
  'gambas-al-ajillo': gambasAlAjillo,
  'gochujang-beef-meatballs': gochujangBeefMeatballs,
  'gochujang-fried-chicken': gochujangFriedChicken,
  'golden-tofu-soba-bowl': goldenTofuSobaBowl,
  'hainanese-chicken-rice': hainaneseChickenRice,
  'halal-full-english': halalFullEnglish,
  'harissa-beef-tagine': harissaBeefTagine,
  'harissa-chicken-cutlets-sweet-potatoes': harissaChickenCutletsSweetPotatoes,
  'honey-garlic-chicken-stir-fry': honeyGarlicChickenStirFry,
  'honey-soy-salmon': honeySoySalmon,
  'hot-honey-halloumi': hotHoneyHalloumi,
  'kimchi-fried-rice': kimchiFriedRice,
  'korean-smash-burger': koreanSmashBurger,
  'kung-pao-chicken': kungPaoChicken,
  'kuraci-rezen': kuraciRezen,
  'lemon-loaf': lemonLoaf,
  'potato-corn-soup-grilled-cheese': potatoCornSoupGrilledCheese,
  'prawn-summer-rolls': prawnSummerRolls,
  'salmon-rice-bowl': salmonRiceBowl,
  'shakshuka': shakshuka,
  'slovak-beef-goulash': slovakBeefGoulash,
  'slovak-langos': slovakLangos,
  'smash-beef-tacos': smashBeefTacos,
  'spaghetti-aglio-e-olio': spaghettiAglioEOlio,
  'spanish-tortilla': spanishTortilla,
  'sunday-roast-chicken': sundayRoastChicken,
  'talbina': talbina,
  'thai-green-curry': thaiGreenCurry,
  'tomato-egg-stir-fry': tomatoEggStirFry,
  'turkish-eggs': turkishEggs,
  'uyghur-lamb-polo': uyghurLambPolo,
  'xinjiang-lamb-dumplings': xinjiangLambDumplings,
  'yam-talay': yamTalay,
  'zemiakove-placky': zemiakovePlacky,
};

/** The short method for one recipe, or null when there is none. */
export function shortMethod(slug: string): string[][] | null {
  return Object.hasOwn(SHORT_METHODS, slug) ? SHORT_METHODS[slug] : null;
}

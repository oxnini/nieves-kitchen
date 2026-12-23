# Findability and return visits

From the 2026-12-23 audit (N1-N9). The user approved every suggestion except photos (N10). Amends the 2026-09-25 revamp spec, §6.2, §7 and §8.

## Rules
1. **No recipe is ever hidden silently.** The top of the calorie slider means "Any". Every count on screen comes from the list it describes.
2. **Filters narrow.** Tags and diets combine as "and"; regions as "or" (a dish has one). Every filter lives in the URL. A choice that would give nothing is not offered, unless it is already chosen.
3. **Order in the drawer:** time, diet, easy, meal, region, tags, then the two sliders. Diet uses the recipe's own flags, not tags.
4. **Search reads intent.** Names, places, nationalities, ingredients, tags, diet, difficulty, meal and "30 minutes". Accents, hyphens and word order do not matter. UK and US words match each other. A typo is corrected only when the word as typed matches nothing, and the page says so. No match shows the closest dishes.
5. With a search on, "Newest first" gives way to "Best match".

## Home (§6.2)
Hero, then the sentence finder ("I have ... and I want something ..."), then tonight's dish, then Cook something new, First time cooking, the diamond rule, Ways in. Tonight's dish is the same for everyone on a given day (Europe/London), always one with a photo.

## Recipe page (§8)
A paper Ingredients / Method / Notes bar on phones. The introduction folds after four lines below `md`. Tags link to `/recipes?tags=`. Cook next offers up to three dishes, each with a true reason, above Previous / next, which stays.

## No guilt
Usefulness brings people back. No streaks, meters, badges or prompts to return.

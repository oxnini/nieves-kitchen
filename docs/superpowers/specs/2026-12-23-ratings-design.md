# Ratings on recipes

**Why:** Google can show stars beside a recipe in search, and a cook deciding on dinner wants to know if it worked for someone else.

**Shape (approved by Nieves, 2026-12-23)**
- The question comes after "I cooked this", inside the same slip. Only people who logged the dish can rate it.
- A tap on a star is the whole rating. A note and a first name are optional and come after.
- One rating per cook per recipe. They can change it.
- Stars count at once. Notes wait until they are read. Remove spam and abuse, never criticism.
- The average shows from the third rating. Until then the page says nothing: no empty stars, no "be the first".

**Rules worth keeping**
- The page and the JSON-LD read the same `shownAverage()`. Never send Google a rating the page does not show, and never add ratings of our own.
- Changing the words of an approved note sends it back to waiting. Changing only the stars does not.
- Taking back the last cook of a dish removes its rating.
- If ratings cannot be read, the page renders without them.
- The rating line sits below the photo, so the header still matches `OpeningSheet` on phones.

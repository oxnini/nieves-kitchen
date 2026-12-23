---
name: addpin
description: Use when a recipe photo has been added or replaced on nieves-kitchen and should go on Pinterest, or when Nieves wants to see, change, remove or upload scheduled pins. Triggered by phrases like "add it to Pinterest", "make a pin for X", "any new pins to do?", "show me the scheduled pins", "remove that pin", or `/addpin`.
---

# addpin

Turns a new recipe photo into a scheduled pin on pinterest.com/nieveskitchen, in the
same design as the others. The work goes: check, words, draw, show, publish, schedule,
upload. Two of those wait for Nieves.

| Need | Read it here (never copy it) |
|------|------------------------------|
| Words of every pin, and the six boards | `scripts/pinterest/pins.py` |
| What each pin shows, its date, whether it is on Pinterest | `scripts/pinterest/schedule.csv` |
| Facts to write from | `data/recipes/<slug>.ts` |

## Steps

1. **Check.** `python3 scripts/pinterest/check.py` lists new photos with no pin and
   anything left half done. Pick up from there. No new photos: say so and stop.
2. **Words.** Add one entry per photo at the **end** of `P` in `pins.py`. Never insert or
   reorder: the colour and layout come from the position. A replaced photo is a second
   entry for the same slug, with a fresh title. Every number and claim (minutes, protein,
   servings, air fryer) must be in the recipe file. Say "halal" where people would search
   for it. No em dashes, "yogurt", "chili", plain warm voice. Title up to 100
   characters, description up to 500. Use an existing board; a new board name creates a
   new public board, so ask first.
3. **Draw.** If the hero photo is under 1000px on its shorter side, put a larger original in
   `scripts/pinterest/photos/` and name it as the tenth value of the entry, or the pin looks
   soft. `python3 scripts/pinterest/render_pins.py <empty scratch folder>` draws only
   what is missing. Open each new JPG and look: the dish must not be cut off (change focus
   x and y, delete the new JPG and draw again) and the words must fit.
4. **Show Nieves.** One local HTML page in `.superpowers/reviews/`: picture, title,
   description, board, and link for each pin. **Wait for a yes.**
5. **Publish the pictures.** Commit the JPGs and `pins.py` with the recipe photo, if that
   is still to go out, or on their own. Wait until Vercel has deployed.
6. **Schedule.** `python3 scripts/pinterest/schedule.py` takes the next free slots (08:00
   and 18:00) and writes `~/Documents/nieves-pinterest/pins-<date>.csv`. It stops if a
   picture is not live yet: wait and run it again.
7. **Upload** (below), only with a yes that covers these pins. Then set `uploaded` to
   today's date in `schedule.csv` and commit it.
8. **Report** the dates and times.

## Uploading, in Nieves's Chrome

1. Check the profile shown is nieveskitchen. If Pinterest is signed out, ask Nieves to
   sign in.
2. Go to `https://es.pinterest.com/settings/bulk-create-pins/`, use `find` for the file
   input, and `file_upload` the CSV. Do not click the upload box: it opens a window you
   cannot see.
3. "Only files this session is allowed to read": ask Nieves to type
   `/add-dir ~/Documents/nieves-pinterest`. Do not copy the file elsewhere to get round it.
4. Success reads "Upload successful". Pins usually appear within minutes, up to 2 hours.
5. Compare the titles, dates and boards at `/nieveskitchen/scheduled-pins/` with the CSV.

**Upload each CSV once.** A second upload makes duplicate pins. If you are not sure it
worked, look at the scheduled pins before trying again.

## Changing or removing a pin

- **On Pinterest already:** open it from `/nieveskitchen/scheduled-pins/`. Words, date and
  board can be edited there. Delete cannot be undone, so name the pin and get a yes.
- **Not uploaded yet:** take its row out of the CSV.
- Either way, for a removed pin set `uploaded` to `removed` and empty `publish` in
  `schedule.csv`, so it is not offered again. Leave its entry in `pins.py`.

## Common mistakes

| Mistake | What happens |
|---------|--------------|
| Uploading before the pictures are deployed | Pinterest cannot fetch them and the pins fail |
| Redrawing a JPG that is already on the site | Old copies stay cached. Add a new entry (`-2.jpg`) |
| Making a pin for a recipe with no photo | There is nothing to draw. It waits for a real photo |

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # Start dev server (Next.js HMR)
npm run build            # Production build
npm run start            # Serve production build
npm run typecheck        # tsc --noEmit
npm test                 # node:test over tests/*.test.ts, against the real data/recipes files
npm run seed:recipes     # Upsert data/recipes/ into Supabase (needs SERVICE_ROLE_KEY)
npm run recipes:check    # Offline report on data/recipes/ vs the live catalogue
npm run recipes:copy -- <slug>  # Copy check: repeats, banned words (rules: .claude/skills/writerecipe/voice.md)
npm run recipes:asked -- "<dish>"  # What people type into Google about a dish (skill: searchready)
npm run recipes:search -- <slug>  # Google title, questions answered and links in, with what is missing
npm run site:counts      # What visitors opened, cooked, saved, and searched for in vain (reads site_counts)
npm run optimize-images  # Convert all PNG/JPG in public/ to WebP
```

There is also a `lint` script (`next lint`), but no ESLint flat config is checked in and `next lint` is deprecated in this Next version, so it does nothing useful — **use `npm run typecheck` and `npm test` to validate changes**. The tests cover the pure logic in `lib/` and the editorial data (short methods, glossary, reasons), not components.

CI: `.github/workflows/ci.yml` runs `npm run typecheck`, `npm test`, then `npm run build` on every PR into `main` (Node from `.nvmrc`, `npm ci --legacy-peer-deps`). Match it locally before pushing.

`husky` is wired via the `prepare` script — installs a pre-commit hook that auto-converts staged PNG/JPG → WebP for files inside `AUTO_CONVERT_DIRS` (`.husky/pre-commit`).

Environment: copy `.env.local.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — required for all data.
- `SUPABASE_SERVICE_ROLE_KEY` — only needed for `seed:recipes` / `recipes:check`. Never imported into client code.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Cloudflare Turnstile **site** key (public). Required for anonymous sign-ins now that Supabase enforces captcha; without it, anonymous sessions cannot be created in environments where the user has no existing session.
- `NEXT_PUBLIC_USE_MOCK_DATA=true` — swaps the recipe source for `lib/mock-recipes.ts` (dev only). Read-only: it changes what the browser renders and never writes to Supabase.

## Architecture

**Nieves's Kitchen** is a Next.js 15 (App Router) + React 19 + TypeScript app for browsing global recipes on an interactive world map, backed by Supabase. Saved recipes persist in `localStorage`; cooked-recipe "stamps" persist in Supabase against an anonymous user session.

Key dependencies: `@tanstack/react-query`, `@supabase/ssr` + `@supabase/supabase-js`, `react-simple-maps`, `framer-motion`, `canvas-confetti`, `rc-slider`, `lucide-react`, `zod` (runtime validation of DB rows), `@marsidev/react-turnstile` (Cloudflare captcha for anonymous auth), `server-only` / `client-only` (import-boundary guards), Tailwind v4.

### Routing

App Router structure under `app/`. The root layout uses a **parallel `@modal` slot** so recipe detail pages can render as overlays on top of the current view without losing the map/list behind them.

| Route | File | Rendering |
|-------|------|-----------|
| `/` | `app/page.tsx` | Server shell — `PaintedHero` (full-viewport "book jacket" hero: `100svh`, pulled up under the navbar, which goes clear over it; pitch set on the painting over a soft page-colour glow, dusk painting at night, bottom edge fading onto the frosted site background; server-safe), then client `SentenceFinder`, `TonightsDish`, `CookSomethingNew` (newest recipes), `FirstTimeShelf` and `WaysIn` (ruled collections list) inside `CatalogueBoundary`, so both render from a server-fetched catalogue (static, `revalidate = 300`) |
| `/atlas` | `app/atlas/page.tsx` | Client — the interactive `WorldMap` + `MapSearch` + `FilterPanel` (moved here from `/` in the phase 1 revamp). `app/atlas/layout.tsx` wraps it in `CatalogueBoundary` so the recipes ship with the page |
| `/recipes` | `app/recipes/page.tsx` | Server, **per request** (`connection()`) — `CatalogueBoundary` around the client `RecipesBrowse.tsx`, so the first HTML holds the cards already narrowed by the query (audit F5; keep `RecipesBrowse` free of a `<Suspense>` wrapper, which makes React stream the cards behind a fallback). Card grid (below `sm` a ruled list of rows: 120px photo, meta, title, calories and protein, two lines of description; via `RecipeCard listOnPhone`) + `FilterPanel` as the last collection chip; opens sorted Newest first (`created_at`); reads `?collection=` / `?country=` / `?q=` from the URL |
| `/recipes/[slug]` | `app/recipes/[slug]/page.tsx` | Server, **static** (`generateStaticParams`, `revalidate = 300`): `recipePageData()` gives the recipe, its pantry plates and its `related` links, so all of it is in the first HTML. Never read cookies or headers here, or every page is rendered per visit. No `loading.tsx`: it would turn 404s into 200s |
| `/pantry` | `app/pantry/page.tsx` | Server shell (fs-resolves landed art via `landedPantryEntries()`) → client `PantryShelf` + entry overlay |
| `/ramadan` | `app/ramadan/page.tsx` | Server, static (`revalidate = 300`): iftar, suhoor, make-ahead and crowd lists chosen by hand in `lib/ramadan.ts`; home and the menu link to it in season, and searches for it at any time (`lib/ramadan-season.ts`: set the dates there each year). Cooking only, no rulings |
| `/saved` | `app/saved/page.tsx` | Client — "Saved recipes", reads from `localStorage`. `/favorites` 308-redirects here (`next.config.ts`, audit F15) |
| `/shopping` | `app/shopping/page.tsx` | Client — the shopping list, kept in `localStorage` (`nieves-shopping`); noindex. The navbar shows its basket only once something is on it |
| `/about` | `app/about/page.tsx` | Server — static |
| `/journal` | `app/journal/page.tsx` | Client — **the Cook's Journal, the live progression surface.** Thin shell: mounts `PaperTexture`, hands off to the self-fetching `JournalScroll` |
| `/contact`, `/privacy` | `app/contact/page.tsx`, `app/privacy/page.tsx` | Server, static. **Keep `/privacy` true**: anything new the site stores or sends to someone changes that page and its date |
| `/photos/[shape]/[file]` | `app/photos/[shape]/[file]/route.ts` | Every photo in `public/recipes/` cut to 16x9, 4x3 and 1x1 at build time, for the recipe JSON-LD (`lib/recipes/photo-shapes.ts`) |
| `/promise` | `app/promise/page.tsx` | Server — the halal promise page |
| `@modal/(.)recipes/[slug]` | `app/@modal/(.)recipes/[slug]/page.tsx` | Server — intercepts in-app navigation to a recipe and renders `RecipeDetail` inside `RecipeModal`. **Keep it `force-dynamic`**: a static copy turns into a 404 at its first revalidation, and clicks then load the full page |
| `@modal/default.tsx` | — | Returns `null` so the slot collapses on direct navigation / refresh |

Navigation uses `next/link`; active state uses `usePathname()` in `components/Navbar.tsx`. The navbar search (desktop field and phone loupe) is left out on `/recipes` and `/atlas`, which have their own search box. On `/` the navbar is **clear** (no paper, hairline or blur, plus a soft text halo) while the hero is under it, and turns back into the paper band once the hero scrolls away or the mobile menu opens (`useOverHero`, keyed off the hero's `data-hero`; styles under `nav[data-clear]` in `globals.css`). `--nav-h` in `globals.css` is the single nav-height constant: `<main>` is padded by it and the hero pulls itself up by it. Spec: 2026-09-25 §5, §6.1. Direct navigation to `/recipes/[slug]` (refresh, external link) renders the full server page; client navigation from cards/markers gets intercepted into the modal.

**Phones, opening a recipe** (2026-12-23): `components/recipe/OpeningSheet.tsx`, placed inside any `next/link` to a recipe, raises the sheet on the tap itself with what the list already knows; `RecipeModal` joins its slide by the same clock (`followOpening`), never by reading its position: that made the sheet jump back. Put it in any new link that opens the overlay, and keep its header in step with `RecipeDetail`'s (`lib/recipes/header.ts`). For smooth scrolling, no `backdrop-blur`, page-sized masks or `placeholder="blur"` in anything that scrolls or slides on phones.

`app/dev/*` holds scratch/preview routes for visual iteration on stamps and UI experiments (e.g. `dev/cancellation`, `dev/cook-mode`, `dev/passport-cover`, `dev/journal`, per-country stamp previews), plus `dev/passport` — the retired passport booklet, parked here so it 404s in production. They share `app/dev/layout.tsx` and are not part of the shipped navigation; treat them as a design sandbox.

### Finding a recipe (spec: `docs/superpowers/specs/2026-12-23-findability-design.md`)

- **Filters live in the URL and hide nothing by default.** `hooks/useUrlFilters.ts` reads and writes them with `history.replaceState`; `lib/filters-url.ts` owns the keys (`meal, protein, kcal, time, easy, diet, region, tags`). Tags combine as "and". Every choice in `FilterPanel` shows how many dishes it would leave (`countWith`), and one that would leave none is not offered.
- **One search everywhere**: `searchRecipes()` in `lib/search/search.ts`, used by `/recipes`, the navbar (`components/NavSearch.tsx`) and the atlas. It reads intent ("quick", "no meat"), UK and US names, and typos, and says why a dish matched. Everyday words live in `lib/search/concepts.ts`; add one there with a test. Iftar, suhoor, Eid, freezer and leftover rice are hand-made lists there: check them for each new recipe. `NEAREST` names dishes we do not have yet (biryani, butter chicken) and what to show as closest; they are never a match.
- **Home** opens with `SentenceFinder` (`lib/finder.ts`; up to two moods, "vegetarian and cheap to make"; its counts must equal the `/recipes` list it links to), then `TonightsDish` (`lib/tonight.ts`, one dish per London day) and `FirstTimeShelf` (`lib/first-time.ts`, chosen by hand, also the `first-time` collection).
- **On a recipe**: `lib/cook-next.ts` (every reason must be true), `data/glossary.ts`, `hooks/useRecipeNotes.ts` (this device only), and `data/short-method/<slug>.ts`. **A new recipe needs a short method** and a line in both index files there, plus a line in `data/cook-times.ts` (prep and cook minutes, shown above the method and given to Google), or `npm test` fails. Never import `data/short-method/index.server.ts` from client code: it holds every recipe.
- **Shopping list**: `lib/shopping.ts` merges two lines only when they are certainly the same thing to buy; a duplicate is harmless, a wrong merge ruins dinner.

### The Cook's Journal (`/journal`) — the live progression surface

Cooked-recipe progression lives on **one** surface: the editorial scroll at `/journal`. The navbar reaches it through a plain "Journal" text link (`components/Navbar.tsx`, also in `NavMenuDropdown` and the footer), which keeps the prefetch-on-idle/hover pattern via `hooks/useJournalPrefetch.ts`: it warms only what `/journal` renders (the cook's own custom stamp WebPs) plus the route chunk. The passport-stamp nav icon (`PassportAffordance`) left the navbar in the 2026-09 revamp; only the `/dev/floating-navbar` sandbox still mounts it.

`app/journal/page.tsx` mounts `PaperTexture` once (every stamp-bearing surface depends on its `#stamp-ink` filter) then renders `JournalScroll`, which self-fetches via `useCookedStamps` + `useRecipes` and hands derived data to the purely presentational `JournalScrollView`. The `/dev/journal` sandbox renders the same view component from fixtures and makes zero Supabase calls.

Sections, in order (`JournalScrollView`): `JournalMasthead` → `JournalRank` (Titles) → `JournalLog` → `JournalStamps` → `JournalWhereNext`. **Every section renders only when the cook has something in it** — a new cook sees the masthead and one warm line, never a table of empty slots. `JournalJourney` ("Journey so far") was cut in the 2026-09 revamp (spec §11) — its first/most-recent lines duplicated the log.

Design rules that are load-bearing, not stylistic (specs: `2026-07-05-cooks-journal-design.md`, `2026-07-06-cooks-journal-edition-2-design.md`):

- **Never show an empty slot or an unearned badge.** The book holds only what the cook actually did. Patterns are surfaced in hindsight, never as a checklist to complete.
- **No per-collection completion ladders** (Sunnah / Sides / high-protein "you're incomplete" meters). Repeatedly rejected: they tell a cook they are incomplete on parts that were never theirs.
- The **universal** linear title ladder *is* allowed (`JournalRank`, added in Edition 2) because it is not "parts that aren't yours." It renders as a ruled contents list of the five titles, the current one marked; tiers are two-dimensional (countries AND regions), so every title shows both needs and the "toward" line names both — no meters.
- Exactly **one** "where next?" card (`JournalWhereNext`), never a wall of recommendations.
- All of it is **pure derivation** from `passport_stamps` joined to recipes (`lib/journal.ts`). No new tables, no second write path.

Stamp rendering (shared with the atlas and the retired booklet): a country with a custom asset (`CUSTOM_STAMPS`) shows the WebP; otherwise a procedural stamp is drawn from one of the shape components in `components/passport/stamps/` (`OvalBadge`, `Hexagonal`, `Diamond`, `OfficialRect`, `WavyCircle`, etc., dispatched via `stamps/index.tsx`) using `lib/stamp-traits.ts`. `CancellationMark` overlays a postmark-style cancellation (`lib/cancellation-traits.ts`). `CountryStampSlot` and `StampedRecipesModal` are shared by the journal.

The atlas carries the personal layer: cooked countries get a `cooked-hatch` fill (`WorldMapDesktop.tsx`, `map/MobileMapCanvas.tsx`), reading `useCookedStamps`.

### Retired surfaces — do not build on these

Parked code that still compiles is not live work. **Before starting work that touches one of these, read its note in `docs/retired/` and confirm with the user.**

- **The passport booklet** — retired 2026-07-05, replaced by `/journal`. Its route now lives at `app/dev/passport/`, so it 404s in production via `app/dev/layout.tsx` but stays reviewable under `npm run dev`. Full context, the shared-vs-parked file split, and what must never come back: `docs/retired/passport.md`.
  - The **stamp craft is NOT retired** — `stamps/`, `CountryStampSlot`, `CancellationMark`, `StampedRecipesModal`, `PaperTexture` and `lib/passport*.ts` are all live and shared with the journal. Only the booklet *container* (shell, spreads, paging hooks, `lib/passport-pack.ts`, the overlay ceremony) is parked.
  - `PassportOverlayProvider` is still mounted in `Providers.tsx` because `PassportBooklet` would throw without it. Nothing calls its `open()`.

### Auth (anonymous Supabase sessions + Turnstile)

Cooked stamps are scoped to a Supabase user, but there's no login UI. Supabase enforces a captcha on anonymous sign-ins, so the flow is:

1. On mount, `Providers` (`components/Providers.tsx`) looks for the `sb-*-auth-token` cookie, and only if it is there loads the Supabase client and reads `getSession()`. If a session already exists, status goes `ready` and nothing else happens.
2. If there's no session, status goes `none`. **Nothing loads**: no widget, no Cloudflare script. A new visitor's journal is known to be empty, so `/journal` draws it at once.
3. The captcha starts **lazily, on the first "I cooked this" tap** (audit F1, 2026-10-07). `CookedButton` calls `begin(slot)`, and `Providers` portals the `<Turnstile>` widget (`appearance: 'interaction-only'`) into that slip's check slot, so any visible challenge sits under the button that asked for it, captioned "One quick check". The tap is remembered (`wantsCook`) and the stamp lands by itself once the check clears.
4. On captcha success, it calls `lib/supabase/anonymous.ts#ensureAnonymousSession(client, token)`, which passes the token as `signInAnonymously({ options: { captchaToken } })`.

`useSessionReady()` gates dependent queries (`useCookedStamps`, `useLogCook`/`useUndoCook`) so they only fire after the session is established. `passport_stamps` RLS policies require `auth.uid() = user_id`, and a DB trigger rate-limits inserts (see Data layer). If `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is unset, the first cook tap fails with `no-captcha-key` and new anonymous sessions can't be created.

### Data layer

Four Supabase tables. `scripts/schema.sql` is the current canonical schema (recipe-detail v2 shape: grouped `ingredients`/`steps` jsonb, split `time_active`/`time_total`/`time_resting`, dietary booleans, editorial fields). The `scripts/migrations/*.sql` files are the dated, idempotent steps that got an existing DB there — apply new schema changes as a new migration file, then fold the result into `schema.sql`:

- `2026-05-05-rate-limit-stamps.sql` — `before insert` trigger on `passport_stamps`: max 5 stamps per (user, recipe_slug) per 24h, 10k lifetime cap per user. Anti-spam.
- `2026-05-22-recipe-detail-v2.sql` — migrates flat ingredients/steps → grouped shape, splits time fields, adds editorial columns.
- `2026-12-23-recipe-ratings.sql` — `recipe_ratings`, its RLS, column grants, triggers and the public read function.
- `2026-12-31-breakfast-and-counts.sql` — the `breakfast` category, `site_counts` and `count_event()`.
- `2026-05-31-region-check-and-image-not-null.sql` — `CHECK` constraint pinning `recipes.region` to the 11 `CulinaryRegion` values, `image_url` NOT NULL default `''`, B-tree indexes on `region` and `country`. Has a preflight that aborts if any row's region is off-whitelist.

Tables:
- `public.recipes` — anon-readable SELECT policy (`to anon, authenticated using (true)`); no write policy, so writes only happen via the service role (`seed:recipes`).
- `public.passport_stamps` — RLS scoped to `auth.uid()` for select/insert/delete, plus the rate-limit trigger above.
- `public.recipe_ratings` — one row per cook per recipe, only for a recipe they have stamped (RLS), and deleted with their last stamp of it. Cooks have no right to write `comment_status`; the owner approves a comment by setting it to `approved` in the Table Editor. Visitors read only through `recipe_ratings_public(slug)`, which never returns user ids.
- `public.site_counts` — daily totals (day, name, detail, n), nothing about who. No policies: visitors only call `count_event()`, which adds one and refuses unknown recipes and anything like an email or phone number. `lib/count.ts` sends only from the live address; Opening any page with `?count=off` leaves that browser out of these and of Vercel's visits (`components/VisitCounts.tsx`). `hooks/useCountMiss.ts` counts searches that found nothing, never "no X" searches (allergies). Not Vercel events: the free plan has none.

**Breakfast** (`lib/meals.ts`): a category of its own, and the Breakfast filter also takes mains and puddings named there.

**Ratings** (spec: `docs/superpowers/specs/2026-12-23-ratings-design.md`): `RateDish` sits in the cooked slip; `lib/recipes/ratings.ts` reads the totals on the server; `shownAverage()` in `lib/ratings.ts` holds the average back until 3 ratings and feeds both the page and the JSON-LD, so Google is never told something the page does not show. Sandbox: `/dev/ratings`.

Rows from Supabase are **validated on the server** (`DbRecipeSchema`, zod, in `lib/recipe-schema.ts`): malformed rows are dropped with a console error. **Never import `lib/recipe-schema.ts`, zod or the Supabase client statically from client code**: they are large and load on every page. Client code reaches Supabase through `await import('@/lib/supabase/client')`, only when there is a session or a cook to log.

Lib modules:
- `lib/types.ts` — `Recipe`, `DbRecipe`, `Filters`, `CulinaryRegion` (11 regions), `SubCulinaryRegion`, `Continent`, plus `CULINARY_REGION_ORDER` / `CONTINENT_ORDER` / `CONTINENT_OF`, `dbToRecipe()` (snake_case → camelCase). **`Recipe` vs `RecipeSummary`**: lists, search, the atlas and the shopping list get summaries (no method, tips, notes and so on: `DETAIL_ONLY`; introduction shortened), because the catalogue ships with most pages. Only a recipe's own page has the full `Recipe`.
- `lib/database.types.ts` — generated Supabase table/row types.
- `lib/filters.ts` — `ALL_TAGS`, `DEFAULT_FILTERS`, `applyFilters`, `countActiveFilters`.
- `lib/units.ts` — metric/imperial conversion helpers (pairs with `useUnitPref`).
- `lib/regions.ts` — `COUNTRY_TO_REGION` (numeric ISO → region), `COUNTRY_NAME_TO_REGION` fallback (Kosovo, N. Cyprus, Somaliland), `REGION_CENTERS`, `REGION_LABEL_POSITIONS`, choropleth constants for both themes (`CHOROPLETH_*`, `SEPIA_CHOROPLETH_*`).
- `lib/passport.ts` — `Stamp`, `EXPLORER_TITLES` tier ladder, `summarizeStamps()`, `progressToNextTier()`, `computeTitle()`.
- `lib/passport-pack.ts`, `lib/passport-recommend.ts` — booklet content packing and recommendations.
- `lib/passport-empty-copy.ts` — editorial copy for empty-region passport spreads.
- `lib/passport-prefetch.ts` — `prefetchOne` and next/image URL helpers, used by `hooks/useJournalPrefetch.ts` (and the parked booklet).
- `lib/passport-stamps.ts` — `CUSTOM_STAMPS` map of country → custom stamp WebP filename in `public/stamps/`. Add new countries here when you ship a custom stamp design.
- `lib/passport-origin.ts` — module-level store for the affordance's click origin (used by the overlay's open animation).
- `lib/stamp-traits.ts` — visual trait data for procedurally generated stamps (used when a country has no custom asset).
- `lib/cancellation-traits.ts` — trait data for cancellation marks (the postmark/cancellation system over stamps).
- `lib/recipes/get.ts` — `getRecipe(slug)`: null means no such recipe (404); a failed read throws, so a static page keeps its last good copy.
- `lib/recipes/related.ts` — `relatedTo()`: Cook next and previous/next, worked out on the server.
- `lib/seo.ts` — titles, descriptions and canonicals. A single `collection`, `country` (3+ dishes) or `diet` on `/recipes` is its own page in search and in the sitemap; any other query points back to `/recipes`. Tested in `tests/seo.test.ts`.
- **Being found** (skill `searchready`): `data/search-names.ts` (the name in Google when people type another), `data/questions.ts` (questions people ask, shown by `components/recipe/RecipeQuestions.tsx`; server-side only, through `recipePageData`), `COOK_NEXT` links. `recipeTitle` adds "Halal" only to dishes with meat. No FAQ markup or `llms.txt`: Google ignores both for this. `tests/search-ready.test.ts` fails on a title over 60 characters, a name the recipe doesn't back up, a dish nothing links to, or a recipe with no entry in `data/questions.ts` that is not in `data/questions-waiting.ts` (older ones still to do).
- `lib/recipes/summary.ts` — `toSummary()`. `app/api/catalogue` serves the summaries (CDN, 300s) to `useRecipes` on pages that did not ship them.
- `lib/recipes/catalogue.ts` — `getCatalogue()` (server-only): the catalogue for server rendering, via the cookieless anon client (`lib/supabase/public.ts`) in Next's data cache for `CATALOGUE_REVALIDATE` (300s). Returns null in mock mode, without Supabase keys (CI) or on error, and the page falls back to the browser fetch: right for `/recipes`, which is rendered per visit (`<CatalogueBoundary perRequest>`). Pages kept and refreshed (`/`, `/atlas`, the sitemap, `/api/catalogue`) use `loadCatalogue()`, which **throws** on a failed read so the last good copy stays up; never swallow that error there. Consumed by `components/CatalogueBoundary.tsx` (a Server Component) → `CatalogueSeed.tsx`, which fills the `useRecipes` cache during render. Not TanStack's `HydrationBoundary`: the Navbar (`useJournalPrefetch` → `useCookedStamps` → `useRecipes`) creates the query first, and `HydrationBoundary` hydrates existing queries in an effect, which never runs on the server.
- `lib/recipes/duration-detect.ts` — parses durations out of step text (for inline timers and the step card's "Start" button); reads compound times like "1 hour 30 minutes" as one.
- `lib/recipes/newest.ts` — `compareNewest`: "Newest first", with photographed recipes ahead of photo-less ones within the same week (audit 2026-11 S1). A recipe with no photo shows `components/recipe/PhotoPending.tsx` ("Photo on its way") instead of a blank box.
- `lib/recipe-companions.ts` — `RECIPE_COMPANIONS`: sister recipes (e.g. the air-fryer and double-fried gochujang chicken) that point at each other in one line under the introduction (`components/recipe/CompanionLine.tsx`). Add each pair in both directions; `seed:recipes` aborts if either slug has no file in `data/recipes/`.
- `lib/recipe-nav.ts` — `recipeNav()`: previous/next for the recipe footer (`components/recipe/RecipeNav.tsx`). Atlas order, same region, handing over to the next region at its end. In the overlay a step is `router.replace` (Back closes it); on the full page it is a plain `<a>` load, since a client navigation would be caught by the `@modal` intercept.
- `lib/supabase/public.ts` — `createPublicClient()`: server-only, cookieless, anon; null without keys.
- `lib/supabase/client.ts` — `createClient()` for the browser (`import 'client-only'` guard).
- `lib/supabase/anonymous.ts` — `ensureAnonymousSession(client, captchaToken?)`.
- `lib/mock-recipes.ts` — two read-only fixtures (`mock-rich-fatayer`, `mock-tacos`), used when `NEXT_PUBLIC_USE_MOCK_DATA=true` and imported directly by the `/dev/cook-mode` harness. **It has no write path.** The old `scripts/seed-mock.ts`, which upserted 21 `mock-*` rows into whatever database `.env.local` pointed at, was deleted on 2026-09-03 — see the note under Security.
- `lib/pantry/landed.ts` — `landedPantryEntries()` (server-only): the pantry entries whose ink art exists in `public/pantry/`, in shelf order. The single source of truth shared by `/pantry` and the home `PantryTeaser` so they can never disagree about which entries have shipped. No placeholder art ships; an entry surfaces only once its `<slug>.webp` lands.
- `lib/collections.ts` — `COLLECTIONS` (the editorial lenses: `first-time` first, `sunnah` always last), `COLLECTION_ACCENTS`, `PROTEIN_CHIP_THRESHOLD`. Collections are URL presets (`?collection=` on `/recipes`; `travels` links to `/atlas`), not `Filters` state, so they never bump the FilterPanel badge.

The **pantry content module** is `data/pantry/` (parallel to `data/recipes/`): `_types.ts` (`PantryEntry`, `PantryKind`, `KIND_ORDER`), one hand-authored file per entry, and `index.ts` exporting the ordered `PANTRY` + `pantryBySlug()`. Every `prophetic` entry requires a verified `citation` (same trust rule as `lib/halal.ts` — never fabricate a narration or reword it past its source). A recipe links to a pantry entry via `featuredIngredients: string[]` (pantry slugs); `scripts/seed-recipes.ts` validates every slug against `PANTRY` and aborts on an orphan. The `/dev/pantry` route is the design sandbox (all card/seal variants); production ships variant D "etched" cards + the rosette seal (`components/pantry/`).

Hooks:
- `hooks/queryKeys.ts` — centralised TanStack Query keys so producers and cache-peekers don't drift. `recipesQueryKey(source)` for the recipe summaries. `source` is `'mock' | 'live'` keyed off `NEXT_PUBLIC_USE_MOCK_DATA`. (A past bug where `useLogCook` read `['recipes']` but `useRecipes` wrote `['recipes','live']` silently broke region-tier unlocks — always use these helpers.)
- `useRecipes` — TanStack Query over `/api/catalogue` (`RecipeSummary[]`); on `/`, `/recipes` and `/atlas` the cache is seeded server-side (`CatalogueBoundary`). `staleTime: 5min` (set on the QueryClient default in `Providers`).
- `useFavorites` — `localStorage`-backed `Set<string>` under `"nieves-favorites"` (the key predates the "Saved" rename; never change it, or everyone's saved recipes vanish).
- `useCookedStamps` — fetches `passport_stamps`, builds a `PassportSummary` (gated on `useSessionReady`).
- `useLogCook` / `useUndoCook` (both in `hooks/useLogCook.ts`) — mutations that insert/delete a stamp and compute the resulting `CookTier` (`new_country` | `new_recipe` | `repeat`) and any newly unlocked title; they peek at the cached recipe list (via `recipesQueryKey()`) to map country → region.
- `useCookProgress` — derives progress against the next tier.
- `useStepPointer` — cook mode's place in the method (current step, Done, Back, go to a step). Owned by `RecipeDetail` and shared by `StickyStepCard` and `InstructionGroupList` so the card and the list agree on the current step (audit 2026-11 C3).
- `useJournalPrefetch` — returns `onPointerEnter`/`onFocus` handlers for a link to `/journal` and warms the cook's custom stamp WebPs on idle; used by the navbar's Journal link.
- `useTheme` / `useIsSepia` / `setTheme` / `initTheme` (`hooks/useTheme.ts`) — `useSyncExternalStore`-backed theme store; `ThemeToggle` calls `setTheme`.
- `useUnitPref` — metric/imperial unit toggle (localStorage).
- `useMapTopology` — fetches and memoizes the world topology JSON.
- `useChoroplethFill` — memoized region-density fill function for the map.
- `useMobileMapPosition` — drives the mobile map's pan/zoom state.
- `useIsMobile` — viewport breakpoint helper.
- `useElementInViewport`, `usePageTimer`, `useWakeLock` — viewport-intersection helper, recipe page dwell timer, and screen wake-lock for cook mode.

When adding a recipe, insert a row into `public.recipes` and ensure `country` matches the `properties.name` from `world-atlas` GeoJSON. If you ship a custom country stamp asset, also add it to `CUSTOM_STAMPS` in `lib/passport-stamps.ts` and it will be prefetched automatically (`hooks/useJournalPrefetch.ts` reads that map via `getCustomStampSrc`).

### Security

- **Secrets:** only the public anon key and Turnstile **site** key reach the client (both `NEXT_PUBLIC_*`). The service role key is used solely in `scripts/seed-recipes.ts` and must never be imported into app code. The Supabase project URL appearing in `next.config.ts`/CSP is public, not a secret.
- **Only one script may write to the recipe catalogue: `scripts/seed-recipes.ts`.** It seeds the hand-authored files in `data/recipes/` and nothing else. `scripts/seed-mock.ts` was deleted on 2026-09-03 because it upserted 21 fabricated `mock-*` recipes straight into whichever project `.env.local` named — production, in practice — with no environment guard or confirmation. The catalogue was purged of exactly that junk on 2026-09-02. **Do not reintroduce a seeding script that writes rows with no source file in `data/recipes/`.**
- **Response headers** are set in `next.config.ts#headers()` for all paths: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, and HSTS (`max-age=63072000; includeSubDomains; preload`).
- **CSP** is currently `Content-Security-Policy-Report-Only` (it reports violations but does not block). It allows `self`, Cloudflare Turnstile (`challenges.cloudflare.com`), Google Fonts, Unsplash images, and the Supabase project origin (https + wss). Before promoting it to an enforcing `Content-Security-Policy`, exercise the app and confirm the report log is clean — note `script-src` still includes `'unsafe-inline'`, which weakens it.
- **Database:** RLS is enabled on every table; `passport_stamps` writes are owner-scoped and rate-limited by the trigger in `scripts/migrations/2026-05-05-rate-limit-stamps.sql`. `recipes` has no write policy, so the app can only read it.

### Map (`components/WorldMap.tsx`)

`WorldMap` is a thin dispatcher: it reads `useIsMobile()` and renders `WorldMapDesktop` or `WorldMapMobile`. Desktop and mobile have diverged enough (gestures, layout, bottom-sheet vs sidebar) to warrant separate implementations; shared mobile canvas pieces live in `components/map/` (`MobileMapCanvas`, `MapCoachmark`, `MapLegendChip`). On phones the bottom chrome is one paper dock (first-visit hint, region rail with counts, "N recipes from M countries · See all") and the map key is a small chip under the breadcrumb; the sheet and empty-filter banner sit above the dock's measured height (audit F12, mobile atlas spec "Bottom dock"). When you change map behavior, check whether it belongs in one or both.

Both use `react-simple-maps` with `world-atlas` GeoJSON fetched at runtime from a CDN (cached via `useMapTopology`). Two-level drill-down:
1. Click a region → zooms to region, shows country markers and the recipe sidebar (mobile: bottom sheet).
2. Click a country marker → filters the sidebar; clicking a recipe opens it as an overlay (intercepting route → `RecipeModal`).

Other map UI:
- `MapSearch` — focus-driven expanding search input that dims the map.
- `ChoroplethLegend` — density legend.
- Keyboard zoom (`+`/`−`/`↺`).
- Choropleth fill is **quantized to a zoom band** before recomputing, to avoid recreating fill functions on every zoom delta. `getFill` blends from a light warm tone toward `CHOROPLETH_BASE` (or `SEPIA_CHOROPLETH_BASE`) by recipe density per region.

### Client vs Server Components

Everything in `components/` is a Client Component (`"use client"`) because it uses hooks, browser APIs, or interactive state, except `CatalogueBoundary.tsx` (async Server Component). Server Components: `app/page.tsx`, `app/recipes/page.tsx`, `app/recipes/[slug]/page.tsx`, `app/@modal/(.)recipes/[slug]/page.tsx`, `app/about/page.tsx`. `app/layout.tsx` is a Server Component that renders the Client `Providers` (TanStack Query + `PassportOverlayProvider`) and `Navbar`, and accepts the `@modal` parallel slot as a prop.

### Theming (parchment + sepia)

Two warm modes, no true dark mode. State lives in `hooks/useTheme.ts` (a `useSyncExternalStore` store: `useTheme`/`useIsSepia` to read, `setTheme` to write); `components/ThemeToggle.tsx` is the UI. Persists to `localStorage` under `nieves-theme`.

- The selected theme is applied via `document.documentElement.dataset.theme = 'sepia'`.
- A tiny **blocking script in `<head>`** (`app/layout.tsx`) reads localStorage before hydration to prevent FOUC.
- **The frosted site background** (`components/SiteGround.tsx`, spec 2026-09-25 §6.3): a faint, blurred copy of the hero painting behind every page, from one ~1 KB WebP per theme in `public/home/frost/` with colour baked in (never a CSS `filter`). Day scrolls with the page, night stays fixed. It sits at `z-index: -1` inside a `relative isolate` `<body>`, so **page wrappers must not paint an opaque `bg-parchment`** over it (RecipeDetail's root, `/journal` and their loading states were cleared). Panels stay solid paper; see-through panels were rejected.
- The passport is treated as a physical object — its paper does not change color when the room lights dim. Use the `passport-paper` / `passport-light` classes to lock parchment tokens regardless of theme.
- Sepia overrides for built-in Tailwind classes (`bg-white`, `text-white`, `border-white`, shadow tints, gradient stops, scrollbars, etc.) live at the bottom of `app/globals.css`. When you introduce a new utility class that breaks contrast in sepia, add a targeted override there rather than touching every call site.

### Design tokens

Custom Tailwind v4 theme tokens defined in `app/globals.css` under `@theme`:
- Colors: `parchment`, `parchment-dark`, `terracotta`, `terracotta-lit`, `turmeric`, `paprika`, `sage`, `teal`, `brown-dark/medium/light`, `surface`, `surface-alt`, `map-base`, `line`, `night`.
- Fonts: `font-heading` (Newsreader, variable, `opsz` axis, normal + italic), `font-body` (Hanken Grotesk, full variable weight axis; the navbar links use 450), `font-stamp` (Cutive Mono, unchanged), self-hosted and cut to the letters and weights we use by `scripts/subset-fonts.py` (Newsreader is declared in `globals.css` so roman and italic share a family; the others use `next/font/local`). A separate self-hosted `@font-face` ("Pbuh Naskh", `public/fonts/pbuh-naskh.woff2`) sits first in both the heading and body stacks and draws only the ﷺ glyph (U+FDFA via `unicode-range`), because neither Newsreader nor Hanken Grotesk contains it.
- Stamp ink CSS vars (`--stamp-ink-brown`, `-navy`, `-forest`, `-charcoal`, `-wine`, `-slate`, `-terracotta`) for procedurally-generated stamp art.
- `--map-vignette` — warm shadow tint at viewport edges, deeper in sepia.

Use these tokens (e.g. `bg-parchment`, `text-terracotta`) rather than raw hex values.

**Token names lie — read the value, not the name.** The 2026-09 "Glazed Folio" revamp was a *value-level remap*: the old token names were kept but repointed at a teal + mist palette (the same keep-the-name trick the Courtyard and Teal & Ember swaps used before it). Do NOT "fix" a token because its name looks like an older palette; check its `@theme` value first. Specifically:
- `teal` **is teal** (`#337677` in light; at night the fill is `#2A6364` and `.text-teal` is lifted to `#8CC3C1` for legibility) and is theme-aware. `bg-teal`/`text-teal` are the correct, adaptive way to paint teal links and button fills. There is also a literal `cobalt` token: it is **theme-stable** — fixed at `#337677`, not redefined at night, so it renders identically in both themes rather than being undefined at night — and now holds the same teal value. Prefer `teal` for anything that must adapt across the swap; reach for `cobalt` (and `cobalt-deep`, `#1B4345`) only where the fixed literal is the point, e.g. the navbar/footer bands.
- `surface`/`surface-alt`/`parchment`/`parchment-dark` are **theme-aware** semantic surfaces (their light values *are* mist/deep-mist; they flip to dark night-teal panels in sepia). `cream`/`cream-deep` are **light-only literals**, now holding mist — using them for a card/surface breaks the night theme. Use `surface`/`parchment` for adaptive surfaces; reserve `cream` for elements meant to stay light in all themes.
- `turmeric` repoints at terracotta and is **theme-aware** (`#B4532E` day, `#F0A988` night) — **there is no yellow anywhere in this palette**. `brass` is a separate, **theme-stable** literal fixed at `#B4532E` in both themes (no night value of its own); pairing it with another theme-stable ground (`cobalt`/`cobalt-deep`) needs a hand bridge — see the "Phase-1 bridge" comment block in `app/globals.css`. `olive` (`#4E6366`) is likewise theme-stable: it reads fine as text on a `cream` card in both themes, but not as text directly on the night paper or a raised night surface — use `brown-medium` there instead (no bridge rule exists; the Phase-1 bridge block in `app/globals.css` records why).
- `brown-dark`/`brown-medium`/`brown-light` are the teal-ink ramp (not brown), `sage`/`paprika` are soft sea-grey/deeper-terracotta — all theme-aware. Brown text is correct Glazed Folio ink, not a legacy tell.
- New tokens added in the 2026-09 remap: `line` (`#CAD9D6` day / `#2C5153` night, hairlines), `night` (`#1B4345`, theme-stable — the footer band reads the same in both themes), `terracotta-lit` (`#F0A988`, light terracotta for accents on dark grounds).

Consequently: the site is **one** palette, not two. Legacy-named classes on interior pages are teal/mist via the remap. Real inconsistencies are *component-level* (hand-rolled pills/eyebrows vs the `components/courtyard` `Button`/`Eyebrow` primitives), not color. Note that form controls (search bar, `FilterPanel` triggers, chips) are intentionally `rounded-full` to match each other and MapSearch; the `Button` primitive is `rounded-md` and is for CTAs — do not unify these.

### Image guidelines

All static images in `public/` are WebP. When adding new images (wallpapers, stamps, icons, recipe photos that are bundled rather than remote), follow these rules:

1. **Format: WebP only.** Drop the source `.png`/`.jpg` into `public/`, then either run `npm run optimize-images` (converts everything in `public/`) or just `git commit` — a pre-commit hook auto-converts staged PNGs/JPGs that live inside the opt-in folders listed in `.husky/pre-commit` (currently `public/passport-bg/`, `public/stamps/`, `public/passport-tiers/`, and `public/pantry/`). To enable auto-conversion for a new folder, add it to `AUTO_CONVERT_DIRS` in that hook. PNGs in other locations (favicons, OG images, etc.) are left alone.
2. **Render with `next/image`, not CSS `background-image`.** CSS backgrounds bypass Next.js optimization and the browser's preload scanner. Use `<Image fill>` inside a `relative`-positioned parent for full-bleed backgrounds (see `components/passport/Spread.tsx`).
3. **Always set `sizes`.** This tells Next.js's image optimizer which width variants to generate. Without it, the browser downloads the largest variant. Match the actual rendered size, e.g. `sizes="(max-width: 640px) 100px, 140px"`.
4. **Use `priority` for above-the-fold images** (hero, first card, modal cover). Use `placeholder="blur"` with a `blurDataURL` for remote images that load progressively (see `components/RecipeCard.tsx`).
   Exception: `public/pins/` holds Pinterest pins as JPG, because Pinterest's bulk upload asks for PNG or JPEG links. Made by `scripts/pinterest/` with the `addpin` skill (`check.py` lists photos with no pin, `pins.py` is the text, `render_pins.py` draws the missing ones, `schedule.py` gives them dates and writes the upload spreadsheet, `schedule.csv` is the record); new design or photo = new number (`<slug>-2.jpg`).
5. **Use `unoptimized` for tiny fixed-size icons** (under ~80 KB at the size they actually render). Going through `/_next/image` adds cold-start latency without producing a smaller variant. See the stamp images in `components/passport/CountryStampSlot.tsx`.
6. **Preload assets that live behind a click.** Anything inside a modal/overlay (passport booklet, dialog, etc.) is unknown to the browser until the user opens it, so it loads on-demand. For these, prefetch on `requestIdleCallback` and on `onPointerEnter` of the trigger — see `hooks/useJournalPrefetch.ts` (built on `prefetchOne` in `lib/passport-prefetch.ts`). When you add a new custom country stamp, add it to `CUSTOM_STAMPS` in `lib/passport-stamps.ts` (the hook reads this map automatically).
7. **Never overwrite an image in place — give a replacement a new filename.** `next.config.ts` caches optimized images for 31 days (`images.minimumCacheTTL`), because files in `public/` are served `max-age=0` and the 60s default meant nearly every visit re-resized every photo. The cost: an image replaced under the same name keeps showing the old version for up to a month. Swap `<slug>-hero.webp` → `<slug>-hero-2.webp`, repoint the recipe (and reseed), and `git rm` the old file.

For raster source assets, prefer dimensions close to the largest size they'll render at — oversized sources waste bytes even after WebP conversion.

## Where the reasoning lives

Code says what the app does; these say why, and what was deliberately rejected.
Read the relevant one before reopening a settled decision.

- `docs/design/` — the brand voice and the Courtyard design language. The live visual spec.
- `docs/superpowers/specs/` — per-feature design rationale, dated. The cook's journal rules
  cited above live here, as do the stamp-grammar specs, the pantry design, and the
  business-validation strategy. Named companions to `docs/stamps/SPEC.md`.
- `docs/memory/` — accumulated working conventions and workstream state, indexed by
  `docs/memory/MEMORY.md`. Notes, not specification: where one contradicts this file,
  the code, or a spec, those win.
- `docs/retired/` — surfaces that were deliberately parked. Read before building on one.
- `docs/audits/`, `docs/plans/` — point-in-time reviews and shipped plans. Historical.

The step-by-step implementation plans under `docs/superpowers/plans/` are intentionally
untracked: they described how already-shipped work was built, and the code superseded them.

## Design Context

### Users
Curious home cooks who browse globally as much as they cook. They use Nieves's Kitchen on weekends and evenings on a laptop or tablet, often in a relaxed "what should I explore tonight?" mindset. The job is part practical (find a recipe to make), part imaginative (travel through food, collect a culinary journey via the passport feature). Enthusiastic generalists who want to feel guided, inspired, and quietly proud of what they've tried.

### Brand Personality
**Three words:** warm, considered, well-traveled.

The voice is that of a thoughtful friend who has collected recipes from trips, tucks them into a linen-bound book, and writes short notes in the margins. Confident but never loud. Generous with context without turning into a blog essay. Editorial in craft, personal in voice.

Emotional goals: welcomed in (warm, inviting), taken seriously (considered, editorial), subtly accomplished as the passport fills up.

### Aesthetic Direction
A blend of three references, in descending weight:

1. **Printed cookbook / editorial** (primary) — large serif display type, generous margins, drop caps and pull quotes where they earn their place, room for photography to breathe. Confident headlines, quiet body text, intentional whitespace.
2. **Vintage passport & postal** (signature accents) — stamps, postmarks, ticket-stub perforations, ledger lines, embossed-looking seals, monospace date-stamps. Reserved for the passport feature and journey moments; NOT sprayed across the whole app.
3. **Modern Nordic restraint** (discipline layer) — clean grids under the warmth, generous negative space, a tight palette used intentionally, no ornament for its own sake. Prevents "cookbook + passport" from tipping into kitsch.

**Theme:** Two warm modes, no true dark mode.
- **Parchment** (light, default): `#F4F7F6` with terracotta/sage/teal accents.
- **Sepia** (warm-dark, "Glazed Folio at night"): deep night-teal paper, pale mist text, light-terracotta accents — leather-bound-book feel, not a tech dashboard. No yellow or gold anywhere in the palette.

**Anti-references** (explicitly NOT this):
- Not SaaS / dashboard: no card-grid monotony, no neutral grays, no productivity-app feel.
- Not food-delivery: no commerce UI, aggressive CTAs, or coupon-bright colors.
- Not rustic / kitsch: no chalkboard fonts, burlap textures, or country-kitchen energy.

### Design Principles
1. **Publication, not product.** Every screen is a magazine spread: typographic hierarchy first, whitespace respected, photography given room. Affordances are earned, not sprinkled.
2. **The passport is the soul.** Stamps and postal details are the signature visual language, but live inside the passport and journey moments. Scarcity is what makes them feel collectible.
3. **Warm restraint.** Warm palette, disciplined composition. 60-30-10 intentionality, tint neutrals toward the warm hue, never pure black/white.
4. **Typography does the heavy lifting.** A serif display face and refined body face handle hierarchy. No ornament to prop up weak typography. (Current pairing: Newsreader + Hanken Grotesk, with Cutive Mono for postal/stamp accents.)
5. **Delight at milestones, calm everywhere else.** Motion, confetti, and flourish are reserved for moments that matter (unlocking a region, earning a stamp, completing a journey). The rest of the app is quiet on purpose.

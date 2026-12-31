'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ChevronDown, Search, X } from 'lucide-react';
import RecipeCard from '@/components/RecipeCard';
import { useRecipes } from '@/hooks/useRecipes';

// FilterPanel pulls in framer-motion and rc-slider (plus rc-slider's CSS).
// Defer it so the recipe grid paints without blocking on those bytes.
const FilterPanel = dynamic(() => import('@/components/FilterPanel'), {
  ssr: false,
  loading: () => null,
});
import RamadanSearchLink from '@/components/RamadanSearchLink';
import { useCountMiss } from '@/hooks/useCountMiss';
import { useFavorites } from '@/hooks/useFavorites';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useCookedRecipeSlugs } from '@/hooks/useCookedRecipeSlugs';
import { usePageParams, replaceParams, useUrlFilters } from '@/hooks/useUrlFilters';
import { applyFilters, countActiveFilters, DEFAULT_FILTERS, DIET_LABELS, tagLabel } from '@/lib/filters';
import { searchRecipes } from '@/lib/search/search';
import { COLLECTIONS, collectionBySlug, type Collection } from '@/lib/collections';
import { compareNewest } from '@/lib/recipes/newest';
import { Button, Chip, Eyebrow } from '@/components/courtyard';
import type { MealFilter, RecipeSummary } from '@/lib/types';

type SortOption = 'best' | 'newest' | 'title' | 'protein-desc' | 'time-asc' | 'calories-asc' | 'region';

/* "Newest first" is a real sort on created_at, which the database sets on
   first insert and seed-recipes never writes, so a re-seed keeps a recipe's
   date (spec §7). It replaced "Default", which was A to Z under a name that
   said nothing. */
const SORT_LABELS: Record<SortOption, string> = {
  'best':         'Best match',
  'newest':       'Newest first',
  'title':        'A to Z',
  'protein-desc': 'Most protein',
  'time-asc':     'Quickest',
  'calories-asc': 'Lowest calories',
  'region':       'By region',
};

const MEAL_LABELS: Record<Exclude<MealFilter, 'all'>, string> = {
  main:    'Mains',
  breakfast: 'Breakfast',
  dessert: 'Desserts',
  drink:   'Drinks',
  side:    'Sides',
};

type FilterChipData = { key: string; label: string; onClear: () => void };

/* Short chip labels for the collection row (amended spec §7); the long
   editorial titles stay in lib/collections for the shelf header. "Travels"
   is excluded below since it links out to /atlas, not a filter here. */
const COLLECTION_CHIP_LABEL: Record<string, string> = {
  'first-time': 'First time cooking',
  'high-protein': 'High protein',
  sides: 'Sides',
  sweets: 'Sweets & bakes',
  sunnah: 'From the Prophet’s ﷺ table',
};

/** Sets or clears `?collection=` on the current URL while keeping every
    other param (q, country, region, etc.) untouched. */
function collectionChipHref(slug: string | null, params: URLSearchParams, pathname: string): string {
  const next = new URLSearchParams(params.toString());
  if (slug) next.set('collection', slug);
  else next.delete('collection');
  const qs = next.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

/** Pill chip matching FilterPanel's vocabulary, with a remove affordance. */
function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      aria-label={`Remove filter: ${label}`}
      className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-parchment-dark/60 border border-brown-light/40 text-[12px] font-medium text-brown-dark hover:border-terracotta/60 hover:bg-terracotta/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terracotta"
    >
      <span className="leading-none">{label}</span>
      <X size={11} strokeWidth={2.25} className="text-brown-medium group-hover:text-terracotta transition-colors" />
    </button>
  );
}

function sortRecipes(recipes: RecipeSummary[], sort: SortOption): RecipeSummary[] {
  const sorted = [...recipes];
  switch (sort) {
    case 'newest':
      return sorted.sort(compareNewest);
    case 'title':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'protein-desc':
      return sorted.sort((a, b) => b.nutrition.protein - a.nutrition.protein);
    case 'time-asc':
      return sorted.sort((a, b) => a.time.total - b.time.total);
    case 'calories-asc':
      return sorted.sort((a, b) => a.nutrition.calories - b.nutrition.calories);
    case 'region':
      return sorted.sort((a, b) => (a.region ?? '').localeCompare(b.region ?? ''));
    default:
      return sorted;
  }
}

function RecipesPageInner() {
  const { data: recipes = [], isLoading, isError, refetch } = useRecipes();
  const [favorites] = useFavorites();
  const cookedRecipeSlugs = useCookedRecipeSlugs();
  const pathname = '/recipes';
  const params = usePageParams(pathname);
  const [filters, setFilters] = useUrlFilters(pathname);
  const [chosenSort, setSort] = useState<SortOption | null>(null);
  const isPhone = useIsMobile();

  /* ── Search state ── */
  /* Seeded from ?q= in the first render, not an effect, so the server's HTML
     already holds the searched list (audit F5). */
  const searchQuery = params.get('q') ?? '';
  const [searchInput, setSearchInput] = useState(searchQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* A search that arrives by link (the navbar's box, a tag, Back) fills the
     field, unless the cook is typing in it. */
  useEffect(() => {
    if (document.activeElement !== inputRef.current) setSearchInput(searchQuery);
  }, [searchQuery]);

  /* ?focus=search (the navbar's search icon): focus the input, then drop just
     that param so the next click on the icon re-fires this. */
  const focusParam = params.get('focus');
  useEffect(() => {
    if (focusParam !== 'search') return;
    inputRef.current?.focus();
    replaceParams((p) => { p.delete('focus'); return p; });
  }, [focusParam]);

  const commitSearch = useCallback((value: string) => {
    // A recipe opened over the list has its own address; leave that alone.
    if (window.location.pathname !== '/recipes') return;
    replaceParams((p) => {
      if (value.trim()) p.set('q', value.trim());
      else p.delete('q');
      return p;
    });
  }, []);

  /* 200ms after typing stops. `replaceParams` reads the live address, so a
     chip tapped inside that window keeps its own change. */
  const handleSearchChange = useCallback((value: string) => {
    setSearchInput(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null;
      commitSearch(value);
    }, 200);
  }, [commitSearch]);
  /* A card clicked before the pause is up: write the search first, or the late
     write lands in the middle of opening the recipe and cancels it. */
  const flushSearch = () => {
    if (!debounceRef.current) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = null;
    commitSearch(searchInput);
  };
  useEffect(() => () => { if (debounceRef.current) clearTimeout(debounceRef.current); }, []);

  const clearSearch = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setSearchInput('');
    commitSearch('');
    inputRef.current?.focus();
  }, [commitSearch]);

  const activeCountry = params.get('country');
  const activeCollection = useMemo(() => {
    const slug = params.get('collection');
    return slug ? collectionBySlug(slug) ?? null : null;
  }, [params]);

  const hasSearch = searchQuery.trim().length > 0;
  /* While searching, the best match leads until the cook picks another order. */
  const sort: SortOption = chosenSort && (chosenSort !== 'best' || hasSearch) ? chosenSort : hasSearch ? 'best' : 'newest';

  /* ── Search → country → collection → filters → sort ── */
  const search = useMemo(() => searchRecipes(recipes, searchQuery), [recipes, searchQuery]);
  useCountMiss(searchQuery, recipes.length > 0 && hasSearch && search.hits.length === 0 && !search.leftOut);
  const why = useMemo(() => new Map(search.hits.map(h => [h.recipe.id, h.why])), [search]);
  const searched = useMemo(() => {
    const found = search.hits.map(h => h.recipe);
    return activeCountry ? found.filter(r => r.country === activeCountry) : found;
  }, [search, activeCountry]);
  const pool = useMemo(
    () => (activeCollection?.includes ? searched.filter(activeCollection.includes) : searched),
    [searched, activeCollection],
  );
  const filteredRecipes = useMemo(() => sortRecipes(applyFilters(pool, filters), sort), [pool, filters, sort]);

  const activeFilterCount = countActiveFilters(filters);

  const clearParam = useCallback((key: string) => replaceParams((p) => { p.delete(key); return p; }), []);
  const clearCountry = useCallback(() => clearParam('country'), [clearParam]);
  const clearCollection = useCallback(() => clearParam('collection'), [clearParam]);
  /** Drop everything but the search. */
  const widen = useCallback(() => replaceParams((p) => new URLSearchParams(p.get('q') ? { q: p.get('q')! } : {})), []);

  /* ── Active-filter chips: every dimension narrowing the catalogue ── */
  const chips = useMemo<FilterChipData[]>(() => {
    const list: FilterChipData[] = [];

    if (hasSearch) {
      list.push({ key: 'search', label: `“${searchQuery.trim()}”`, onClear: clearSearch });
    }
    if (activeCountry) {
      list.push({ key: `country:${activeCountry}`, label: activeCountry, onClear: clearCountry });
    }
    filters.regions.forEach(region => {
      list.push({
        key: `region:${region}`,
        label: region,
        onClear: () => setFilters({ ...filters, regions: filters.regions.filter(r => r !== region) }),
      });
    });
    if (filters.mealType !== 'all') {
      list.push({
        key: 'mealType',
        label: MEAL_LABELS[filters.mealType],
        onClear: () => setFilters({ ...filters, mealType: 'all' }),
      });
    }
    if (filters.maxTime !== null) {
      list.push({
        key: 'maxTime',
        label: `${filters.maxTime} min or less`,
        onClear: () => setFilters({ ...filters, maxTime: null }),
      });
    }
    if (filters.easy) {
      list.push({ key: 'easy', label: 'Easy', onClear: () => setFilters({ ...filters, easy: false }) });
    }
    filters.diets.forEach(diet => {
      list.push({
        key: `diet:${diet}`,
        label: DIET_LABELS[diet],
        onClear: () => setFilters({ ...filters, diets: filters.diets.filter(d => d !== diet) }),
      });
    });
    if (filters.minProtein > 0) {
      list.push({
        key: 'minProtein',
        label: `${filters.minProtein}g protein or more`,
        onClear: () => setFilters({ ...filters, minProtein: 0 }),
      });
    }
    if (filters.maxCalories !== null) {
      list.push({
        key: 'maxCalories',
        label: `${filters.maxCalories} kcal or less`,
        onClear: () => setFilters({ ...filters, maxCalories: null }),
      });
    }
    filters.tags.forEach(tag => {
      list.push({
        key: `tag:${tag}`,
        label: tagLabel(tag),
        onClear: () => setFilters({ ...filters, tags: filters.tags.filter(t => t !== tag) }),
      });
    });

    return list;
  }, [hasSearch, searchQuery, activeCountry, filters, setFilters, clearSearch, clearCountry]);

  const isFiltered = chips.length > 0 || activeCollection !== null;
  const showingCount = filteredRecipes.length;
  const totalCount = recipes.length;
  const countNoun = `recipe${showingCount === 1 ? '' : 's'}`;

  // One Filters trigger, placed by viewport: in the chip row from sm, beside
  // the sort on phones (S3). Chosen in JS, not CSS, so the panel (and its
  // drawer state) mounts once. It is client-only anyway (ssr: false).
  const filterPanel = (
    <FilterPanel
      filters={filters}
      onChange={setFilters}
      activeFilterCount={activeFilterCount}
      pool={pool}
      searched={searched}
      variant="chip"
    />
  );

  return (
    <div onClickCapture={flushSearch} className="max-w-6xl mx-auto px-4 sm:px-8 pt-5 pb-10 sm:pt-7 sm:pb-14">
      {/* ── Editorial header ── */}
      <header className="max-w-3xl">
        <Eyebrow tone="terracotta">The Catalogue &middot; Nieves&#39;s Kitchen</Eyebrow>
        <h1 className="mt-2.5 font-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-brown-dark tracking-tight leading-[1.05]">
          The recipes so far
        </h1>
        <p className="mt-2.5 max-w-[54ch] text-brown-medium text-base sm:text-lg italic leading-relaxed">
          A collection that grows one dish at a time. Each one{' '}
          <Link
            href="/promise"
            className="not-italic underline decoration-brown-light/40 underline-offset-2 hover:text-brown-dark transition-colors"
          >
            halal
          </Link>
          , cooked in my kitchen, and written down the way I actually make it.
        </p>
      </header>

      {/* Controls, in one order at every width (spec §7, audit F11): search
          alone on its row; the collection chips with Filters as the last
          chip; the shelf header and active-filter pills when there are any;
          then the count with the sort opposite it, over an ink rule that
          heads the list. Lives outside the max-w-3xl header so it spans the
          grid width. */}
      <div className="mt-6">
        {/* ── Search bar ── */}
        <div className="relative w-full min-w-0">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-medium pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={searchInput}
            onChange={e => handleSearchChange(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape') clearSearch(); }}
            placeholder="Try “quick chicken” or “no meat”"
            aria-label="Search recipes"
            className="w-full h-11 bg-surface ring-1 ring-line rounded-full pl-11 pr-10 text-base sm:text-sm text-brown-dark placeholder:text-brown-medium focus:outline-none focus:ring-2 focus:ring-teal transition-shadow"
          />
          {searchInput && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-brown-medium hover:text-brown-dark hover:bg-parchment-dark transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* ── Collection chips: "All recipes" plus every collection that
              filters this page (travels excludes itself; it links to /atlas
              instead), then the Filters trigger as one more chip. A
              collection chip sets/clears ?collection= while keeping every
              other param, so search and country presets survive a click.
              Phones: one swipeable row running to the screen edges, and
              Filters moves beside the sort, so three rows of chips no
              longer push the first recipe down (audit 2026-11 S3). ── */}
        <div
          className="mt-4 -mx-4 px-4 flex flex-nowrap items-center gap-2 overflow-x-auto scrollbar-quiet [&>*]:shrink-0 [&>*]:whitespace-nowrap sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
          role="group"
          aria-label={isPhone ? 'Collections' : 'Collections and filters'}
        >
          <Chip href={collectionChipHref(null, params, pathname)} active={!activeCollection}>
            All recipes
          </Chip>
          {COLLECTIONS.filter(c => c.includes !== null).map(c => (
            <Chip
              key={c.slug}
              href={collectionChipHref(c.slug, params, pathname)}
              active={activeCollection?.slug === c.slug}
            >
              {COLLECTION_CHIP_LABEL[c.slug] ?? c.title}
            </Chip>
          ))}
          {!isPhone && filterPanel}
        </div>
      </div>

      {/* ── Collection shelf header: a place you're browsing, not a filter.
            One band hung on the collection's accent. ── */}
      {activeCollection && (
        <div className="mt-7">
          <Eyebrow tone="terracotta" className="mb-2">Collection</Eyebrow>
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5">
            <h2 className="min-w-0 font-heading text-2xl sm:text-3xl font-normal text-brown-dark leading-snug">
              {activeCollection.title}
            </h2>
            <button
              type="button"
              onClick={clearCollection}
              aria-label="Leave this collection"
              className="flex items-center gap-1.5 text-[14px] text-brown-medium hover:text-brown-dark transition-colors"
            >
              <X size={16} aria-hidden="true" />
              All recipes
            </button>
          </div>
          <p className="mt-1.5 text-base text-brown-medium leading-relaxed max-w-2xl">
            {activeCollection.description}
          </p>
        </div>
      )}

      {/* ── Active filter chips: every dimension narrowing the catalogue ── */}
      {chips.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {chips.map(c => (
            <FilterChip key={c.key} label={c.label} onClear={c.onClear} />
          ))}
        </div>
      )}

      <RamadanSearchLink query={searchQuery} className="mt-4" />

      {search.corrected && search.hits.length > 0 && (
        <p className="mt-5 text-[15px] text-brown-dark" role="status">
          Showing results for <strong className="font-semibold">{search.corrected}</strong>.
        </p>
      )}

      {/* ── Count, with the sort opposite it, over the rule that heads the
            list. The sort is a quiet text select; 16px on phones so iOS
            doesn't zoom on focus. ── */}
      <div className="mt-5 mb-0 sm:mb-6 flex min-h-11 items-center justify-between gap-4 border-b border-brown-dark pb-1">
        <span
          className="text-[14px] font-medium text-brown-dark nums-tabular"
          aria-live="polite"
        >
          {isLoading
            ? 'Gathering…'
            : isFiltered
              ? <>{showingCount} of {totalCount}<span className="max-sm:sr-only"> {countNoun}</span></>
              : `${showingCount} ${countNoun}`}
        </span>
        <div className="flex items-center gap-3">
        {isPhone && filterPanel}
        {!isLoading && !isError && filteredRecipes.length > 1 && (
          <label className="relative flex items-center text-brown-dark">
            <span className="sr-only">Sort recipes</span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="h-11 appearance-none bg-transparent pl-2 pr-6 text-right font-body text-base sm:text-[14px] text-brown-dark cursor-pointer rounded-sm focus:outline-none focus-visible:outline-2 focus-visible:outline-teal"
            >
              {Object.entries(SORT_LABELS).filter(([value]) => value !== 'best' || hasSearch).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-0 text-brown-medium" aria-hidden="true" />
          </label>
        )}
        </div>
      </div>

      {/* ── Content ── */}
      {isError ? (
        <div className="text-center py-20">
          <p className="font-heading text-xl text-brown-dark mb-2">Something went wrong</p>
          <p className="text-brown-medium text-base mb-5">The recipes didn&apos;t come through. It&apos;s likely a connection issue on our end or yours.</p>
          <Button variant="primary" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-3" aria-busy="true" aria-live="polite">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse flex items-start gap-3.5 border-b border-line py-3.5 sm:block sm:border-0 sm:py-0">
              <div className="aspect-square w-[120px] shrink-0 bg-parchment-dark sm:aspect-[3/2] sm:w-auto" />
              <div className="min-w-0 flex-1">
                <div className="sm:mt-3.5 sm:border-t sm:border-brown-dark sm:pt-2.5">
                  <div className="h-3 w-1/3 rounded bg-parchment-dark" />
                </div>
                <div className="mt-2 h-5 w-3/4 rounded bg-parchment-dark" />
                <div className="mt-2 h-3.5 w-full rounded bg-parchment-dark" />
                <div className="mt-1.5 h-3.5 w-2/3 rounded bg-parchment-dark" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredRecipes.length === 0 ? (
        <NothingFound
          query={hasSearch ? searchQuery.trim() : null}
          collection={activeCollection}
          narrowed={activeFilterCount > 0 || activeCountry !== null}
          withoutFilters={search.hits.length}
          closest={search.closest}
          leftOut={search.leftOut}
          onWiden={widen}
          onClearSearch={clearSearch}
        />
      ) : (
        /* Phones: a ruled contents list, one row per recipe (each row draws
           its own hairline). From sm up: the ruled card grid. Spec §7. */
        <section aria-label="Recipes">
        <h2 className="sr-only">Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-3">
            {filteredRecipes.map((recipe: RecipeSummary, index: number) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorited={favorites.has(recipe.id)}
                isCooked={cookedRecipeSlugs.has(recipe.id)}
                priority={index < 3}
                listOnPhone
                why={hasSearch ? why.get(recipe.id) : null}
              />
            ))}
        </div>
        </section>
      )}
    </div>
  );
}

/** Nothing on the list: say why, and leave a way forward. */
function NothingFound({ query, collection, narrowed, withoutFilters, closest, leftOut, onWiden, onClearSearch }: {
  query: string | null;
  collection: Collection | null;
  narrowed: boolean;
  /** How many dishes the search finds before the filters. */
  withoutFilters: number;
  closest: RecipeSummary[];
  leftOut: string | null;
  onWiden: () => void;
  onClearSearch: () => void;
}) {
  const hiddenByFilters = query !== null && withoutFilters > 0;
  const emptyCollection = query === null && !narrowed && collection !== null;

  let title = 'No recipes fit all of that';
  let note: string | null = 'Take one filter away and look again.';
  if (emptyCollection) {
    title = collection.emptyCopy ?? 'Nothing here yet';
    note = collection.meanwhile?.emptyNote ?? null;
  } else if (leftOut) {
    title = `Search can’t leave out “${leftOut}” yet`;
    note = 'It can find vegetarian, vegan, gluten-free and dairy-free dishes. For anything else, please check each recipe’s ingredients.';
  } else if (hiddenByFilters) {
    title = `No recipes for “${query}” with these filters`;
    note = `Without them there ${withoutFilters === 1 ? 'is 1' : `are ${withoutFilters}`}.`;
  } else if (query !== null) {
    title = `No recipes for “${query}” yet`;
    note = closest.length > 0 ? 'These come closest.' : 'Try an ingredient, a country, or how you feel like eating: quick, spicy, comforting.';
  }

  return (
    <div className="py-14 text-center sm:py-20">
      <p className="font-heading text-xl text-brown-dark mb-2">{title}</p>
      {note && <p className="text-brown-medium text-base mb-5">{note}</p>}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {emptyCollection && collection.meanwhile && (
          <Button variant="primary" href={collection.meanwhile.href}>{collection.meanwhile.emptyAction}</Button>
        )}
        {!emptyCollection && (narrowed || hiddenByFilters) && <Button variant="primary" onClick={onWiden}>Clear filters</Button>}
        {query !== null && <Button variant={hiddenByFilters ? 'secondary' : 'primary'} onClick={onClearSearch}>Clear search</Button>}
      </div>
      {query !== null && !hiddenByFilters && closest.length > 0 && (
        <div className="mt-10 grid grid-cols-1 text-left sm:grid-cols-2 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-3">
          {closest.map((r) => <RecipeCard key={r.id} recipe={r} listOnPhone />)}
        </div>
      )}
    </div>
  );
}

/**
 * The browse page's client half. No Suspense around it: `page.tsx` renders
 * per request, where useSearchParams needs none, and a boundary here made
 * React stream the cards after a "Gathering recipes…" fallback instead of
 * putting them in the page's first HTML (audit F5).
 */
export default function RecipesBrowse() {
  return <RecipesPageInner />;
}

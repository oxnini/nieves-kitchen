'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import type { Diet, Filters, MealFilter, CulinaryRegion, RecipeSummary } from '@/lib/types';
import { applyFilters, CALORIE_MAX, CALORIE_MIN, countWith, DEFAULT_FILTERS, DIETS, DIET_LABELS, TAG_GROUPS, tagLabel } from '@/lib/filters';
import { COLLECTIONS, type Collection } from '@/lib/collections';
import { useRecipes } from '@/hooks/useRecipes';

const MEAL_OPTIONS: { value: MealFilter; label: string }[] = [
  { value: 'all',     label: 'All'      },
  { value: 'main',    label: 'Mains'    },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'dessert', label: 'Desserts' },
  { value: 'drink',   label: 'Drinks'   },
  { value: 'side',    label: 'Sides'    },
];

const TIME_OPTIONS = [
  { value: null, label: 'Any'       },
  { value: 15,   label: '15 min or less' },
  { value: 30,   label: '30 min or less' },
  { value: 45,   label: '45 min or less' },
  { value: 60,   label: '1 hour or less' },
] as const;

const REGIONS: CulinaryRegion[] = [
  'Western Europe', 'Eastern Europe', 'East Asia', 'Southeast Asia',
  'South Asia', 'Middle East', 'North Africa', 'Sub-Saharan Africa',
  'North America', 'South America', 'Oceania',
];

interface FilterPanelProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  activeFilterCount: number;
  /** The dishes these filters narrow (after any search or collection), so every
      count is the number the page would show. Defaults to the catalogue. */
  pool?: RecipeSummary[];
  /** The dishes before any collection narrows them, for the collection counts. */
  searched?: RecipeSummary[];
  /**
   * 'fab'    — floating action button (used in the mobile map chrome band).
   * 'chip'   — the last chip in the `/recipes` collection row: the same pill
   *            as the courtyard `Chip`, plus the slider icon and the badge.
   * 'map'    — desktop map cluster: pairs with the MapSearch pill, so it shares
   *            its parchment fill, 46px height, and shadow for a matched set.
   */
  variant?: 'fab' | 'chip' | 'map';
}

/* Pill chips — matches the site-wide control vocabulary (navbar, search,
   card tags are all rounded-full). Body font at readable size; width still
   hugs the word. Hover takes the terracotta accent like every other control. */
const CHIP_BASE =
  'inline-flex items-center px-3 py-1.5 rounded-full text-[13px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terracotta';
const CHIP_INACTIVE =
  'bg-transparent text-brown-medium border border-brown-light/35 hover:border-terracotta/60 hover:text-brown-dark';
const CHIP_ACTIVE_TEAL =
  'bg-teal text-parchment border border-teal';

/* Collections are URL presets, not filter state: each chip is a link that
   writes `?collection=` on /recipes (or flies to /atlas for travels). Short
   chip labels and the active fill live here; the long titles stay in
   lib/collections for the shelf headers. */
const COLLECTION_CHIP_LABEL: Record<string, string> = {
  'first-time': 'First time cooking',
  'high-protein': 'High protein',
  sides: 'Sides',
  sweets: 'Sweets & bakes',
  travels: 'From my travels',
  sunnah: 'From the Prophet’s ﷺ table',
};
const COLLECTION_CHIP_ACTIVE: Record<string, string> = {
  'first-time': 'bg-teal text-parchment border border-teal',
  'high-protein': 'bg-terracotta text-parchment border border-terracotta',
  sides: 'bg-sage text-brown-dark border border-sage',
  // Ink fill, pale paper text: the palette has no third accent to spare.
  sweets: 'bg-brown-dark text-parchment border border-brown-dark',
  travels: 'bg-teal text-parchment border border-teal',
  // Deeper terracotta with pale ink (5.8:1 day, 5.6:1 night): distinct from
  // High protein beside it. Dark ink on turmeric read 2.95:1 by day.
  sunnah: 'bg-paprika text-parchment border border-paprika',
};

/* Section kicker — body font small caps, modest tracking, full-opacity
   brown-medium so contrast clears WCAG AA (~7:1 on parchment). */
const SECTION_LABEL =
  'text-[12px] font-semibold uppercase tracking-[0.1em] text-brown-medium';
const SECTION_VALUE =
  'text-[13px] font-semibold text-teal nums-tabular';
const SCALE_LABEL =
  'text-[13px] font-medium text-brown-medium nums-tabular';
/* Tag subgroup label — quieter than SECTION_LABEL, sits above each chip row inside the Tags fieldset. */
const SUBSECTION_LABEL =
  'text-[13px] font-medium text-brown-medium';

export default function FilterPanel({ filters, onChange, activeFilterCount, pool, searched, variant = 'fab' }: FilterPanelProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCollectionSlug = searchParams.get('collection');
  const { data: allRecipes = [] } = useRecipes();

  /* href for a collection chip: its own preset link, unless it is already
     active on /recipes, in which case the link clears the param (single-select
     toggle-off). The map variants are never on /recipes, so they always link in. */
  const collectionHref = useCallback((c: Collection): string => {
    if (c.slug === activeCollectionSlug && pathname === '/recipes') {
      const next = new URLSearchParams(searchParams.toString());
      next.delete('collection');
      const qs = next.toString();
      return qs ? `/recipes?${qs}` : '/recipes';
    }
    // On /recipes a collection joins the filters already set, as its chip in
    // the row above the list does.
    if (c.includes && pathname === '/recipes') {
      const next = new URLSearchParams(searchParams.toString());
      next.set('collection', c.slug);
      return `/recipes?${next.toString()}`;
    }
    return c.href;
  }, [activeCollectionSlug, pathname, searchParams]);
  const [showPulse, setShowPulse] = useState(false);
  const [showMoreTags, setShowMoreTags] = useState(false);

  /* Influence copies (the atlas lists a dish once per country) count once. */
  const dishes = useMemo(() => {
    const seen = new Set<string>();
    return (pool ?? allRecipes).filter((r) => !seen.has(r.id) && seen.add(r.id));
  }, [pool, allRecipes]);
  const count = (patch: Partial<Filters>) => countWith(dishes, filters, patch);
  const showing = applyFilters(dishes, filters).length;
  const onList = pathname === '/recipes';
  const collectionSize = (c: Collection) => {
    const from = onList ? applyFilters(searched ?? allRecipes, filters) : allRecipes;
    return from.filter(c.includes ?? ((r) => r.country !== null)).length;
  };

  /* A slider commits when it is let go: each change rewrites the address bar,
     and Safari limits how often a page may do that. */
  const [draft, setDraft] = useState<{ minProtein?: number; maxCalories?: number }>({});
  const protein = draft.minProtein ?? filters.minProtein;
  const calories = draft.maxCalories ?? filters.maxCalories ?? CALORIE_MAX;
  /* The dialog portals to <body>: on the map the trigger sits inside an
     absolute z-10 control cluster, and a fixed overlay rendered in that
     stacking context paints *below* later map chrome (zoom controls,
     sidebar) — making the backdrop unclickable where they overlap. */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* First-visit pulse on filter FAB — dismissed once filters are opened.
     Inline / map triggers sit in plain sight, so they don't need the hint. */
  useEffect(() => {
    if (variant !== 'fab') return;
    try {
      if (localStorage.getItem('nieves-filters-v2')) return;
      const timer = setTimeout(() => setShowPulse(true), 2000);
      return () => clearTimeout(timer);
    } catch { /* SSR / private browsing */ }
  }, []);

  const dismissPulse = useMemo(() => () => {
    setShowPulse(false);
    try { localStorage.setItem('nieves-filters-v2', '1'); } catch {}
  }, []);

  /* Focus trap: Tab/Shift+Tab cycle within the panel; Escape closes */
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', handleKeyDown);
    /* Auto-focus the close button when panel opens */
    const timer = setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('button')?.focus();
    }, 100);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [open, handleKeyDown]);

  function update(partial: Partial<Filters>) {
    onChange({ ...filters, ...partial });
  }

  function clearAll() {
    onChange(DEFAULT_FILTERS);
  }

  function toggleTag(tag: string) {
    const tags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    update({ tags });
  }

  const hasActiveFilters = activeFilterCount > 0;

  function toggleDiet(diet: Diet) {
    update({ diets: filters.diets.includes(diet) ? filters.diets.filter(d => d !== diet) : [...filters.diets, diet] });
  }

  /* A choice that would leave nothing is not offered, unless it is already on. */
  const tagSize = new Map(TAG_GROUPS.flatMap(g => [...g.tags]).map(t =>
    [t as string, count({ tags: filters.tags.includes(t) ? filters.tags : [...filters.tags, t] })] as const));
  const offered = (tag: string) => filters.tags.includes(tag) || (tagSize.get(tag) ?? 0) > 0;
  const hiddenTagCount = TAG_GROUPS.reduce((sum, group) =>
    sum + [...group.tags].filter(offered).slice(group.visibleCount).filter(t => !filters.tags.includes(t)).length, 0);

  function toggleRegion(region: CulinaryRegion) {
    const regions = filters.regions.includes(region)
      ? filters.regions.filter(r => r !== region)
      : [...filters.regions, region];
    update({ regions });
  }

  return (
    <>
      <button
        ref={triggerRef}
        data-filter-fab
        onClick={() => { setOpen(true); if (showPulse) dismissPulse(); }}
        aria-label={hasActiveFilters ? `Filters, ${activeFilterCount} active` : 'Filters'}
        className={[
          {
            /* Chip (the /recipes collection row, spec §7): the courtyard
               Chip's box, so it sits in that row as one more chip. Its ring
               is an inset shadow like Chip's; the active/inactive branch
               below sets it, never both at once. */
            chip: 'group relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-[15px] py-2 text-brown-dark leading-none transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
            map: 'group relative z-10 inline-flex shrink-0 items-center justify-center gap-2 bg-parchment border text-brown-dark h-[46px] px-4 rounded-full shadow-md hover:shadow-lg transition-[border-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta',
            fab: 'fixed right-3 top-[calc(4.5rem+env(safe-area-inset-top))] sm:right-5 sm:top-auto sm:bottom-6 z-40 inline-flex items-center justify-center gap-2 bg-parchment border text-brown-dark w-[42px] h-[42px] sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full shadow-sm hover:shadow-md transition-[border-color,box-shadow,transform,opacity] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta',
          }[variant],
          hasActiveFilters
            ? {
                chip: 'shadow-[inset_0_0_0_1.5px_var(--color-terracotta)]',
                map: 'border-terracotta ring-2 ring-terracotta/30',
                fab: 'border-terracotta ring-2 ring-terracotta/30',
              }[variant]
            : {
                chip: 'shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1.5px_var(--color-brown-light)]',
                map: 'border-brown-light/20 hover:border-terracotta/60',
                fab: 'border-brown-medium/30 hover:border-terracotta/60',
              }[variant],
        ].join(' ')}
      >
        {showPulse && (
          <span className="absolute inset-0 rounded-full bg-terracotta/15 pointer-events-none animate-[filter-pulse_2s_ease-out_infinite]" />
        )}
        <SlidersHorizontal size={variant === 'chip' ? 16 : 18} className={variant === 'fab' ? 'text-brown-medium shrink-0 sm:w-4 sm:h-4' : 'text-brown-medium shrink-0'} aria-hidden="true" />
        {/* A plain body-font label, sentence case, matching the configurator's
            `.fbtn`. The fab and map variants stay icon-only on mobile, where
            space is tight. */}
        <span className={variant === 'chip'
          ? 'leading-none font-body text-[14px] text-brown-dark'
          : 'hidden sm:inline leading-none font-body text-[14px] text-brown-dark'
        }>Filters</span>
        {hasActiveFilters && (
          <span aria-hidden="true" className={`${variant === 'chip' ? 'flex -my-1' : 'hidden sm:flex'} bg-terracotta text-parchment text-[10px] font-bold w-[18px] h-[18px] rounded-full items-center justify-center leading-none nums-tabular`}>
            {activeFilterCount}
          </span>
        )}
      </button>

      {mounted && createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-brown-dark/30"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Filter recipes"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[min(380px,92vw)] bg-parchment shadow-2xl overflow-y-auto"
            >
              <div className="px-7 py-7">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-heading text-[28px] leading-none font-normal tracking-tight text-brown-dark">Filters</h2>
                    <p className="font-body text-[14px] text-brown-medium mt-2" aria-live="polite">
                      {showing} {showing === 1 ? 'recipe' : 'recipes'}
                    </p>
                  </div>
                  <button onClick={() => setOpen(false)} aria-label="Close filters" className="-mr-2 -mt-1 p-2 hover:bg-parchment-dark rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terracotta">
                    <X size={20} className="text-brown-medium" />
                  </button>
                </div>

                <fieldset className="border-0 p-0 m-0">
                  <legend className={`${SECTION_LABEL} mb-2.5`}>Time</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_OPTIONS.map(opt => {
                      const n = count({ maxTime: opt.value });
                      const on = filters.maxTime === opt.value;
                      if (!on && opt.value !== null && n === 0) return null;
                      return (
                        <Option key={opt.label} on={on} n={opt.value === null ? undefined : n} onClick={() => update({ maxTime: opt.value })}>
                          {opt.label}
                        </Option>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                  <legend className={`${SECTION_LABEL} mb-2.5`}>Diet</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {DIETS.map(diet => {
                      const on = filters.diets.includes(diet);
                      const n = count({ diets: on ? filters.diets : [...filters.diets, diet] });
                      if (!on && n === 0) return null;
                      return <Option key={diet} on={on} n={n} onClick={() => toggleDiet(diet)}>{DIET_LABELS[diet]}</Option>;
                    })}
                  </div>
                  <p className="mt-2.5 text-[13px] text-brown-medium">Every recipe is halal.</p>
                </fieldset>

                {(filters.easy || count({ easy: true }) > 0) && (
                  <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                    <legend className={`${SECTION_LABEL} mb-2.5`}>Difficulty</legend>
                    <Option on={filters.easy} n={count({ easy: true })} onClick={() => update({ easy: !filters.easy })}>Easy</Option>
                  </fieldset>
                )}

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                  <legend className={`${SECTION_LABEL} mb-2.5`}>Type of meal</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {MEAL_OPTIONS.map(opt => {
                      const n = count({ mealType: opt.value });
                      const on = filters.mealType === opt.value;
                      if (!on && opt.value !== 'all' && n === 0) return null;
                      return (
                        <Option key={opt.value} on={on} n={opt.value === 'all' ? undefined : n} onClick={() => update({ mealType: opt.value })}>
                          {opt.label}
                        </Option>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                  <legend className={`${SECTION_LABEL} mb-2.5`}>Region</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {REGIONS.map(region => {
                      const on = filters.regions.includes(region);
                      const n = count({ regions: [region] });
                      if (!on && n === 0) return null;
                      return <Option key={region} on={on} n={n} onClick={() => toggleRegion(region)}>{region}</Option>;
                    })}
                  </div>
                </fieldset>

                {TAG_GROUPS.some(g => [...g.tags].some(offered)) && (
                  <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                    <legend className={`${SECTION_LABEL} mb-3`}>Tags</legend>
                    {TAG_GROUPS.map((group, gi) => {
                      const tags = [...group.tags].filter(offered);
                      const visible = tags.filter((tag, i) => showMoreTags || i < group.visibleCount || filters.tags.includes(tag));
                      if (visible.length === 0) return null;
                      return (
                        <div key={group.label} className={gi === 0 ? '' : 'mt-3.5'}>
                          <div className={SUBSECTION_LABEL}>{group.label}</div>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {visible.map(tag => (
                              <Option key={tag} on={filters.tags.includes(tag)} n={tagSize.get(tag)} onClick={() => toggleTag(tag)}>
                                {tagLabel(tag)}
                              </Option>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                    {(showMoreTags || hiddenTagCount > 0) && (
                      <button
                        type="button"
                        onClick={() => setShowMoreTags(v => !v)}
                        className="mt-3 min-h-8 text-[14px] font-medium text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                      >
                        {showMoreTags ? 'Show fewer tags' : `Show ${hiddenTagCount} more`}
                      </button>
                    )}
                  </fieldset>
                )}

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-0.5 mt-6">
                  <legend className={`${SECTION_LABEL} mb-2.5`}>Collections</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {COLLECTIONS.map(c => {
                      const active = c.slug === activeCollectionSlug;
                      const size = collectionSize(c);
                      if (size === 0 && !active) return null;
                      return (
                        <Link
                          key={c.slug}
                          href={collectionHref(c)}
                          scroll={false}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'true' : undefined}
                          className={`${CHIP_BASE} gap-1.5 ${active ? COLLECTION_CHIP_ACTIVE[c.slug] : CHIP_INACTIVE}`}
                        >
                          <span>{COLLECTION_CHIP_LABEL[c.slug]}</span>
                          <span className="nums-tabular">{size}</span>
                        </Link>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-5 mt-6">
                  <legend className="contents">
                    <div className="flex items-baseline justify-between mb-2.5">
                      <span className={SECTION_LABEL}>Protein</span>
                      <span className={SECTION_VALUE}>{protein === 0 ? 'Any' : `${protein} g or more`}</span>
                    </div>
                  </legend>
                  <div className="px-1 pt-1">
                    <Slider min={0} max={50} step={5} value={protein}
                      ariaLabelForHandle="Least protein, in grams"
                      onChange={v => setDraft(d => ({ ...d, minProtein: v as number }))}
                      onChangeComplete={v => { setDraft(d => ({ ...d, minProtein: undefined })); update({ minProtein: v as number }); }} />
                  </div>
                  <div className={`${SCALE_LABEL} flex justify-between mt-2 px-1`}>
                    <span>Any</span><span>25</span><span>50</span>
                  </div>
                </fieldset>

                <fieldset className="border-0 p-0 m-0 border-t border-brown-light/15 pt-5 mt-6">
                  <legend className="contents">
                    <div className="flex items-baseline justify-between mb-2.5">
                      <span className={SECTION_LABEL}>Calories</span>
                      <span className={SECTION_VALUE}>{calories >= CALORIE_MAX ? 'Any' : `${calories} kcal or less`}</span>
                    </div>
                  </legend>
                  <div className="px-1 pt-1">
                    <Slider min={CALORIE_MIN} max={CALORIE_MAX} step={50} value={calories}
                      ariaLabelForHandle="Most calories per serving"
                      onChange={v => setDraft(d => ({ ...d, maxCalories: v as number }))}
                      onChangeComplete={v => {
                        setDraft(d => ({ ...d, maxCalories: undefined }));
                        update({ maxCalories: (v as number) >= CALORIE_MAX ? null : (v as number) });
                      }} />
                  </div>
                  <div className={`${SCALE_LABEL} flex justify-between mt-2 px-1`}>
                    <span>{CALORIE_MIN}</span><span>650</span><span>Any</span>
                  </div>
                </fieldset>
              </div>

              {/* Always in reach: what the choices add up to, and the way back. */}
              <div className="sticky bottom-0 flex items-center gap-3 border-t border-line bg-parchment px-7 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={() => { setOpen(false); triggerRef.current?.focus(); }}
                  className="min-h-11 flex-1 rounded-md bg-teal px-4 text-[15px] font-semibold text-parchment transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  {showing === 0 ? 'No recipes fit' : `Show ${showing} ${showing === 1 ? 'recipe' : 'recipes'}`}
                </button>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="min-h-11 px-2 text-[14px] font-medium text-brown-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body)}
    </>
  );
}

/** One choice, with how many recipes it would leave. */
function Option({ on, n, onClick, children }: { on: boolean; n?: number; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`${CHIP_BASE} gap-1.5 ${on ? CHIP_ACTIVE_TEAL : CHIP_INACTIVE}`}>
      <span>{children}</span>
      {n !== undefined && <span className="nums-tabular">{n}</span>}
    </button>
  );
}

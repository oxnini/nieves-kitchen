'use client';

import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import type { ShoppingEntry } from '@/lib/shopping';

const STORAGE_KEY = 'nieves-shopping';
const VERSION = 1;
/** The recipe page's own stepper limits. */
export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 24;
const MAX_OWN_LENGTH = 120;

/**
 * A tick remembers which recipes the line was for. More servings keep it; a
 * new recipe that needs more of the same thing brings the line back unticked.
 */
const TickSchema = z.object({ recipes: z.array(z.string()), hidden: z.boolean().optional() });
const OwnSchema = z.object({
  id: z.string(),
  text: z.string(),
  ticked: z.boolean().optional(),
  hidden: z.boolean().optional(),
});
const EntrySchema = z.object({
  slug: z.string().min(1),
  servings: z.number().int().min(MIN_SERVINGS).max(MAX_SERVINGS),
});
const StoredSchema = z.object({
  v: z.literal(VERSION),
  recipes: z.array(z.unknown()).catch([]),
  ticks: z.record(z.string(), z.unknown()).catch({}),
  own: z.array(z.unknown()).catch([]),
});

export type Tick = z.infer<typeof TickSchema>;
export type OwnItem = z.infer<typeof OwnSchema>;

export interface ShoppingState {
  recipes: ShoppingEntry[];
  ticks: Record<string, Tick>;
  own: OwnItem[];
  /** False while rendering on the server and hydrating: nothing is known yet. */
  ready: boolean;
  /** False when the browser would not keep the list, so it lasts one visit. */
  kept: boolean;
}

const EMPTY: ShoppingState = { recipes: [], ticks: {}, own: [], ready: true, kept: true };
const SERVER: ShoppingState = { ...EMPTY, ready: false };

/** Each part is checked on its own, so one bad entry never costs the list. */
function parse(raw: string | null): ShoppingState {
  if (!raw) return EMPTY;
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return EMPTY; }
  const stored = StoredSchema.safeParse(json);
  if (!stored.success) return EMPTY;
  const good = <T>(schema: z.ZodType<T>, items: unknown[]) =>
    items.flatMap((i) => { const r = schema.safeParse(i); return r.success ? [r.data] : []; });
  const recipes = good(EntrySchema, stored.data.recipes);
  return {
    ...EMPTY,
    recipes: recipes.filter((r, i) => recipes.findIndex((o) => o.slug === r.slug) === i),
    ticks: Object.fromEntries(
      Object.entries(stored.data.ticks).flatMap(([key, t]) => good(TickSchema, [t]).map((tick) => [key, tick])),
    ),
    own: good(OwnSchema, stored.data.own),
  };
}

const listeners = new Set<() => void>();
let state: ShoppingState = EMPTY;
let lastRaw: string | null = null;
let loaded = false;
let cleared: ShoppingState | null = null;

/** Pick up what is in storage, unless this session's list is the only copy. */
function refresh(): boolean {
  if (loaded && !state.kept) return false;
  let raw: string | null = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* blocked: an empty list */ }
  if (loaded && raw === lastRaw) return false;
  loaded = true;
  lastRaw = raw;
  state = parse(raw);
  return true;
}

function emit() {
  for (const l of listeners) l();
}

function change(next: (s: ShoppingState) => Partial<ShoppingState>) {
  // Another tab may have written while this one was asleep.
  refresh();
  state = { ...state, ...next(state) };
  try {
    const raw = JSON.stringify({ v: VERSION, recipes: state.recipes, ticks: state.ticks, own: state.own });
    localStorage.setItem(STORAGE_KEY, raw);
    lastRaw = raw;
    state = { ...state, kept: true };
  } catch {
    state = { ...state, kept: false };
  }
  emit();
}

function onStorage(e: StorageEvent) {
  // A null key is localStorage.clear().
  if (e.key !== null && e.key !== STORAGE_KEY) return;
  if (refresh()) emit();
}

function subscribe(cb: () => void) {
  if (listeners.size === 0 && typeof window !== 'undefined') window.addEventListener('storage', onStorage);
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): ShoppingState {
  // While nothing is listening, storage events are missed; look again.
  if (!loaded || listeners.size === 0) refresh();
  return state;
}

const clamp = (n: number) => Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, Math.round(n) || MIN_SERVINGS));

let ownCount = 0;
/** randomUUID needs a secure context, which a phone on the local network is not. */
const newId = () => `${Date.now().toString(36)}-${(ownCount++).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** Exported for the tests; components use the hook. */
export const shoppingStore = {
  getSnapshot,
  subscribe,

  /** Adding a recipe that is already there only changes its servings. */
  add(slug: string, servings: number) {
    const n = clamp(servings);
    change((s) => ({
      recipes: s.recipes.some((r) => r.slug === slug)
        ? s.recipes.map((r) => (r.slug === slug ? { slug, servings: n } : r))
        : [...s.recipes, { slug, servings: n }],
    }));
  },

  setServings(slug: string, servings: number) {
    const n = clamp(servings);
    change((s) => ({ recipes: s.recipes.map((r) => (r.slug === slug ? { slug, servings: n } : r)) }));
  },

  /** Its ticks go too, so adding the dish again next week starts fresh. */
  remove(slug: string) {
    change((s) => ({
      recipes: s.recipes.filter((r) => r.slug !== slug),
      ticks: Object.fromEntries(
        Object.entries(s.ticks)
          .map(([key, t]) => [key, { ...t, recipes: t.recipes.filter((r) => r !== slug) }] as const)
          .filter(([, t]) => t.recipes.length > 0),
      ),
    }));
  },

  toggleLine(key: string, recipes: string[]) {
    change((s) => {
      const { [key]: _, ...rest } = s.ticks;
      return { ticks: isTicked(s, key, recipes) ? rest : { ...rest, [key]: { recipes } } };
    });
  },

  addOwn(text: string) {
    const clean = text.replace(/\s+/g, ' ').trim().slice(0, MAX_OWN_LENGTH);
    if (!clean) return;
    change((s) => ({ own: [...s.own, { id: newId(), text: clean }] }));
  },

  toggleOwn(id: string) {
    change((s) => ({ own: s.own.map((o) => (o.id === id ? { id, text: o.text, ticked: !o.ticked } : o)) }));
  },

  removeOwn(id: string) {
    change((s) => ({ own: s.own.filter((o) => o.id !== id) }));
  },

  /** Put ticked lines out of sight. They can be shown again. */
  clearTicked() {
    change((s) => ({
      ticks: Object.fromEntries(Object.entries(s.ticks).map(([key, t]) => [key, { ...t, hidden: true }])),
      own: s.own.map((o) => (o.ticked ? { ...o, hidden: true } : o)),
    }));
  },

  showCleared() {
    change((s) => ({
      ticks: Object.fromEntries(Object.entries(s.ticks).map(([key, t]) => [key, { recipes: t.recipes }])),
      own: s.own.map(({ id, text, ticked }) => ({ id, text, ticked })),
    }));
  },

  clear() {
    change((s) => {
      cleared = s;
      return { recipes: [], ticks: {}, own: [] };
    });
  },

  /** Bring back the cleared list, keeping anything added since. */
  undoClear() {
    const old = cleared;
    if (!old) return;
    cleared = null;
    change((s) => ({
      recipes: [...old.recipes.filter((r) => !s.recipes.some((n) => n.slug === r.slug)), ...s.recipes],
      ticks: { ...old.ticks, ...s.ticks },
      own: [...old.own, ...s.own],
    }));
  },
};

/** Ticked, and for no recipe the tick did not know about. */
export function isTicked(s: ShoppingState, key: string, recipes: string[]): boolean {
  const tick = Object.hasOwn(s.ticks, key) ? s.ticks[key] : undefined;
  return !!tick && recipes.every((r) => tick.recipes.includes(r));
}

/** Ticked, then cleared away. */
export function isHidden(s: ShoppingState, key: string, recipes: string[]): boolean {
  return isTicked(s, key, recipes) && !!s.ticks[key].hidden;
}

/** The shopping list, kept in this browser (findability plan, task 6). */
export function useShoppingList(): ShoppingState {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
}

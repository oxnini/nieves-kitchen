'use client';

import { useSyncExternalStore } from 'react';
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
export interface Tick { recipes: string[]; hidden?: boolean }
export interface OwnItem { id: string; text: string; ticked?: boolean; hidden?: boolean }

/* Checked by hand: this runs in the navbar on every page, and a validation
   library there would weigh more than the list. */
type Raw = Record<string, unknown>;
const isObject = (x: unknown): x is Raw => typeof x === 'object' && x !== null && !Array.isArray(x);
const isFlag = (x: unknown): x is boolean | undefined => x === undefined || typeof x === 'boolean';

function readEntry(x: unknown): ShoppingEntry[] {
  if (!isObject(x) || typeof x.slug !== 'string' || !x.slug) return [];
  const n = x.servings;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < MIN_SERVINGS || n > MAX_SERVINGS) return [];
  return [{ slug: x.slug, servings: n }];
}
function readTick(x: unknown): Tick[] {
  if (!isObject(x) || !Array.isArray(x.recipes) || !x.recipes.every((r) => typeof r === 'string') || !isFlag(x.hidden)) return [];
  return [{ recipes: x.recipes, ...(x.hidden !== undefined && { hidden: x.hidden }) }];
}
function readOwn(x: unknown): OwnItem[] {
  if (!isObject(x) || typeof x.id !== 'string' || typeof x.text !== 'string' || !isFlag(x.ticked) || !isFlag(x.hidden)) return [];
  return [{ id: x.id, text: x.text, ...(x.ticked !== undefined && { ticked: x.ticked }), ...(x.hidden !== undefined && { hidden: x.hidden }) }];
}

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
  if (!isObject(json) || json.v !== VERSION) return EMPTY;
  const list = (x: unknown): unknown[] => (Array.isArray(x) ? x : []);
  const recipes = list(json.recipes).flatMap(readEntry);
  return {
    ...EMPTY,
    recipes: recipes.filter((r, i) => recipes.findIndex((o) => o.slug === r.slug) === i),
    ticks: Object.fromEntries(
      Object.entries(isObject(json.ticks) ? json.ticks : {}).flatMap(([key, t]) => readTick(t).map((tick) => [key, tick])),
    ),
    own: list(json.own).flatMap(readOwn),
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

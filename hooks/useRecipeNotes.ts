'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/* A cook's own notes on a recipe, kept on this device under one key as
   {slug: {text, updatedAt}}. Same store shape as hooks/useFavorites.ts. */

export const NOTES_KEY = 'nieves-recipe-notes';
export const NOTE_MAX = 2000;
const SAVE_AFTER_MS = 600;

export interface RecipeNote {
  text: string;
  /** ISO timestamp. */
  updatedAt: string;
}
export type RecipeNoteMap = Record<string, RecipeNote>;

/** Reads what is stored, dropping anything that is not a note. Never throws. */
export function parseNotes(raw: string | null): RecipeNoteMap {
  if (!raw) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
  const out: RecipeNoteMap = {};
  for (const [slug, value] of Object.entries(parsed)) {
    if (typeof value !== 'object' || value === null) continue;
    const { text, updatedAt } = value as Partial<Record<keyof RecipeNote, unknown>>;
    if (typeof text !== 'string' || !text.trim()) continue;
    out[slug] = {
      text: text.slice(0, NOTE_MAX),
      updatedAt: typeof updatedAt === 'string' ? updatedAt : '',
    };
  }
  return out;
}

/** The stored form, without blank notes. */
export function serialiseNotes(notes: RecipeNoteMap): string {
  return JSON.stringify(Object.fromEntries(Object.entries(notes).filter(([, n]) => n.text.trim())));
}

/** A copy of `notes` with this recipe's note set, or removed when blank. */
export function withNote(notes: RecipeNoteMap, slug: string, text: string, now: Date): RecipeNoteMap {
  const next = { ...notes };
  if (text.trim()) next[slug] = { text: text.slice(0, NOTE_MAX), updatedAt: now.toISOString() };
  else delete next[slug];
  return next;
}

const EMPTY: RecipeNoteMap = {};
const listeners = new Set<() => void>();
let current: RecipeNoteMap = EMPTY;
let loaded = false;

function read(): RecipeNoteMap {
  try {
    return parseNotes(localStorage.getItem(NOTES_KEY));
  } catch {
    return current; // Storage blocked: keep what this visit has.
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  if (!loaded) {
    loaded = true;
    current = read();
    window.addEventListener('storage', (e) => {
      if (e.key !== NOTES_KEY && e.key !== null) return;
      current = read();
      emit();
    });
  }
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

/** Notes this browser refused to store. They last for the visit, and every
    later save tries them again. */
const unsaved = new Map<string, string>();

/** Writes through to storage; false when the browser would not keep it. The
    fresh read first means two tabs open on two recipes do not undo each other. */
function saveNote(slug: string, text: string): boolean {
  unsaved.set(slug, text);
  let next = read();
  for (const [s, t] of unsaved) next = withNote(next, s, t, new Date());
  let kept = true;
  try {
    localStorage.setItem(NOTES_KEY, serialiseNotes(next));
    unsaved.clear();
  } catch {
    kept = false;
  }
  current = next;
  emit();
  return kept;
}

export type NoteStatus = 'idle' | 'saved' | 'failed';

/**
 * One recipe's note as an editable value. Typing lives in component state and
 * is saved after a short pause, on blur, when the tab is hidden and on
 * unmount, so a save that fails never takes the words off the screen.
 */
export function useRecipeNote(slug: string) {
  const notes = useSyncExternalStore(subscribe, () => current, () => EMPTY);
  const stored = Object.hasOwn(notes, slug) ? notes[slug].text : '';
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<NoteStatus>(() => (unsaved.has(slug) ? 'failed' : 'idle'));
  const pending = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const text = pending.current;
    if (text === null) return;
    const ok = saveNote(slug, text);
    // A failed save stays pending, so the next blur or keystroke tries again.
    if (ok) pending.current = null;
    setStatus(ok ? 'saved' : 'failed');
  }, [slug]);

  const setText = useCallback((text: string) => {
    const capped = text.slice(0, NOTE_MAX);
    pending.current = capped;
    setDraft(capped);
    setStatus((s) => (s === 'failed' ? s : 'idle'));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, SAVE_AFTER_MS);
  }, [flush]);

  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', flush);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [flush]);

  return { text: draft ?? stored, status, setText, flush };
}

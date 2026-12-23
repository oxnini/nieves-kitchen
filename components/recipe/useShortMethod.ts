'use client';

import { useCallback, useEffect, useState } from 'react';
import { loadShortMethod } from '@/data/short-method';
import type { StepGroup } from '@/lib/types';

export type MethodLength = 'full' | 'short';

const STORAGE_KEY = 'nieves-method-length';

/** The steps with the short wording in place, or null when the two do not
    match step for step (they share their ticks, so they must). */
function shorten(groups: StepGroup[], short: string[][] | null): StepGroup[] | null {
  if (!short || short.length !== groups.length) return null;
  if (!groups.every((g, i) => g.items.length === short[i].length)) return null;
  return groups.map((g, i) => ({ ...g, items: short[i] }));
}

/**
 * The method in the length the cook last chose. The short text is its own
 * small download per recipe (data/short-method), and the choice is read after
 * mount, so the server and the first paint always agree on the full method.
 */
export function useShortMethod(slug: string, groups: StepGroup[]) {
  const [short, setShort] = useState<StepGroup[] | null>(null);
  const [length, setLength] = useState<MethodLength>('full');

  useEffect(() => {
    let live = true;
    setShort(null);
    loadShortMethod(slug)
      .then((s) => { if (live) setShort(shorten(groups, s)); })
      .catch(() => {}); // Offline: the full method is already on the page.
    return () => { live = false; };
  }, [slug, groups]);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'short') setLength('short');
    } catch { /* private browsing */ }
  }, []);

  const choose = useCallback((next: MethodLength) => {
    setLength(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch { /* private browsing: the choice lasts for this page */ }
  }, []);

  return { short, length, choose };
}

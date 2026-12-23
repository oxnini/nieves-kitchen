'use client';

import { useCallback, useMemo, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { filtersFromParams, writeFilters } from '@/lib/filters-url';
import type { Filters } from '@/lib/types';

/**
 * The page's own search params. A recipe opened from a list lies over it at
 * /recipes/<slug>, with no query: the list keeps the params it had, so it does
 * not widen (and lose its scroll position) behind the overlay.
 */
export function usePageParams(base: string): URLSearchParams {
  const live = useSearchParams();
  const pathname = usePathname();
  const held = useRef(live);
  if (pathname === base) held.current = live;
  const params = held.current;
  return useMemo(() => new URLSearchParams(params.toString()), [params]);
}

/** Change the query without a server round trip or a new history entry. Next
    keeps `useSearchParams` in step with `replaceState`. */
export function replaceParams(change: (params: URLSearchParams) => URLSearchParams) {
  const qs = change(new URLSearchParams(window.location.search)).toString();
  window.history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
}

/** Filters that live in the address bar (spec 2026-12-23, rule 2). */
export function useUrlFilters(base: string): [Filters, (next: Filters) => void] {
  const params = usePageParams(base);
  const filters = useMemo(() => filtersFromParams(params), [params]);
  const setFilters = useCallback((next: Filters) => replaceParams((p) => writeFilters(p, next)), []);
  return [filters, setFilters];
}

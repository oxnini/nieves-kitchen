'use client';

import { useEffect } from 'react';
import { count, searchDetail } from '@/lib/count';

/** Counts a search that found nothing, once the cook has stopped typing: "biry"
    on the way to "biryani" is not a search. */
export function useCountMiss(query: string, missed: boolean) {
  useEffect(() => {
    if (!missed) return;
    const detail = searchDetail(query);
    if (!detail) return;
    const t = window.setTimeout(() => count('search_miss', detail), 2000);
    return () => window.clearTimeout(t);
  }, [query, missed]);
}

'use client';

import { useEffect, useState } from 'react';
import { londonDay } from '@/lib/tonight';

/**
 * Today, for tonight's dish. The home page is static, so its HTML can be from
 * yesterday: the first render uses the moment the page was built (matching the
 * server's markup), then moves on if London's day has changed. Checked again
 * when a tab left open overnight comes back.
 */
export function useToday(builtAt: number): Date {
  const [at, setAt] = useState(builtAt);
  useEffect(() => {
    const check = () => {
      const now = Date.now();
      setAt((prev) => (londonDay(new Date(prev)) === londonDay(new Date(now)) ? prev : now));
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, []);
  return new Date(at);
}

'use client';

import { useState, useEffect, useCallback } from 'react';

export type UnitSystem = 'us' | 'metric';

const STORAGE_KEY = 'nieves-unit-pref';

export function useUnitPref() {
  const [unit, setUnit] = useState<UnitSystem>('metric');

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'us' || stored === 'metric') setUnit(stored);
    } catch {
      // ignore
    }
  }, []);

  const toggle = useCallback(() => {
    setUnit((prev) => {
      const next: UnitSystem = prev === 'us' ? 'metric' : 'us';
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage blocked: keep it for this visit */ }
      return next;
    });
  }, []);

  return { unit, toggle };
}

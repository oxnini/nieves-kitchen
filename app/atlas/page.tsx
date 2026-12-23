'use client';

import { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import WorldMap from '@/components/WorldMap';
import { useRecipes } from '@/hooks/useRecipes';
import { expandByInfluences, hasPlace } from '@/lib/atlas';
import { applyFilters, countActiveFilters } from '@/lib/filters';
import { useUrlFilters } from '@/hooks/useUrlFilters';

function AtlasContent() {
  const { data: recipes = [], isLoading } = useRecipes();
  const [filters, setFilters] = useUrlFilters('/atlas');
  const searchParams = useSearchParams();

  const lat = parseFloat(searchParams.get('lat') ?? '');
  const lng = parseFloat(searchParams.get('lng') ?? '');
  const zoom = parseFloat(searchParams.get('zoom') ?? '');
  const flyTo = !isNaN(lat) && !isNaN(lng)
    ? { lat, lng, zoom: !isNaN(zoom) ? zoom : undefined }
    : undefined;

  const atlasRecipes = useMemo(
    () => expandByInfluences(recipes.filter(hasPlace)),
    [recipes],
  );
  const filteredRecipes = useMemo(
    () => applyFilters(atlasRecipes, filters),
    [atlasRecipes, filters],
  );
  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);

  return (
    <div className="relative sm:h-[100dvh] sm:-mt-[4.5rem]">
      <h1 className="sr-only">The atlas</h1>
      <WorldMap
        recipes={filteredRecipes}
        allRecipes={atlasRecipes}
        isLoading={isLoading}
        flyTo={flyTo}
        filters={filters}
        onFiltersChange={setFilters}
        activeFilterCount={activeFilterCount}
      />
    </div>
  );
}

export default function AtlasPage() {
  return (
    <Suspense>
      <AtlasContent />
    </Suspense>
  );
}

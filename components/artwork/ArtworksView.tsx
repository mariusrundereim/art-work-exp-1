'use client';

import { useMemo, useState } from 'react';
import type { Artwork } from '@/app/types/types';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import ArtworkFilters, { type ArtworkFilterValues } from '@/components/artwork/ArtworkFilters';

const DEFAULT_FILTERS: ArtworkFilterValues = {
  search: '',
  medium: '',
  location: '',
  owner: '',
};

type ArtworksViewProps = {
  artworks: Artwork[];
};

export default function ArtworksView({ artworks }: ArtworksViewProps) {
  const [filters, setFilters] = useState<ArtworkFilterValues>(DEFAULT_FILTERS);

  const mediumOptions = useMemo(
    () => Array.from(new Set(artworks.map((artwork) => artwork.medium))).sort(),
    [artworks],
  );

  const locationOptions = useMemo(
    () => Array.from(new Set(artworks.map((artwork) => artwork.location))).sort(),
    [artworks],
  );

  const ownerOptions = useMemo(
    () => Array.from(new Set(artworks.map((artwork) => artwork.owner.name))).sort(),
    [artworks],
  );

  const filteredArtworks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return artworks.filter((artwork) => {
      const matchesSearch =
        query.length === 0 ||
        artwork.title.toLowerCase().includes(query) ||
        artwork.artist.toLowerCase().includes(query);

      const matchesMedium = !filters.medium || artwork.medium === filters.medium;
      const matchesLocation = !filters.location || artwork.location === filters.location;
      const matchesOwner = !filters.owner || artwork.owner.name === filters.owner;

      return matchesSearch && matchesMedium && matchesLocation && matchesOwner;
    });
  }, [artworks, filters]);

  return (
    <div className="space-y-6">
      <ArtworkFilters
        values={filters}
        mediumOptions={mediumOptions}
        locationOptions={locationOptions}
        ownerOptions={ownerOptions}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      <section aria-labelledby="artworks-results-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="artworks-results-heading" className="text-lg font-semibold text-slate-900">
            Artworks
          </h2>
          <p className="text-sm text-slate-600">
            Showing {filteredArtworks.length} of {artworks.length} artworks
          </p>
        </div>

        {filteredArtworks.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-base font-medium text-slate-900">No artworks matched your filters.</p>
            <p className="mt-2 text-sm text-slate-600">Try clearing one or more filters.</p>
          </div>
        )}
      </section>
    </div>
  );
}

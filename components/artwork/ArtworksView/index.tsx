"use client";

import type { Artwork } from "@/app/types/types";
// import ArtworkCard from "@/components/artwork/ArtworkCard";
import { ArtworkCard } from "../ArtworkCard/index";
import ArtworkFilters from "@/components/artwork/ArtworkFilters";
import Pagination from "@/components/ui/Pagination";
import ArtworksSortBar from "./ArtworksSortBar";
import { useArtworksView } from "./useArtworksView";

const PAGE_SIZE = 12;

type ArtworksViewProps = {
  artworks: Artwork[];
};

export default function ArtworksView({ artworks }: ArtworksViewProps) {
  const {
    filters,
    sortField,
    sortOrder,
    page,
    setPage,
    mediumOptions,
    locationOptions,
    ownerOptions,
    pagedArtworks,
    totalCount,
    pageCount,
    handleFiltersChange,
    handleFiltersReset,
    handleSortFieldChange,
    handleSortOrderChange,
  } = useArtworksView(artworks);

  return (
    <div className="space-y-6">
      <ArtworkFilters
        values={filters}
        mediumOptions={mediumOptions}
        locationOptions={locationOptions}
        ownerOptions={ownerOptions}
        onChange={handleFiltersChange}
        onReset={handleFiltersReset}
      />

      <section aria-labelledby="artworks-results-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="artworks-results-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Artworks
            </h2>
            <p className="text-sm text-slate-600">
              Showing {totalCount} of {artworks.length} artworks
            </p>
          </div>

          <ArtworksSortBar
            sortField={sortField}
            sortOrder={sortOrder}
            onSortFieldChange={handleSortFieldChange}
            onSortOrderChange={handleSortOrderChange}
          />
        </div>

        {pagedArtworks.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pagedArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-base font-medium text-slate-900">
              No artworks matched your filters.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing one or more filters.
            </p>
          </div>
        )}

        {totalCount > 0 && (
          <Pagination
            currentPage={page}
            pageCount={pageCount}
            totalCount={totalCount}
            limit={PAGE_SIZE}
            onPageChange={setPage}
          />
        )}
      </section>
    </div>
  );
}

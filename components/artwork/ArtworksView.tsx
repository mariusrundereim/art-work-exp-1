"use client";

import { useMemo, useState } from "react";
import type { Artwork } from "@/app/types/types";
import ArtworkCard from "@/components/artwork/ArtworkCard";
import ArtworkFilters, {
  type ArtworkFilterValues,
} from "@/components/artwork/ArtworkFilters";
import Toggle from "@/components/ui/Toggle";
import Pagination from "@/components/ui/Pagination";

const DEFAULT_FILTERS: ArtworkFilterValues = {
  search: "",
  medium: "",
  location: "",
  owner: "",
};

const PAGE_SIZE = 12;

type SortField = "created" | "updated" | "title";
type SortOrder = "asc" | "desc";

type ArtworksViewProps = {
  artworks: Artwork[];
};

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: "created", label: "Recently Added" },
  { value: "updated", label: "Recently Updated" },
  { value: "title", label: "Title" },
];

function sortArtworks(
  artworks: Artwork[],
  sort: SortField,
  sortOrder: SortOrder,
): Artwork[] {
  return [...artworks].sort((a, b) => {
    let cmp = 0;
    if (sort === "title") {
      cmp = a.title.localeCompare(b.title);
    } else if (sort === "updated") {
      cmp = new Date(a.updated).getTime() - new Date(b.updated).getTime();
    } else {
      cmp = new Date(a.created).getTime() - new Date(b.created).getTime();
    }
    return sortOrder === "asc" ? cmp : -cmp;
  });
}

export default function ArtworksView({ artworks }: ArtworksViewProps) {
  const [filters, setFilters] = useState<ArtworkFilterValues>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortField>("created");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState(1);

  const mediumOptions = useMemo(
    () => Array.from(new Set(artworks.map((a) => a.medium))).sort(),
    [artworks],
  );

  const locationOptions = useMemo(
    () => Array.from(new Set(artworks.map((a) => a.location))).sort(),
    [artworks],
  );

  const ownerOptions = useMemo(
    () => Array.from(new Set(artworks.map((a) => a.owner.name))).sort(),
    [artworks],
  );

  const filteredArtworks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return artworks.filter((artwork) => {
      const matchesSearch =
        query.length === 0 ||
        artwork.title.toLowerCase().includes(query) ||
        artwork.artist.toLowerCase().includes(query);

      const matchesMedium =
        !filters.medium || artwork.medium === filters.medium;
      const matchesLocation =
        !filters.location || artwork.location === filters.location;
      const matchesOwner =
        !filters.owner || artwork.owner.name === filters.owner;

      return matchesSearch && matchesMedium && matchesLocation && matchesOwner;
    });
  }, [artworks, filters]);

  const sortedArtworks = useMemo(
    () => sortArtworks(filteredArtworks, sort, sortOrder),
    [filteredArtworks, sort, sortOrder],
  );

  const totalCount = sortedArtworks.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pagedArtworks = sortedArtworks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function handleFiltersChange(next: ArtworkFilterValues) {
    setFilters(next);
    setPage(1);
  }

  function handleFiltersReset() {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }

  function handleSortFieldChange(field: SortField) {
    setSort(field);
    setPage(1);
  }

  function handleSortOrderChange(isAsc: boolean) {
    setSortOrder(isAsc ? "asc" : "desc");
    setPage(1);
  }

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

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Sort by
            </span>
            <select
              value={sort}
              onChange={(e) =>
                handleSortFieldChange(e.target.value as SortField)
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Toggle
              value={sortOrder === "asc"}
              onChange={handleSortOrderChange}
              labelA="DESC"
              labelB="ASC"
            />
          </div>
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
            currentPage={safePage}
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

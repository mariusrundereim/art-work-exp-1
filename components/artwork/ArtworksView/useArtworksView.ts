import { useMemo, useState } from "react";
import type { Artwork } from "@/app/types/types";
import type { ArtworkFilterValues } from "@/components/artwork/ArtworkFilters";
import { sortArtworks } from "@/lib/utils/artwork-sort";
import { useArtworkSort } from "@/app/hooks/useArtworkSort";

const DEFAULT_FILTERS: ArtworkFilterValues = {
  search: "",
  medium: "",
  location: "",
  owner: "",
};

const PAGE_SIZE = 12;

type UseArtworksViewReturn = {
  filters: ArtworkFilterValues;
  sortField: ReturnType<typeof useArtworkSort>["sortField"];
  sortOrder: ReturnType<typeof useArtworkSort>["sortOrder"];
  page: number;
  setPage: (page: number) => void;
  mediumOptions: string[];
  locationOptions: string[];
  ownerOptions: string[];
  pagedArtworks: Artwork[];
  totalCount: number;
  pageCount: number;
  handleFiltersChange: (next: ArtworkFilterValues) => void;
  handleFiltersReset: () => void;
  handleSortFieldChange: (value: string) => void;
  handleSortOrderChange: (isAsc: boolean) => void;
};

export function useArtworksView(artworks: Artwork[]): UseArtworksViewReturn {
  const [filters, setFilters] = useState<ArtworkFilterValues>(DEFAULT_FILTERS);
  const {
    sortField,
    sortOrder,
    page,
    setPage,
    handleSortFieldChange,
    handleSortOrderChange,
  } = useArtworkSort();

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
    () => sortArtworks(filteredArtworks, sortField, sortOrder),
    [filteredArtworks, sortField, sortOrder],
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

  return {
    filters,
    sortField,
    sortOrder,
    page: safePage,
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
  };
}

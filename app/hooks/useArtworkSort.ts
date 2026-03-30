import { useState } from "react";
import type { ArtworkSortField, SortOrder } from "@/lib/utils/artwork-sort";

type UseArtworkSortReturn = {
  sortField: ArtworkSortField;
  sortOrder: SortOrder;
  page: number;
  setPage: (page: number) => void;
  handleSortFieldChange: (value: string) => void;
  handleSortOrderChange: (isAsc: boolean) => void;
};

export function useArtworkSort(
  initialField: ArtworkSortField = "created",
  initialOrder: SortOrder = "desc",
): UseArtworkSortReturn {
  const [sortField, setSortField] = useState<ArtworkSortField>(initialField);
  const [sortOrder, setSortOrder] = useState<SortOrder>(initialOrder);
  const [page, setPage] = useState(1);

  function handleSortFieldChange(value: string) {
    setSortField(value as ArtworkSortField);
    setPage(1);
  }

  function handleSortOrderChange(isAsc: boolean) {
    setSortOrder(isAsc ? "asc" : "desc");
    setPage(1);
  }

  return {
    sortField,
    sortOrder,
    page,
    setPage,
    handleSortFieldChange,
    handleSortOrderChange,
  };
}

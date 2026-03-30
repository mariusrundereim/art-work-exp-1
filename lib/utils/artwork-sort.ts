import type { Artwork } from "@/app/types/types";

export type ArtworkSortField = "created" | "updated" | "title";
export type SortOrder = "asc" | "desc";

export const ARTWORK_SORT_OPTIONS: {
  value: ArtworkSortField;
  label: string;
}[] = [
  { value: "created", label: "Date Created" },
  { value: "updated", label: "Date Updated" },
  { value: "title", label: "Title" },
];

export function sortArtworks(
  artworks: Artwork[],
  sort: ArtworkSortField,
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

"use client";

import { useEffect, useState, useMemo } from "react";
import type {
  Artwork,
  ArtworkMeta,
  StoredAuth,
  UpdateArtworkPayload,
} from "@/app/types/types";
import { getArtworks, updateArtwork, deleteArtwork } from "@/lib/api/artworks";

export type ArtworkSortField = "created" | "updated" | "title";
export type ArtworkSortOrder = "asc" | "desc";

export type ArtworkQueryParams = {
  page?: number;
  limit?: number;
  sort?: ArtworkSortField;
  sortOrder?: ArtworkSortOrder;
};

// ─── Client-side sort ────────────────────────────────────────────────────────

function sortArtworks(
  artworks: Artwork[],
  sort: ArtworkSortField,
  sortOrder: ArtworkSortOrder,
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

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useArtworks(
  auth: StoredAuth | null,
  params: ArtworkQueryParams = {},
) {
  const { page = 1, limit = 10, sort = "created", sortOrder = "desc" } = params;

  // Raw owner artworks — source of truth
  const [allArtworks, setAllArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  // Original working pattern: fetch all, filter by owner client-side
  useEffect(() => {
    if (!auth) return;
    let alive = true;
    setLoading(true);
    getArtworks()
      .then((all) => {
        if (alive)
          setAllArtworks(all.filter((a) => a.owner.name === auth.user.name));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [auth]);

  // ── Derived: sorted + paginated slice ──────────────────────────────────────

  const sorted = useMemo(
    () => sortArtworks(allArtworks, sort, sortOrder),
    [allArtworks, sort, sortOrder],
  );

  const totalCount = sorted.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / limit));
  const safePage = Math.min(page, pageCount);
  const from = (safePage - 1) * limit;
  const artworks = sorted.slice(from, from + limit);

  const meta: ArtworkMeta | null =
    totalCount > 0
      ? {
          currentPage: safePage,
          pageCount,
          totalCount,
          isFirstPage: safePage === 1,
          isLastPage: safePage === pageCount,
          previousPage: safePage > 1 ? safePage - 1 : null,
          nextPage: safePage < pageCount ? safePage + 1 : null,
        }
      : null;

  // ── Original mutations (kept exactly) ─────────────────────────────────────

  async function update(id: string, payload: UpdateArtworkPayload) {
    const result = await updateArtwork(id, payload);
    setAllArtworks((prev) => prev.map((a) => (a.id === id ? result.data : a)));
  }

  async function remove(id: string) {
    await deleteArtwork(id);
    setAllArtworks((prev) => prev.filter((a) => a.id !== id));
  }

  return { artworks, meta, loading, update, remove };
}

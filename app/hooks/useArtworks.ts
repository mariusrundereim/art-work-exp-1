"use client";

import { useEffect, useState, useMemo } from "react";
import type {
  Artwork,
  ArtworkMeta,
  StoredAuth,
  UpdateArtworkPayload,
} from "@/app/types/types";
import { getArtworks, updateArtwork, deleteArtwork } from "@/lib/api/artworks";
import {
  sortArtworks,
  type ArtworkSortField,
  type SortOrder,
} from "@/lib/utils/artwork-sort";

export type { ArtworkSortField };

export type ArtworkQueryParams = {
  page?: number;
  limit?: number;
  sort?: ArtworkSortField;
  sortOrder?: SortOrder;
};

export function useArtworks(
  auth: StoredAuth | null,
  params: ArtworkQueryParams = {},
) {
  const { page = 1, limit = 10, sort = "created", sortOrder = "desc" } = params;

  const [allArtworks, setAllArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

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

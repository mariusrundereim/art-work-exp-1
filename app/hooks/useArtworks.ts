"use client";

import { useState, useEffect, useCallback } from "react";
import type { Artwork, ArtworkMeta } from "@/app/types/types";
import {
  getProfileArtworks,
  type ArtworkQueryParams,
} from "@/lib/api/artworks";

type UseArtworksReturn = {
  artworks: Artwork[];
  meta: ArtworkMeta | null;
  loading: boolean;
  error: string | null;
  handleArtworkUpdated: (updated: Artwork) => void;
  handleArtworkDeleted: (id: string) => void;
};

export function useArtworks(
  name: string,
  params: ArtworkQueryParams,
): UseArtworksReturn {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [meta, setMeta] = useState<ArtworkMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!name) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    getProfileArtworks(name, params)
      .then((res) => {
        if (cancelled) return;
        setArtworks(res.data);
        setMeta(res.meta as ArtworkMeta);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Failed to load artworks.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, params.page, params.limit, params.sort, params.sortOrder]);

  // Optimistic update after a successful edit
  const handleArtworkUpdated = useCallback((updated: Artwork) => {
    setArtworks((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
  }, []);

  // Optimistic removal after a successful delete
  const handleArtworkDeleted = useCallback((id: string) => {
    setArtworks((prev) => prev.filter((a) => a.id !== id));
    setMeta((prev) =>
      prev ? { ...prev, totalCount: prev.totalCount - 1 } : prev,
    );
  }, []);

  return {
    artworks,
    meta,
    loading,
    error,
    handleArtworkUpdated,
    handleArtworkDeleted,
  };
}

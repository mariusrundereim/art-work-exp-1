import { useEffect, useState } from "react";
import type {
  Artwork,
  StoredAuth,
  UpdateArtworkPayload,
} from "@/app/types/types";
import { getArtworks, updateArtwork, deleteArtwork } from "@/lib/api/artworks";

export function useArtworks(auth: StoredAuth | null) {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) return;
    let alive = true;
    setLoading(true);
    getArtworks()
      .then((all) => {
        if (alive)
          setArtworks(all.filter((a) => a.owner.name === auth.user.name));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [auth]);

  async function update(id: string, payload: UpdateArtworkPayload) {
    const result = await updateArtwork(id, payload);
    setArtworks((prev) => prev.map((a) => (a.id === id ? result.data : a)));
  }

  async function remove(id: string) {
    await deleteArtwork(id);
    setArtworks((prev) => prev.filter((a) => a.id !== id));
  }

  return { artworks, loading, update, remove };
}

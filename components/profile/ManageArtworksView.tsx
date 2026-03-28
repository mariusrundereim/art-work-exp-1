"use client";
import { useState } from "react";
import type { Artwork } from "@/app/types/types";
import type { UpdateForm } from "@/app/types/medium";
import { EMPTY_FORM } from "@/app/types/medium";
import { parseMediumString } from "@/lib/utils/medium-utils";

import { useAuthGuard } from "@/app/hooks/useAuthGuard";
import { useArtworks } from "@/app/hooks/useArtworks";
import { useMediums } from "@/app/hooks/useMediums";
import ArtworkListCard from "./ArtworkListCard";
import EditArtworkModal from "../artwork/EditArtworkModal";
import DeleteArtworkModal from "../artwork/DeleteArtworkModal";

export default function ManageArtworksView() {
  const auth = useAuthGuard();
  const mediums = useMediums();
  const { artworks, loading, update, remove } = useArtworks(auth);

  const [editTarget, setEditTarget] = useState<Artwork | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Artwork | null>(null);
  const [updateForm, setUpdateForm] = useState<UpdateForm>(EMPTY_FORM);

  function openEdit(artwork: Artwork) {
    const parsed = parseMediumString(artwork.medium, mediums);
    setUpdateForm({
      title: artwork.title,
      description: artwork.description,
      location: artwork.location,
      imageUrl: artwork.image.url,
      imageAlt: artwork.image.alt,
      mediumCategory: parsed.category,
      mediumSubtype: parsed.subtype,
      mediumCustom: parsed.custom,
    });
    setEditTarget(artwork);
  }

  async function handleSave(id: string, medium: string) {
    const form = updateForm;
    await update(id, {
      title: form.title.trim() || undefined,
      medium: medium || undefined,
      description: form.description.trim() || undefined,
      location: form.location.trim() || undefined,
      image: form.imageUrl.trim()
        ? {
            url: form.imageUrl.trim(),
            alt: form.imageAlt.trim() || editTarget!.image.alt,
          }
        : undefined,
    });
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Loading artworks...</p>
      </div>
    );
  }

  return (
    <>
      <section className="space-y-4">
        {artworks.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-slate-500">You have no artworks yet.</p>
          </div>
        ) : (
          artworks.map((artwork) => (
            <ArtworkListCard
              key={artwork.id}
              artwork={artwork}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
            />
          ))
        )}
      </section>

      {editTarget && (
        <EditArtworkModal
          artwork={editTarget}
          form={updateForm}
          mediums={mediums}
          onFormChange={(patch) => setUpdateForm((f) => ({ ...f, ...patch }))}
          onSave={handleSave}
          onClose={() => setEditTarget(null)}
        />
      )}

      {deleteTarget && (
        <DeleteArtworkModal
          artwork={deleteTarget}
          onConfirm={remove}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}

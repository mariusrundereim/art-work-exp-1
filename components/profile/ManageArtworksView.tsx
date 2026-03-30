"use client";

import { useState } from "react";
import type { Artwork } from "@/app/types/types";
import type { UpdateForm } from "@/app/types/medium";
import { EMPTY_FORM } from "@/app/types/medium";
import { parseMediumString } from "@/lib/utils/medium-utils";
import { useAuthGuard } from "@/app/hooks/useAuthGuard";
import { useArtworks, type ArtworkSortField } from "@/app/hooks/useArtworks";
import { useMediums } from "@/app/hooks/useMediums";
import ArtworkListCard from "./ArtworkListCard";
import EditArtworkModal from "../artwork/EditArtworkModal";
import DeleteArtworkModal from "../artwork/DeleteArtworkModal";
import Select from "@/components/ui/Select";
import Toggle from "@/components/ui/Toggle";
import Pagination from "@/components/ui/Pagination";

// ─── Sort field options ───────────────────────────────────────────────────────

const SORT_FIELDS = [
  { value: "created", label: "Date Created" },
  { value: "updated", label: "Date Updated" },
  { value: "title", label: "Title" },
] as const;

const PAGE_LIMIT = 10;

const TABLE_HEADERS = ["Artwork Details", "Medium", "Timeline", "Actions"];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ManageArtworksView() {
  const auth = useAuthGuard();
  const mediums = useMediums();

  // Pagination & sort state
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<ArtworkSortField>("created");
  const [sortAsc, setSortAsc] = useState(false);

  // Modal state — kept exactly as original
  const [editTarget, setEditTarget] = useState<Artwork | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Artwork | null>(null);
  const [updateForm, setUpdateForm] = useState<UpdateForm>(EMPTY_FORM);

  const { artworks, meta, loading, update, remove } = useArtworks(auth, {
    page,
    limit: PAGE_LIMIT,
    sort: sortField,
    sortOrder: sortAsc ? "asc" : "desc",
  });

  // ── Sort handlers (reset page on change) ──────────────────────────────────

  function handleSortFieldChange(value: string) {
    setSortField(value as ArtworkSortField);
    setPage(1);
  }

  function handleSortOrderChange(asc: boolean) {
    setSortAsc(asc);
    setPage(1);
  }

  // ── Edit helpers (kept exactly as original) ───────────────────────────────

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
    await update(id, {
      title: updateForm.title.trim() || undefined,
      medium: medium || undefined,
      description: updateForm.description.trim() || undefined,
      location: updateForm.location.trim() || undefined,
      image: updateForm.imageUrl.trim()
        ? {
            url: updateForm.imageUrl.trim(),
            alt: updateForm.imageAlt.trim() || editTarget!.image.alt,
          }
        : undefined,
    });
  }

  return (
    <div className="space-y-8">
      {/* ── Header + Sort Controls ─────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Archive Overview
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Manage Artworks
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sort by
          </span>
          <Select
            value={sortField}
            onChange={(e) => handleSortFieldChange(e.target.value)}
          >
            {SORT_FIELDS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </Select>
          <Toggle
            value={sortAsc}
            onChange={handleSortOrderChange}
            labelA="DESC"
            labelB="ASC"
          />
        </div>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────────── */}
      <div>
        <div className="hidden items-center gap-6 border-b border-slate-200 pb-3 sm:grid sm:grid-cols-[minmax(0,1fr)_160px_220px_176px]">
          {TABLE_HEADERS.map((label) => (
            <span
              key={label}
              className="text-xs font-semibold uppercase tracking-wider text-slate-400"
            >
              {label}
            </span>
          ))}
        </div>

        {loading && (
          <p className="py-16 text-center text-sm text-slate-400">
            Loading artworks…
          </p>
        )}
        {!loading && artworks.length === 0 && (
          <p className="py-16 text-center text-sm text-slate-400">
            You have no artworks yet.
          </p>
        )}
        {!loading &&
          artworks.map((artwork) => (
            <ArtworkListCard
              key={artwork.id}
              artwork={artwork}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
            />
          ))}
      </div>

      {/* ── Pagination ────────────────────────────────────────────────────── */}
      {meta && meta.totalCount > 0 && (
        <Pagination
          currentPage={meta.currentPage}
          pageCount={meta.pageCount}
          totalCount={meta.totalCount}
          limit={PAGE_LIMIT}
          onPageChange={setPage}
        />
      )}

      {/* ── Modals — prop contracts kept exactly as original ──────────────── */}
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
    </div>
  );
}

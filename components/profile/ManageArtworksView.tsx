"use client";

import { useState } from "react";
import type { Artwork } from "@/app/types/types";
import { useAuthGuard } from "@/app/hooks/useAuthGuard";
import { useMediums } from "@/app/hooks/useMediums";
import { useArtworks } from "@/app/hooks/useArtworks";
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

type SortField = (typeof SORT_FIELDS)[number]["value"];

const PAGE_LIMIT = 10;

// ─── Table header columns ─────────────────────────────────────────────────────
// Must match the grid in ArtworkListCard
const TABLE_HEADERS = ["Artwork Details", "Medium", "Timeline", "Actions"];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ManageArtworksView() {
  const auth = useAuthGuard();
  const { mediums } = useMediums();

  // Pagination & sort
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>("created");
  const [sortAsc, setSortAsc] = useState(false); // false = DESC (newest first)

  // Modal targets
  const [editArtwork, setEditArtwork] = useState<Artwork | null>(null);
  const [deleteArtwork, setDeleteArtwork] = useState<Artwork | null>(null);

  const {
    artworks,
    meta,
    loading,
    error,
    handleArtworkUpdated,
    handleArtworkDeleted,
  } = useArtworks(auth?.user?.name ?? "", {
    page,
    limit: PAGE_LIMIT,
    sort: sortField,
    sortOrder: sortAsc ? "asc" : "desc",
  });

  const handleSortFieldChange = (value: string) => {
    setSortField(value as SortField);
    setPage(1); // reset to first page on sort change
  };

  const handleSortAscChange = (asc: boolean) => {
    setSortAsc(asc);
    setPage(1);
  };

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
            onChange={handleSortAscChange}
            labelA="DESC"
            labelB="ASC"
          />
        </div>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────────── */}
      <div>
        {/* Header row — desktop only, must share grid with ArtworkListCard */}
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

        {/* States */}
        {loading && (
          <p className="py-16 text-center text-sm text-slate-400">
            Loading artworks…
          </p>
        )}
        {error && (
          <p className="py-16 text-center text-sm text-rose-500">{error}</p>
        )}
        {!loading && !error && artworks.length === 0 && (
          <p className="py-16 text-center text-sm text-slate-400">
            No artworks found.
          </p>
        )}

        {/* Rows */}
        {!loading &&
          !error &&
          artworks.map((artwork) => (
            <ArtworkListCard
              key={artwork.id}
              artwork={artwork}
              onEdit={setEditArtwork}
              onDelete={setDeleteArtwork}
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

      {/* ── Modals ────────────────────────────────────────────────────────── */}
      {editArtwork && (
        <EditArtworkModal
          artwork={editArtwork}
          mediums={mediums}
          onClose={() => setEditArtwork(null)}
          onUpdated={(updated) => {
            handleArtworkUpdated(updated);
            setEditArtwork(null);
          }}
        />
      )}
      {deleteArtwork && (
        <DeleteArtworkModal
          artwork={deleteArtwork}
          onClose={() => setDeleteArtwork(null)}
          onDeleted={() => {
            handleArtworkDeleted(deleteArtwork.id);
            setDeleteArtwork(null);
          }}
        />
      )}
    </div>
  );
}

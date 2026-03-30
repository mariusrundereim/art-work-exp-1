import type { Artwork } from "@/app/types/types";
import { formatRelativeTime } from "@/lib/utils/relative-time";

// ─── Shared column grid ───────────────────────────────────────────────────────
// This string must match the header row in ManageArtworksView.
// Columns: [Artwork Details | Medium | Timeline | Actions]
export const ARTWORK_TABLE_COLS =
  "sm:grid-cols-[minmax(0,1fr)_160px_220px_176px]";

type ArtworkListCardProps = {
  artwork: Artwork;
  onEdit: (artwork: Artwork) => void;
  onDelete: (artwork: Artwork) => void;
};

export default function ArtworkListCard({
  artwork,
  onEdit,
  onDelete,
}: ArtworkListCardProps) {
  const imageAlt =
    artwork.image.alt?.trim() || `${artwork.title} artwork image`;
  const createdYear = new Date(artwork.created).getFullYear();
  const updatedRelative = formatRelativeTime(artwork.updated);

  return (
    // Mobile: 2-col grid (details | actions)
    // sm+:   4-col grid matching the header — Actions moved to col 4 via sm:order-last
    <article className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-slate-100 py-4 last:border-0 sm:grid-cols-[minmax(0,1fr)_160px_220px_176px] sm:gap-6">
      {/* Col 1 — Artwork Details (always visible) */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:h-14 sm:w-14">
          <img
            src={artwork.image.url}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {artwork.title}
          </h3>
          {/* Mobile: show medium inline under title */}
          <p className="truncate text-xs text-slate-400 sm:hidden">
            {artwork.medium}
          </p>
          {/* sm+: show description under title */}
          <p className="hidden truncate text-xs text-slate-400 sm:block">
            {artwork.description}
          </p>
        </div>
      </div>

      {/* Col 2 on mobile (auto) → pushed to Col 4 on sm+ via order-last */}
      <div className="flex items-center gap-2 sm:order-last sm:gap-3">
        <button
          type="button"
          onClick={() => onEdit(artwork)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(artwork)}
          className="text-xs font-semibold text-rose-600 transition hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          Delete
        </button>
      </div>

      {/* Col 2 on sm+ — Medium (hidden on mobile) */}
      <span className="hidden text-sm text-slate-600 sm:block">
        {artwork.medium}
      </span>

      {/* Col 3 on sm+ — Timeline (hidden on mobile) */}
      <div className="hidden sm:block">
        <p className="text-sm text-slate-700">Created: {createdYear}</p>
        <p className="text-xs text-slate-400">Updated: {updatedRelative}</p>
      </div>
    </article>
  );
}

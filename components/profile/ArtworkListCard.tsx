import type { Artwork } from '@/app/types/types';
import Button from '@/components/ui/Button';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
});

type ArtworkListCardProps = {
  artwork: Artwork;
  onEdit: (artwork: Artwork) => void;
  onDelete: (artwork: Artwork) => void;
};

export default function ArtworkListCard({ artwork, onEdit, onDelete }: ArtworkListCardProps) {
  const imageAlt = artwork.image.alt?.trim() || `${artwork.title} artwork image`;

  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-5 sm:p-5">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-24">
        <img
          src={artwork.image.url}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-slate-900">{artwork.title}</h3>
              <p className="text-sm text-slate-500">By {artwork.artist}</p>
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {artwork.year}
            </span>
          </div>

          <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
            <div className="flex gap-1">
              <dt className="font-medium text-slate-700">Medium:</dt>
              <dd>{artwork.medium}</dd>
            </div>
            <div className="flex gap-1">
              <dt className="font-medium text-slate-700">Location:</dt>
              <dd>{artwork.location}</dd>
            </div>
            <div className="flex gap-1">
              <dt className="font-medium text-slate-700">Updated:</dt>
              <dd>{DATE_FORMATTER.format(new Date(artwork.updated))}</dd>
            </div>
          </dl>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="px-3 py-1.5 text-xs"
            onClick={() => onEdit(artwork)}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            className="px-3 py-1.5 text-xs"
            onClick={() => onDelete(artwork)}
          >
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}

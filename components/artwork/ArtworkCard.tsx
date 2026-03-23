import Link from "next/link";
import type { Artwork } from "@/app/types/types";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
});

type ArtworkCardProps = {
  artwork: Artwork;
};

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
  const imageAlt =
    artwork.image.alt?.trim() || `${artwork.title} artwork image`;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="aspect-4/3 w-full overflow-hidden bg-slate-200">
        <img
          src={artwork.image.url}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <header className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                {artwork.title}
              </h2>
              <p className="text-sm text-slate-600">By {artwork.artist}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {artwork.year}
            </span>
          </div>
          <p className="text-sm leading-6 text-slate-600">
            {artwork.description}
          </p>
        </header>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-900">Medium</dt>
            <dd className="mt-1 text-slate-600">{artwork.medium}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">Location</dt>
            <dd className="mt-1 text-slate-600">{artwork.location}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">Owner</dt>
            <dd className="mt-1 text-slate-600">{artwork.owner.name}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">Updated</dt>
            <dd className="mt-1 text-slate-600">
              {DATE_FORMATTER.format(new Date(artwork.updated))}
            </dd>
          </div>
        </dl>

        <footer className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <span>
            Created {DATE_FORMATTER.format(new Date(artwork.created))}
          </span>
          <Link
            href={`/artworks/${artwork.id}`}
            className="text-sm font-medium text-slate-900 transition hover:text-slate-700"
            aria-label={`View details for ${artwork.title}`}
          >
            View details
          </Link>
        </footer>
      </div>
    </article>
  );
}

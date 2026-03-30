import Link from "next/link";
import type { Artwork } from "@/app/types/types";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
});

type ArtworkDetailCardProps = {
  artwork: Artwork;
};

export default function ArtworkDetailCard({ artwork }: ArtworkDetailCardProps) {
  const imageAlt =
    artwork.image.alt?.trim() || `${artwork.title} artwork image`;
  const ownerAvatarAlt =
    artwork.owner.avatar?.alt?.trim() || `${artwork.owner.name} avatar`;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <div className="bg-slate-100">
          <div className="aspect-4/3 h-full w-full overflow-hidden lg:aspect-auto lg:min-h-full">
            <img
              src={artwork.image.url}
              alt={imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8 lg:p-10">
          <header className="space-y-4">
            <Link
              href="/artworks"
              className="inline-flex items-center text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              ← Back to artworks
            </Link>

            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                    Artwork details
                  </p>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    {artwork.title}
                  </h1>
                  <p className="text-base text-slate-600 sm:text-lg">
                    By {artwork.artist}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                  {artwork.year}
                </span>
              </div>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {artwork.description}
              </p>
            </div>
          </header>

          <section aria-labelledby="artwork-meta-heading" className="space-y-4">
            <h2
              id="artwork-meta-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Artwork information
            </h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-sm font-medium text-slate-900">Medium</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  {artwork.medium}
                </dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-sm font-medium text-slate-900">Location</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  {artwork.location}
                </dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-sm font-medium text-slate-900">Created</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  {DATE_FORMATTER.format(new Date(artwork.created))}
                </dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-sm font-medium text-slate-900">Updated</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  {DATE_FORMATTER.format(new Date(artwork.updated))}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="artwork-owner-heading"
            className="space-y-4 border-t border-slate-200 pt-6"
          >
            <h2
              id="artwork-owner-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Owner
            </h2>

            <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
              {artwork.owner.avatar?.url ? (
                <img
                  src={artwork.owner.avatar.url}
                  alt={ownerAvatarAlt}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 text-lg font-semibold text-slate-700"
                >
                  {artwork.owner.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {artwork.owner.name}
                </p>
                {artwork.owner.email ? (
                  <p className="text-sm text-slate-600 break-all">
                    {artwork.owner.email}
                  </p>
                ) : (
                  <p className="text-sm text-slate-600">No email available</p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

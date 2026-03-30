// import ArtworksView from '@/components/artwork/ArtworksView';
import ArtworksView from "@/components/artwork/ArtworksView/index";
import { getArtworks } from "@/lib/api/artworks";

export default async function ArtworksPage() {
  const artworks = await getArtworks();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
            Artwork collection
          </p>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Discover and filter artworks
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
              Browse artworks in a clean grid, then filter by title, artist,
              medium, location, or owner.
            </p>
          </div>
        </section>

        <ArtworksView artworks={artworks} />
      </div>
    </main>
  );
}

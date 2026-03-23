import Link from 'next/link';
import ArtworkDetailCard from '@/components/artwork/ArtworkDetailCard';
import { getArtworkById } from '@/lib/api/artworks';

type ArtworkDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ArtworkDetailPage({ params }: ArtworkDetailPageProps) {
  const { id } = await params;
  const artwork = await getArtworkById(id);

  if (!artwork) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm sm:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Artwork</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Artwork not found</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            The artwork you requested could not be found. It may have been removed or the id is invalid.
          </p>
          <Link
            href="/artworks"
            className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Back to artworks
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ArtworkDetailCard artwork={artwork} />
      </div>
    </main>
  );
}

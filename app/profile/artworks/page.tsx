import ManageArtworksView from '@/components/profile/ManageArtworksView';

export default function ManageArtworksPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manage Artworks</h1>
        <p className="mt-1 text-sm text-slate-500">Edit or delete artworks you have posted.</p>
      </div>
      <ManageArtworksView />
    </section>
  );
}

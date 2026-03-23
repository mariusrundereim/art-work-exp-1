import CreateArtworkForm from '@/components/artwork/CreateArtworkForm';

export default function CreateArtworkPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Artworks</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">Create artwork</h1>
        <p className="text-sm text-slate-600 sm:text-base">
          Add a new artwork using the Noroff API request model.
        </p>
      </div>

      <CreateArtworkForm />
    </main>
  );
}

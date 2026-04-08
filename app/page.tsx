export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="bg-slate-800 rounded-2xl">
        <div className="min-h-75 px-4 py-10">
          <h2 className="text-white">Discover artworks</h2>
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-8 border border-amber-700">
        <section className="space-y-3">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Artists
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
              Showing artists in a simple tags grid
            </p>
          </div>
          <div className="bg-gray-200 inline-block p-2 px-4 rounded-2xl">
            <p>Morelle</p>
          </div>
        </section>
      </div>
    </main>
  );
}

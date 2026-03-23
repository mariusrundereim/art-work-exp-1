'use client';

export type ArtworkFilterValues = {
  search: string;
  medium: string;
  location: string;
  owner: string;
};

type ArtworkFiltersProps = {
  values: ArtworkFilterValues;
  mediumOptions: string[];
  locationOptions: string[];
  ownerOptions: string[];
  onChange: (nextValues: ArtworkFilterValues) => void;
  onReset: () => void;
};

export default function ArtworkFilters({
  values,
  mediumOptions,
  locationOptions,
  ownerOptions,
  onChange,
  onReset,
}: ArtworkFiltersProps) {
  return (
    <section
      aria-labelledby="artwork-filters-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="artwork-filters-heading" className="text-lg font-semibold text-slate-900">
            Filter artworks
          </h2>
          <p className="text-sm text-slate-600">Refine the grid with simple client-side filters.</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          aria-label="Reset artwork filters"
        >
          Reset filters
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Search</span>
          <input
            type="search"
            value={values.search}
            onChange={(event) => onChange({ ...values, search: event.target.value })}
            placeholder="Search title or artist"
            className="min-h-11 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Medium</span>
          <select
            value={values.medium}
            onChange={(event) => onChange({ ...values, medium: event.target.value })}
            className="min-h-11 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500"
          >
            <option value="">All media</option>
            {mediumOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Location</span>
          <select
            value={values.location}
            onChange={(event) => onChange({ ...values, location: event.target.value })}
            className="min-h-11 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500"
          >
            <option value="">All locations</option>
            {locationOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Owner</span>
          <select
            value={values.owner}
            onChange={(event) => onChange({ ...values, owner: event.target.value })}
            className="min-h-11 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500"
          >
            <option value="">All owners</option>
            {ownerOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

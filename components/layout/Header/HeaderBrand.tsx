import Link from 'next/link';

export default function HeaderBrand() {
  return (
    <Link
      href="/artworks"
      className="inline-flex items-center rounded-md px-1 py-2 text-lg font-extrabold uppercase tracking-[0.18em] text-slate-950 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      aria-label="Go to artworks page"
    >
      ART.WORK
    </Link>
  );
}

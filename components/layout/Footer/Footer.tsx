"use client";

const links = [
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Cookies", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white max-h-22.5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-sm text-slate-700">
          <span className="text-base font-extrabold uppercase tracking-[0.18em] text-slate-950">
            ART.WORK
          </span>
          <span className="text-slate-500">© 2026 Artwork</span>
        </div>

        <nav aria-label="Footer">
          <ul className="flex items-center gap-4 text-sm text-slate-600">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-disabled="true"
                  tabIndex={-1}
                  onClick={(e) => e.preventDefault()}
                  className="pointer-events-none cursor-default text-slate-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

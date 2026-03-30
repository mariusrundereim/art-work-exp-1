import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type PaginationProps = {
  currentPage: number;
  pageCount: number;
  totalCount: number;
  limit: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  pageCount,
  totalCount,
  limit,
  onPageChange,
}: PaginationProps) {
  const from = totalCount === 0 ? 0 : (currentPage - 1) * limit + 1;
  const to = Math.min(currentPage * limit, totalCount);
  const pages = buildPageRange(currentPage, pageCount);

  return (
    <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Displaying {from}–{to} of {totalCount} artworks
      </p>

      {pageCount > 1 && (
        <nav className="flex items-center gap-1" aria-label="Pagination">
          <PageButton
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </PageButton>

          {pages.map((page, i) =>
            page === "…" ? (
              <span
                key={`ellipsis-${i}`}
                className="flex h-8 w-8 items-center justify-center text-sm text-slate-400"
              >
                …
              </span>
            ) : (
              <PageButton
                key={page}
                onClick={() => onPageChange(page as number)}
                active={currentPage === page}
              >
                {page}
              </PageButton>
            ),
          )}

          <PageButton
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === pageCount}
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </PageButton>
        </nav>
      )}
    </div>
  );
}

// ─── Internal page button ────────────────────────────────────────────────────

type PageButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

function PageButton({ active, className, ...props }: PageButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition",
        active
          ? "bg-slate-900 text-white"
          : "border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

// ─── Page range builder ──────────────────────────────────────────────────────

function buildPageRange(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "…", total];
  }
  if (current >= total - 3) {
    return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "…", current - 1, current, current + 1, "…", total];
}

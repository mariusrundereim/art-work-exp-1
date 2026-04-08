"use client";

import type { Artwork } from "@/app/types/types";
import { formatRelativeTime } from "@/lib/utils/relative-time";
import Button from "@/components/ui/Button";

interface ArtworkCardDetailsProps {
  artwork: Artwork;
  detailsVisible: boolean;
}

export function ArtworkCardDetails({
  artwork,
  detailsVisible,
}: ArtworkCardDetailsProps) {
  const { title, medium, owner, updated, year } = artwork;
  const relativeTime = formatRelativeTime(updated);

  return (
    <div
      aria-hidden={!detailsVisible}
      className={[
        "absolute z-10 bg-white flex flex-col justify-between p-5",
        "transition-transform duration-300 ease-in-out",
        // Mobile: bottom panel
        "bottom-0 left-0 w-full h-[68%] rounded-t-2xl",
        detailsVisible ? "translate-y-0" : "translate-y-full",
        // Desktop overrides: right panel
        "sm:top-0 sm:bottom-auto sm:left-auto sm:right-0 sm:w-[56%] sm:h-full sm:rounded-l-2xl sm:rounded-tr-none",
        "sm:translate-y-0",
        "sm:translate-x-full sm:group-hover:translate-x-0",
      ].join(" ")}
    >
      {/* Top section */}
      <div className="space-y-3">
        <h3 className="font-black uppercase text-slate-900 text-lg sm:text-2xl leading-tight line-clamp-3 tracking-tight">
          {title}
        </h3>

        <span className="inline-block bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full">
          {relativeTime}
        </span>

        <div className="grid grid-cols-2 gap-x-3 pt-1">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
              Medium
            </p>
            <p className="text-sm text-slate-700 font-medium leading-snug">
              {medium}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
              Owner
            </p>
            <p className="text-sm text-slate-700 font-medium leading-snug truncate">
              {owner.name}
            </p>
          </div>
        </div>
      </div>

      <Button
        variant="outline"
        aria-label="Reset artwork filters"
        className="text-lg font-medium"
      >
        View Artwork
      </Button>
    </div>
  );
}

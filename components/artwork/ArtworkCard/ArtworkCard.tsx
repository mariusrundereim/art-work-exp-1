"use client";

import { useRouter } from "next/navigation";
import type { Artwork } from "@/app/types/types";
import { useArtworkCard } from "@/app/hooks/useArtworkCard";
import { ArtworkCardImage } from "./ArtworkCardImage";
import { ArtworkCardDetails } from "./ArtworkCardDetails";

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  const router = useRouter();
  const {
    detailsVisible,
    setDetailsVisible,
    handleTouchStart,
    handleTouchEnd,
  } = useArtworkCard();

  const href = `/artworks/${artwork.id}`;

  function navigate() {
    router.push(href);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View artwork: ${artwork.title}`}
      className="group relative block w-full aspect-square overflow-hidden rounded-2xl shadow-md hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-shadow duration-300 cursor-pointer"
      onClick={navigate}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") navigate();
        if (e.key === "Escape") setDetailsVisible(false);
      }}
    >
      {/* Layer 1: artwork image */}
      <ArtworkCardImage image={artwork.image} title={artwork.title} />

      {/* Layer 2: animated details overlay */}
      <ArtworkCardDetails artwork={artwork} detailsVisible={detailsVisible} />

      {/* Mobile-only swipe hint pill */}
      {!detailsVisible && (
        <div
          aria-hidden="true"
          className="sm:hidden absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none"
        >
          <div className="w-8 h-1 rounded-full bg-white/70" />
          <span className="text-white/70 text-[10px] font-medium uppercase tracking-widest">
            Swipe up
          </span>
        </div>
      )}
    </div>
  );
}

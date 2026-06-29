import Image from "next/image";
import { useState } from "react";
import type { ArtworkImage } from "@/app/types/types";

interface ArtworkCardImageProps {
  image: ArtworkImage | null;
  title: string;
}

/**
 * Square image container with:
 * - next/image lazy loading + automatic format optimisation (built-in)
 * - onError fallback to /placeholder.png
 * - Subtle overlay so the details panel edge blends cleanly
 *
 * Requires next.config.js to allow any https hostname via:
 *   images: { remotePatterns: [{ protocol: "https", hostname: "**", pathname: "/**" }] }
 */
export function ArtworkCardImage({ image, title }: ArtworkCardImageProps) {
  const [src, setSrc] = useState(image?.url || "/placeholder.png");

  return (
    <div className="absolute inset-0">
      <Image
        src={src}
        alt={image?.alt || title}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 100vw, 50vw"
        className="object-cover"
        onError={() => setSrc("/placeholder.png")}
      />
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-black/10 pointer-events-none" />
    </div>
  );
}

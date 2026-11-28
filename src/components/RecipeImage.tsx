"use client";

import { useState } from "react";
import Image from "next/image";
import { Utensils } from "lucide-react";
import { isConfiguredDriveImage } from "@/lib/drive";

interface RecipeImageProps {
  src?: string;
  driveId?: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
  compact?: boolean;
}

/**
 * Renders Google Drive-hosted recipe photography via next/image,
 * gracefully falling back to a warm cream editorial placeholder if
 * the Drive file ID is not yet set or fails to load.
 */
export default function RecipeImage({
  src,
  driveId,
  alt,
  width = 1200,
  height = 900,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  compact = false,
}: RecipeImageProps) {
  const [hasError, setHasError] = useState(false);
  const canRenderRemote = isConfiguredDriveImage(src, driveId) && !hasError && Boolean(src);

  if (!canRenderRemote) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-peach/30 to-sage/40 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white/80 text-forest shadow-xs">
          <Utensils className={compact ? "h-4 w-4" : "h-5 w-5"} />
        </div>
        {!compact && (
          <p className="max-w-[85%] font-serif text-sm font-bold leading-snug text-ink sm:text-base">
            {alt}
          </p>
        )}
        {!compact && (
          <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest/80">
            NotCode Kitchen
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src!}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

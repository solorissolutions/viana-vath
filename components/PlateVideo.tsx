"use client";

import { cn } from "@/lib/cn";

export function PlateVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const normalizedSrc = encodeURI(decodeURI(src));
  const normalizedPoster = poster ? encodeURI(decodeURI(poster)) : undefined;

  return (
    <div className={cn("relative aspect-video overflow-hidden bg-surface", className)}>
      <video
        className="h-full w-full object-cover"
        src={normalizedSrc}
        poster={normalizedPoster}
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-line" />
    </div>
  );
}

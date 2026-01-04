import Image from "next/image";
import { cn } from "@/lib/cn";

export function PlateImage({
  src,
  alt,
  priority,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const normalizedSrc = encodeURI(decodeURI(src));

  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-surface", className)}>
      <Image
        src={normalizedSrc}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1100px"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-line" />
    </div>
  );
}

import Image from "next/image";
import type { CSSProperties } from "react";

interface TintedImageProps {
  src: string;
  alt: string;
  baseFilter: string;
  overlayColor: string | null;
  overlayBlend: CSSProperties["mixBlendMode"];
  overlayOpacity: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function TintedImage({
  src,
  alt,
  baseFilter,
  overlayColor,
  overlayBlend,
  overlayOpacity,
  className,
  priority,
  sizes,
}: TintedImageProps) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? "50vw"}
        className="object-cover"
        style={{ filter: baseFilter }}
      />
      {overlayColor && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: overlayColor, mixBlendMode: overlayBlend, opacity: overlayOpacity }}
        />
      )}
    </div>
  );
}

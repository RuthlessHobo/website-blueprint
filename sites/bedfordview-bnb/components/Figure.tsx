import Image from "next/image";
import { MEDIA, src, type Asset } from "@/lib/media";

/**
 * Every image on the site goes through here, so every image gets the same
 * three things without anyone remembering to add them:
 *
 *  1. width + height, so space is reserved before the file lands — unsized
 *     media is the number one cause of bad CLS
 *     (knowledge/performance/reserve-image-space.md);
 *  2. a real alt string, written in the manifest, never derived from a filename;
 *  3. a sage placeholder fill behind the frame, so a slow or missing image
 *     leaves a considered empty surface rather than a white hole.
 */
export function Figure({
  asset,
  className = "",
  imgClassName = "",
  sizes = "100vw",
  priority = false,
}: {
  asset: keyof typeof MEDIA;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const a: Asset = MEDIA[asset];

  return (
    <div className={`overflow-hidden bg-sage ${className}`}>
      <Image
        src={src(a)}
        alt={a.alt}
        width={a.width}
        height={a.height}
        sizes={sizes}
        priority={priority}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

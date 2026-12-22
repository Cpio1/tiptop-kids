import type { SitePhoto } from "@/config/photos";
import { asset } from "@/lib/assets";

/**
 * Фотография из public/. Путь проходит через asset(), поэтому работает и в подпапке GitHub Pages.
 * width/height задают исходные пропорции: место резервируется до загрузки, фото не растягивается.
 */
export function Photo({ photo, alt, className, eager }: { photo: SitePhoto; alt: string; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(photo.src)}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}

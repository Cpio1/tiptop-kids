import type { SitePhoto } from "./photos";

/**
 * Две фотографии-«полароида» в разделе «Родителям».
 * Подписи и alt-тексты — в locales (parents.photos.items), порядок должен совпадать.
 */
export const parentPhotos: SitePhoto[] = [
  { src: "images/parents-meeting.webp", width: 900, height: 675 },
  { src: "images/parents-celebration.webp", width: 900, height: 675 },
];

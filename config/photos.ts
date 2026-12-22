/**
 * Фотографии детского сада (кроме раздела «Родителям» — они в config/parents.ts).
 *
 * Файлы лежат в public/images/ (WebP), исходники — в photos-original/ (на сайт не попадают).
 * width и height — реальный размер файла. Подписи и alt-тексты — в locales → photos.
 */
export type SitePhoto = {
  /** Путь внутри папки public, без ведущего слеша */
  src: string;
  width: number;
  height: number;
};

export const sitePhotos = {
  hero: { src: "images/hero-entrance.webp", width: 720, height: 1280 },
  about: { src: "images/about-group-room.webp", width: 1200, height: 675 },
  groups: { src: "images/groups-crafts.webp", width: 960, height: 720 },
} satisfies Record<string, SitePhoto>;

/** Фотографии занятий; порядок совпадает с locales → photos.activities[id].alts */
export const activityPhotos = {
  speech: [{ src: "images/activity-speech.webp", width: 900, height: 1028 }],
  gymnastics: [
    { src: "images/activity-gymnastics-1.webp", width: 1100, height: 619 },
    { src: "images/activity-gymnastics-2.webp", width: 1000, height: 750 },
  ],
} satisfies Record<string, SitePhoto[]>;

/** Раздел «Наш день»; порядок совпадает с locales → photos.day */
export const dayPhotos: SitePhoto[] = [
  { src: "images/day-circle.webp", width: 720, height: 936 },
  { src: "images/day-drawing.webp", width: 800, height: 800 },
  { src: "images/day-kazakh-language.webp", width: 720, height: 1016 },
  { src: "images/day-playing.webp", width: 640, height: 1138 },
];

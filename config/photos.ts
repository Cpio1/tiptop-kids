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
  // Ниже — стоковые фото (не снимки детского сада), лицензия Unsplash: https://unsplash.com/license
  // creativity: Julietta Watson (https://unsplash.com/photos/1VT2qoBtc-k), Anna Kolosyuk (https://unsplash.com/photos/D5nh6mCW52c)
  // music: Le Tia (https://unsplash.com/photos/9De-3zM8VY8), Eric Prouzet (https://unsplash.com/photos/aAmru_r8e8Y)
  // logic: Michał Bożek (https://unsplash.com/photos/RcxR1aLw8X0), Anna Mysłowska-Kiczek (https://unsplash.com/photos/VREYTFaCNPk)
  creativity: [
    { src: "images/activity-creativity-1.webp", width: 900, height: 600 },
    { src: "images/activity-creativity-2.webp", width: 900, height: 600 },
  ],
  music: [
    { src: "images/activity-music-1.webp", width: 900, height: 600 },
    { src: "images/activity-music-2.webp", width: 900, height: 600 },
  ],
  logic: [
    { src: "images/activity-logic-1.webp", width: 900, height: 600 },
    { src: "images/activity-logic-2.webp", width: 900, height: 600 },
  ],
} satisfies Record<string, SitePhoto[]>;

/** Раздел «Наш день»; порядок совпадает с locales → photos.day */
export const dayPhotos: SitePhoto[] = [
  { src: "images/day-circle.webp", width: 720, height: 936 },
  { src: "images/day-drawing.webp", width: 800, height: 800 },
  { src: "images/day-kazakh-language.webp", width: 720, height: 1016 },
  { src: "images/day-playing.webp", width: 640, height: 1138 },
];

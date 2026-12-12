/** Идентификаторы секций (якоря) в порядке следования на странице. */
export const SECTION_IDS = [
  "about",
  "groups-food",
  "activities",
  "daily-life",
  "gallery",
  "documents",
  "contacts",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

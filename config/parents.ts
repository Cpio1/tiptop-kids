/**
 * Две фотографии-«полароида» в разделе «Родителям».
 *
 * Подписи берутся из locales (parents.photos.captions), поэтому фотография
 * должна соответствовать подписи:
 *   1 — «Первые шаги в детском саду» / «Балабақшадағы алғашқы қадамдар»;
 *   2 — «Вместе играть веселее» / «Бірге ойнау қызықты».
 *
 * Чтобы показать настоящую фотографию, положите файл в public/gallery/
 * и укажите путь в src, например: src: "gallery/parents-01.webp".
 * Пока src равен null, вместо фото показывается аккуратная иллюстрация.
 */
export type ParentPhoto = {
  /** Путь внутри папки public, без ведущего слеша; null — показать иллюстрацию */
  src: string | null;
  /** Иллюстрации-заглушки из public/decorations/ */
  placeholder: { main: string; extra: string; bg: string };
};

export const parentPhotos: ParentPhoto[] = [
  { src: null, placeholder: { main: "backpack", extra: "sun_with_face", bg: "from-sun-soft to-sky-soft" } },
  { src: null, placeholder: { main: "teddy_bear", extra: "puzzle_piece", bg: "from-mint-soft to-lilac-soft" } },
];

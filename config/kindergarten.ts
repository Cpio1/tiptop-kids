/**
 * Единый конфигурационный файл ясли-детского сада «ТірТор».
 *
 * Все контактные данные, ссылки, статистика, режим работы и настройки занятий
 * хранятся здесь. Компоненты берут данные только отсюда — чтобы обновить сайт,
 * достаточно изменить этот файл (тексты интерфейса — в папке locales/).
 */

export type ActivityId = "speech" | "gymnastics" | "creativity" | "music" | "logic";

export type ActivityConfig = {
  id: ActivityId;
  /** false — направление скрыто на сайте. Включайте только после подтверждения детским садом. */
  enabled: boolean;
  /** Подтверждённое занятие (true) или предложение для будущей программы (false). */
  confirmed: boolean;
  color: "bubble" | "mint" | "sun" | "lilac" | "sky" | "tangerine";
  /** Декоративные иллюстрации из public/decorations/ (без расширения пути до public). */
  illustrations: string[];
};

export type MealDay = {
  /** Ключ дня недели — переводится через locales (menu.days). */
  day: "mon" | "tue" | "wed" | "thu" | "fri";
  /** Блюда по приёмам пищи (4 элемента) на двух языках. */
  meals: { kz: string; ru: string }[];
};

export const kindergarten = {
  name: {
    ru: "Ясли-детский сад «ТірТор»",
    kz: "«ТірТор» бөбекжай-балабақшасы",
    short: "ТірТор",
  },

  phones: [
    { display: "+7 707 207 30 84", tel: "+77072073084", whatsapp: "77072073084" },
    { display: "+7 707 227 67 38", tel: "+77072276738", whatsapp: "77072276738" },
  ],

  instagram: {
    handle: "@tiptop_ashibulak",
    url: "https://www.instagram.com/tiptop_ashibulak/",
  },

  tiktok: {
    handle: "@tiptop20218",
    url: "https://www.tiktok.com/@tiptop20218",
  },

  /** Режим работы: понедельник – пятница. Суббота и воскресенье — выходные. */
  hours: {
    open: "07:30",
    close: "18:00",
    /** Дни для Schema.org */
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },

  stats: {
    groups: 4,
    children: 85,
    ageFrom: "1,5",
    ageTo: "6",
    languages: 2,
    mealsPerDay: 3,
  },

  /**
   * Группы. Официальные названия групп (кроме средней) и возрастные диапазоны
   * не предоставлены — поэтому используются номера. Название берётся из locales
   * (groups.names[nameKey]).
   */
  groups: [
    { nameKey: "g1", children: 20, theme: "cubes" },
    { nameKey: "middle", children: 25, theme: "clouds" },
    { nameKey: "g3", children: 20, theme: "puzzles" },
    { nameKey: "g4", children: 20, theme: "stars" },
  ] as const,

  /**
   * Недельное меню. Пока не предоставлено — null.
   * Чтобы показать меню, замените null на массив вида:
   * [{ day: "mon", meals: [{ kz: "...", ru: "..." }, { kz: "...", ru: "..." }, ...] }, ...]
   */
  weeklyMenu: null as MealDay[] | null,

  /**
   * Развивающие занятия. Подтверждены: логопедия и гимнастика.
   * Остальные — предложения для будущей программы (enabled: false).
   * Чтобы показать направление на сайте, поставьте enabled: true.
   */
  activities: [
    {
      id: "speech",
      enabled: true,
      confirmed: true,
      color: "bubble",
      illustrations: ["open_book", "speech_balloon", "books", "memo"],
    },
    {
      id: "gymnastics",
      enabled: true,
      confirmed: true,
      color: "mint",
      illustrations: ["soccer_ball", "basketball", "flying_disc", "yoyo"],
    },
    {
      id: "creativity",
      enabled: false,
      confirmed: false,
      color: "sun",
      illustrations: ["artist_palette", "crayon", "pencil", "straight_ruler"],
    },
    {
      id: "music",
      enabled: false,
      confirmed: false,
      color: "lilac",
      illustrations: ["musical_notes", "party_popper", "balloon", "kite"],
    },
    {
      id: "logic",
      enabled: false,
      confirmed: false,
      color: "sky",
      illustrations: ["puzzle_piece", "abacus", "ringed_planet", "rocket"],
    },
  ] satisfies ActivityConfig[],

  /**
   * Общая ссылка на папку с документами (Google Drive).
   * Папка должна быть открыта для всех, у кого есть ссылка.
   */
  documentsUrl: "https://drive.google.com/drive/folders/1KWPNzkX0I5FDDy2oYHw8QOUuNWG-9Kgw?usp=drive_link",

  /** Фотографии для главного экрана и раздела «О нас» (путь внутри public/), пока не предоставлены. */
  photos: {
    hero: null as string | null,
    about: null as string | null,
  },

  map: {
    /** Поисковый запрос для 2GIS, пока нет точной ссылки на карточку организации. */
    searchQuery:
      "Алматинская область, посёлок Мухаметжана Туймебаева, улица Богенбай батыра, 24",
    /** Точная ссылка на карточку организации в 2GIS (когда появится). */
    twoGisUrl: null as string | null,
    /** Ссылка для встраивания карты через iframe (если сервис её предоставляет). */
    embedUrl: null as string | null,
  },

  /** Адрес для Schema.org */
  schemaAddress: {
    streetAddress: "ул. Богенбай батыра, 24",
    addressLocality: "посёлок Мухаметжана Туймебаева",
    addressRegion: "Алматинская область",
    addressCountry: "KZ",
  },
} as const;

export const enabledActivities = kindergarten.activities.filter((a) => a.enabled);

export function whatsappLink(phoneIndex: number, message: string) {
  const phone = kindergarten.phones[phoneIndex] ?? kindergarten.phones[0];
  return `https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function twoGisLink() {
  return (
    kindergarten.map.twoGisUrl ??
    `https://2gis.kz/search/${encodeURIComponent(kindergarten.map.searchQuery)}`
  );
}

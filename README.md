# Ясли-детский сад «ТірТор» — лендинг

Двуязычный (KZ / RU) статический сайт ясли-детского сада «ТірТор»
в концепции «Мир фантазий».

**Стек:** Next.js (App Router, статический экспорт), TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons.
Backend, база данных и формы не используются: запись идёт через WhatsApp.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в папку out/
npm run typecheck  # проверка TypeScript
npm run lint       # ESLint
```

Нужен Node.js 20.9 или новее.

## Где что менять

| Что | Файл |
| --- | --- |
| Телефоны, WhatsApp, Instagram, TikTok, режим работы, статистика, группы | `config/kindergarten.ts` |
| Ссылка на документы (Google Drive, Облако Mail.ru и т. п.) | `config/kindergarten.ts` → `documentsUrl` |
| Ссылка или iframe карты 2GIS | `config/kindergarten.ts` → `map.twoGisUrl`, `map.embedUrl` |
| Меню питания на неделю | `config/kindergarten.ts` → `weeklyMenu` |
| Фотографии на сайте (кроме раздела «Родителям») | `public/images/` + `config/photos.ts` |
| Фотографии в разделе «Родителям» | `public/images/` + `config/parents.ts` |
| Все тексты сайта | `locales/kz.ts` (казахский, по умолчанию), `locales/ru.ts` |

### Фотографии в разделе «Родителям»

Раздел «Родителям» показывает две фотографии в стиле Polaroid.

1. Положите файлы в `public/images/` (WebP, пропорции 4:3, ширина около 900 px).
2. Укажите путь и размеры в `config/parents.ts`.
3. Подпись и alt-текст — в `locales/kz.ts` и `locales/ru.ts` → `parents.photos.items`.

### Дополнительные занятия

В разделе «Развивающие занятия» показаны пять направлений из `config/kindergarten.ts` → `activities`.
Чтобы скрыть направление, поставьте `enabled: false`. Тексты — в `locales/`, фотографии — в `config/photos.ts`.

Для творчества, музыки и логики пока стоят стоковые фото (лицензия Unsplash, авторы указаны в `config/photos.ts`).
Чтобы поставить свои, замените файлы `public/images/activity-{creativity,music,logic}-{1,2}.webp` (900×600).

### Язык

По умолчанию сайт открывается на казахском. Выбранный язык сохраняется в `localStorage`
(ключ `tiptop-lang`). Язык браузера и геолокация не учитываются.

## Публикация

### GitHub Pages

1. Отправьте проект в репозиторий GitHub (ветка `main`).
2. В репозитории откройте **Settings → Pages** и выберите **Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` сам соберёт сайт и опубликует папку `out/`.
   Подпапка сайта (`/имя-репозитория`) определяется автоматически через `actions/configure-pages`
   и передаётся в сборку как `NEXT_PUBLIC_BASE_PATH`.

Для собственного домена добавьте файл `public/CNAME` с доменом (сейчас его нет, потому что домен ещё не выбран).

Проверить сборку с подпапкой локально:

```bash
NEXT_PUBLIC_BASE_PATH=/repo-name npm run build
```

### Vercel

Импортируйте репозиторий в Vercel. Никаких настроек не нужно: `NEXT_PUBLIC_BASE_PATH` не задавайте.

### Необязательные переменные

- `NEXT_PUBLIC_SITE_URL` — полный адрес сайта для Open Graph и Schema.org (см. `.env.example`).

## Структура

```
app/            layout (метаданные, шрифты, Schema.org), страница, стили, favicon
components/     секции сайта и общие компоненты (DecorativeShapes — векторный декор)
config/         данные детского сада и фотографии раздела «Родителям»
hooks/          активный раздел, блокировка прокрутки, свайпы
lib/            пути к файлам (basePath), форматирование, id секций
locales/        переводы KZ и RU
public/         decorations/ (иллюстрации), images/ (фотографии), icons/
```

## Иллюстрации и лицензии

- Иллюстрации в `public/decorations/` взяты из [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji)
  (лицензия MIT, © Microsoft Corporation) и переведены в WebP.
- Значки WhatsApp и TikTok — glyph из [Simple Icons](https://simpleicons.org/) (CC0).
- Кубики, звёзды, облака, волны, радуга, папки и схема карты нарисованы в коде (SVG и CSS).

Фотографии детского сада лежат в `public/images/` (WebP). Исходники — в `photos-original/`, на сайт они не попадают.
Схема в блоке карты декоративная: это не настоящая карта местности. Точное расположение
открывается кнопкой «Открыть в 2GIS».

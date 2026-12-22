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
| Фото для главного экрана и раздела «О нас» | `config/kindergarten.ts` → `photos` |
| Фотографии в разделе «Родителям» | `public/gallery/` + `config/parents.ts` |
| Все тексты сайта | `locales/kz.ts` (казахский, по умолчанию), `locales/ru.ts` |

### Фотографии в разделе «Родителям»

Раздел «Родителям» (бывшая «Галерея») показывает две фотографии в стиле Polaroid с подписями
«Первые шаги в детском саду» и «Вместе играть веселее».

1. Положите файлы в `public/gallery/` (JPG, JPEG, PNG или WebP; лучше WebP шириной до 1600 px).
2. Укажите путь в `config/parents.ts` → `parentPhotos[n].src`, например `"gallery/parents-01.webp"`.
   Фотография должна соответствовать подписи.

Пока `src: null`, вместо фото показывается иллюстрация с пометкой «Фото скоро».
Тексты раздела — в `locales/kz.ts` и `locales/ru.ts` → `parents`.

### Дополнительные занятия

Творчество, музыкальное развитие и логика уже есть в `config/kindergarten.ts` → `activities`,
но выключены (`enabled: false`). Когда детский сад подтвердит занятие, поставьте `enabled: true`:
оно появится в разделе «Развивающие занятия». Тексты для него уже есть в `locales/`.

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
public/         decorations/ (иллюстрации), gallery/, images/, icons/
```

## Иллюстрации и лицензии

- Иллюстрации в `public/decorations/` взяты из [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji)
  (лицензия MIT, © Microsoft Corporation) и переведены в WebP.
- Значки WhatsApp и TikTok — glyph из [Simple Icons](https://simpleicons.org/) (CC0).
- Кубики, звёзды, облака, волны, радуга, папки и схема карты нарисованы в коде (SVG и CSS).

Фотографий детского сада на сайте пока нет. Места под них подготовлены и подписаны.
Схема в блоке карты декоративная: это не настоящая карта местности. Точное расположение
открывается кнопкой «Открыть в 2GIS».

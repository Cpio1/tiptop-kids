import type { Metadata, Viewport } from "next";
import { Nunito, Rubik } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { kindergarten } from "@/config/kindergarten";
import { LANG_STORAGE_KEY } from "@/locales";
import "./globals.css";

/* Шрифты с поддержкой кириллицы, включая казахские буквы Ә Ғ Қ Ң Ө Ұ Ү І Һ (cyrillic-ext) */
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});
const rubik = Rubik({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "700", "800"],
  variable: "--font-rubik",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const description =
  "Ясли-детский сад «ТірТор» в посёлке Мухаметжана Туймебаева (Алматинская область): дети от 1,5 до 6 лет, 4 группы, обучение на казахском и русском языках, полноценное трёхразовое питание, логопедические занятия и гимнастика.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Ясли-детский сад «ТірТор» | Алматинская область",
  description,
  applicationName: "ТірТор",
  keywords: ["детский сад", "ясли", "балабақша", "бөбекжай", "ТірТор", "Туймебаева", "Алматинская область"],
  openGraph: {
    type: "website",
    title: "Ясли-детский сад «ТірТор» | «ТірТор» бөбекжай-балабақшасы",
    description,
    siteName: "ТірТор",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
  },
  twitter: {
    card: "summary",
    title: "Ясли-детский сад «ТірТор»",
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#FFF9EE",
};

/* Выполняется до отрисовки: включает анимации появления и применяет сохранённый язык без «мигания» */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${LANG_STORAGE_KEY}')==='ru'){d.lang='ru';d.setAttribute('data-lang','ru');d.classList.add('lang-pending');}}catch(e){}setTimeout(function(){d.classList.remove('lang-pending');if(!window.__revealReady){d.classList.remove('js');}},2500);})();`;

const k = kindergarten;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ChildCare",
  name: k.name.ru,
  alternateName: [k.name.kz, k.name.short],
  description,
  ...(siteUrl ? { url: siteUrl } : {}),
  telephone: k.phones.map((p) => p.tel),
  address: { "@type": "PostalAddress", ...k.schemaAddress },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: k.hours.schemaDays,
      opens: k.hours.open,
      closes: k.hours.close,
    },
  ],
  sameAs: [k.instagram.url, k.tiktok.url],
  availableLanguage: ["kk", "ru"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" data-lang="kz" className={`${nunito.variable} ${rubik.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

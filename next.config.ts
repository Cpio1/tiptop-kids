import type { NextConfig } from "next";

/**
 * Статический экспорт для GitHub Pages и Vercel.
 * NEXT_PUBLIC_BASE_PATH — подпапка на GitHub Pages (например, "/имя-репозитория").
 * В GitHub Actions значение подставляется автоматически (actions/configure-pages).
 * На Vercel или собственном домене переменную не задавайте.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;

import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/app/components/site-header";
import { GlobalHoverSound } from "@/app/components/global-hover-sound";
import { YandexMetrika } from "@/app/components/yandex-metrika";

const GA_MEASUREMENT_ID = "G-33J2P6HKXG";

const title = "Валера Сироткин — продуктовый дизайнер и дизайн-лидер";
const description =
  "Личный сайт Валерия Сироткина: дизайнер с опытом 15+ лет, арт-директор и дизайн-лидер. Работаю в VK над продуктами Mail.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fliqle.github.io"),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
      <YandexMetrika />
      <SiteHeader />
      <GlobalHoverSound />
      {children}
      </body>
    </html>
  );
}

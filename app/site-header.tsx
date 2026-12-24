"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ButtonS } from "@/app/components/button-s";
import { useEffect } from "react";
import { PluckedLink } from "./plucked-link";

const linkClass =
  "max-md:min-h-8 max-md:items-center no-underline";

export function SiteHeader() {
  const pathname = usePathname();
  const isEn = pathname === "/en" || pathname.startsWith("/en/");

  useEffect(() => {
    document.documentElement.lang = isEn ? "en" : "ru";
  }, [isEn]);

  const homeHref = isEn ? "/en" : "/";
  const aboutHref = isEn ? "/en/about" : "/about";
  const materialsHref = isEn ? "/en/materials" : "/materials";
  const switchHref = isEn
    ? pathname.replace(/^\/en/, "") || "/"
    : `/en${pathname === "/" ? "" : pathname}`;

  return (
    <header className="mx-auto grid max-w-[692px] grid-cols-1 items-center gap-y-2 px-6 py-4 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-4 md:gap-y-0 md:py-16">
      <Link href={homeHref} className="justify-self-start md:row-span-2">
        <Image
          src="/avatar.webp"
          alt={isEn ? "Valera Sirotkin's avatar" : "Аватар Валеры Сироткина"}
          width={80}
          height={80}
          className="size-20 rounded-full border border-gray-300 dark:border-gray-700"
        />
      </Link>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Link href={homeHref} className="text-base inline-block font-medium no-underline">
            {isEn ? "Valera Sirotkin" : "Валера Сироткин"}
          </Link>
          <ButtonS href={switchHref}>
            {isEn ? "RU" : "EN"}
          </ButtonS>
        </div>
        <p className="text-sm leading-5 text-gray-500 dark:text-gray-400 md:text-base md:leading-none">
          Design Leader · Design Engineer · Product Designer
        </p>
      </div>
      <nav
        aria-label={isEn ? "Main navigation" : "Основная навигация"}
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-gray-400 md:col-start-2 md:mt-4 md:text-base"
      >
        <PluckedLink href={aboutHref} className={linkClass}>
          {isEn ? "Work" : "Работа"}
        </PluckedLink>
        <PluckedLink href={materialsHref} className={linkClass}>
          {isEn ? "Publications" : "Публикации"}
        </PluckedLink>
        <PluckedLink
          href={isEn ? "/Sirotkin_CV_eng.pdf" : "/Sirotkin_CV.pdf"}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {isEn ? "Resume" : "Резюме"}
        </PluckedLink>
        <PluckedLink href="mailto:valera@internet.ru" className={linkClass}>
          {isEn ? "Email" : "Почта"}
        </PluckedLink>
        <PluckedLink href="https://www.linkedin.com/in/vsirotkin/" target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </PluckedLink>
      </nav>
    </header>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getPublications } from "@/app/content/publications";

const itemClass =
  "-mx-3 flex flex-col rounded-xl px-3 py-3 no-underline hover:bg-[#F5F4F4] dark:hover:bg-neutral-800";

export const metadata: Metadata = {
  title: "Публикации — Валера Сироткин",
  description: "Статьи и выступления Валеры Сироткина о продуктовом дизайне и дизайн-системах.",
};

export default function Materials() {
  const { articles, talks } = getPublications("ru");

  return (
    <main className="mx-auto mt-12 max-w-[692px] px-6 pb-12 antialiased">
      <Link
        href="/"
        className="mb-12 inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
      >
        На главную
      </Link>
      <h1 className="editorial-page-title">Публикации</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        Статьи и выступления о продуктовом дизайне, дизайн-системах и новых инструментах.
      </p>

      <section className="materials-section">
        <h3 className="editorial-section-title">Статьи</h3>
        <div>
          {articles.map((article) => (
            <a
              key={article.href}
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className={itemClass}
            >
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">{article.label}</p>
              <h3>{article.title}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {article.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="materials-section">
        <h3 className="editorial-section-title">Выступления</h3>
        <div className="space-y-2">
          {talks.map((talk) => (
            <a
              key={talk.href}
              href={talk.href}
              target="_blank"
              rel="noopener noreferrer"
              className={itemClass}
            >
              <h3>{talk.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{talk.description}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

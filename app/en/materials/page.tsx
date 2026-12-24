import type { Metadata } from "next";
import Link from "next/link";
import { getPublications } from "@/app/content/publications";

const itemClass =
  "-mx-3 flex flex-col rounded-xl px-3 py-3 no-underline hover:bg-[#F5F4F4] dark:hover:bg-neutral-800";

export const metadata: Metadata = {
  title: "Publications — Valera Sirotkin",
  description: "Articles and talks by Valera Sirotkin about product design and design systems.",
};

export default function Materials() {
  const { articles, talks } = getPublications("en");

  return (
    <main className="mx-auto mt-12 max-w-[692px] px-6 pb-12 antialiased">
      <Link
        href="/en"
        className="mb-12 inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
      >
        Home
      </Link>
      <h1 className="editorial-page-title">Publications</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        Articles and talks about product design, design systems, and emerging tools.
      </p>

      <section className="materials-section">
        <h3 className="editorial-section-title">Articles</h3>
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
        <h3 className="editorial-section-title">Talks</h3>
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

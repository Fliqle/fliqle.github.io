import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { ArticleNav } from "./article-nav";

type ProjectSection = {
  id: string;
  heading: ReactNode;
  navLabel: string;
  tag: "h2" | "h3";
  className?: string;
  body: ReactNode;
};

type ProjectCaseContent = {
  metadata: Metadata;
  header: ReactNode;
  intro?: ReactNode;
  sections: ProjectSection[];
};

export type ProjectCaseTranslations = Record<"ru" | "en", ProjectCaseContent>;

export function ProjectCase({ content }: { content: ProjectCaseContent }) {
  const { header, intro, sections } = content;

  return (
    <main className="project-page mx-auto max-w-[692px] px-6 antialiased mt-12">
      {sections.length > 0 && (
        <ArticleNav sections={sections.map(({ id, navLabel }) => ({ id, label: navLabel }))} />
      )}
      {header}

      <div className="project-copy text-gray-700 dark:text-gray-300 space-y-2 mb-48 leading-relaxed">
        {intro}
        {sections.map(({ id, tag: Heading, heading, className, body }) => (
          <Fragment key={id}>
            <Heading id={id} className={className}>{heading}</Heading>
            {body}
          </Fragment>
        ))}
      </div>
    </main>
  );
}

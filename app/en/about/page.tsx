import type { Metadata } from "next";
import { ExperienceList } from "@/app/experience-list";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work experience — Valera Sirotkin",
  description:
    "Valera Sirotkin's work experience: VK, Mail.ru Group and Tensor — design systems, product and systemic design.",
};

export default function About() {
  return (
    <main className="mx-auto max-w-[692px] px-6 antialiased mt-12">
      <Link
        href="/en"
        className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800 mb-12"
      >
        Home
      </Link>
      <h1 className="editorial-page-title mb-8">
        Work experience
      </h1>

      <ExperienceList locale="en" />
    </main>
  );
}

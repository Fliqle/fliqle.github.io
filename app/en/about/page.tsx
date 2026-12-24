import type { Metadata } from "next";
import { ExperienceList } from "@/app/components/experience-list";
import { ButtonS } from "@/app/components/button-s";

export const metadata: Metadata = {
  title: "Work experience — Valera Sirotkin",
  description:
    "Valera Sirotkin's work experience: VK, Mail.ru Group and Tensor — design systems, product and systemic design.",
};

export default function About() {
  return (
    <main className="mx-auto max-w-[692px] px-6 antialiased mt-12">
      <ButtonS href="/en" className="mb-12">
        Home
      </ButtonS>
      <h1 className="editorial-page-title mb-8">
        Work experience
      </h1>

      <ExperienceList locale="en" />
    </main>
  );
}

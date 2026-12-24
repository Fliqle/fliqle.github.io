import type { Metadata } from "next";
import { ExperienceList } from "@/app/components/experience-list";
import { ButtonS } from "@/app/components/button-s";

export const metadata: Metadata = {
  title: "Опыт работы — Валера Сироткин",
  description:
    "Опыт работы Валеры Сироткина: VK, Mail.ru Group и компания «Тензор» — дизайн-системы, продуктовый и системный дизайн.",
};

export default function About() {
  return (
    <main className="mx-auto max-w-[692px] px-6 antialiased mt-12">
      <ButtonS href="/" className="mb-12">
        На главную
      </ButtonS>
      <h1 className="editorial-page-title mb-8">
        Опыт работы
      </h1>

      <ExperienceList locale="ru" />
    </main>
  );
}

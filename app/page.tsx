import { ProjectGrid } from "./project-grid";
import Image from "next/image";

const projects = [
  {
    href: "/projects/mail",
    title: "Почта Mail",
    dates: "2019–2026",
    description: "Работал над ключевыми пользовательскими сценариями Почты и руководил командой дизайнеров",
    logo: "/projects/logos/Mail.svg",
    previews: [
      "/projects/Preview/mail-preview1.webp",
      "/projects/Preview/mail-preview2.webp",
    ],
  },
  {
    href: "/projects/paradigm",
    title: "Дизайн-система Paradigm",
    dates: "2019–2026",
    description: "От библиотеки компонентов до архитектуры токенов, процессов и команды, которая поддерживает систему.",
    logo: "/projects/logos/paradigm.svg",
    previews: [
      "/projects/Preview/paradigm-preview1.webp",
      "/projects/Preview/paradigm-preview2.webp",
    ],
  },
  {
    href: "/projects/vkui",
    title: "Дизайн-система VKUI",
    dates: "2021–2024",
    description: "Спроектировал архитектуру токенов и участвовал в объединении Paradigm и VKUI в общий системный фундамент для продуктов VK.",
    logo: "/projects/logos/vkui.svg",
    previews: [
      "/projects/Preview/vkui-preview1.webp",
      "/projects/Preview/vkui-preview2.webp",
    ],
  },
  {
    href: "/projects/vkdobro",
    title: "VK Добро",
    dates: "2022–2023",
    description: "Благотворительный проект VK. Помогал с ребрендингом проекта и переводом на общую дизайн-систему",
    logo: "/projects/logos/vkdobro.svg",
    previews: [
      "/projects/Preview/dobro-preview1.webp",
      "/projects/Preview/dobro-preview2.webp",
    ],
  },
  {
    href: "/projects/rdc",
    title: "Russian Design Cup",
    dates: "2021–2026",
    description: "Самый масштабный конкурс для дизайнеров в России",
    logo: "/projects/logos/rdc.svg",
    previews: [
      "/projects/Preview/rdc-preview1.webp",
      "/projects/Preview/rdc-preview2.webp",
    ],
  },
  {
    href: "/projects/vkeducation",
    title: "VK Education",
    dates: "2021–2026",
    description: "Лекции по основам дизайна интерфейсов и практика по Figma",
    logo: "/projects/logos/vkeducation.svg",
    previews: [
      "/projects/Preview/edu-preview1.webp",
      "/projects/Preview/edu-preview2.webp",
    ],
  },
  {
    href: "/projects/cloudizer",
    title: "Cloudizer",
    dates: "2026",
    description: "Личный проект — приложение для браузера, которое делает из Облака Mail аналог Pinterest",
    logo: "/projects/logos/cloudizer.svg",
    previews: [
      "/projects/Preview/cloudizer-preview1.webp",
      "/projects/Preview/cloudizer-preview2.webp",
    ],
  },
  {
    href: "/projects/ladoga",
    title: "Ladoga UI",
    dates: "2025",
    description: "Совместный проект с командой VKUI по созданию базовой дизайн-системы",
    logo: "/projects/logos/ladoga.svg",
    previews: [
      "/projects/Preview/ladoga-preview1.webp",
      "/projects/Preview/ladoga-preview2.webp",
    ],
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[692px] overflow-x-hidden px-6 antialiased ">
      <h1 className="sr-only">Валера Сироткин — продуктовый дизайнер и дизайн-лидер</h1>
      {/* Сейчас */}
      <section className="max-w-4xl mx-auto py-12">
        <p className="mb-2">15+ лет в дизайне. Работал с Mail и VK, развивал дизайн-системы Paradigm и VKUI, последние годы — руководил командами продуктовых дизайнеров.</p>
        <p className="mb-6">Помогаю превращать сложные продукты и процессы в понятные системы — от пользовательского сценария до дизайн-команды.</p>
        <h2 id="2019-2021" className="font-medium mb-4 mt-12">Чем я занимаюсь</h2>
        <div className="flex items-start gap-3">
          <Image src="/svg/product-design.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Product Design</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Сложные пользовательские сценарии, информационная архитектура, продуктовые эксперименты.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/design-systems.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design-systems</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Архитектура, токены, компоненты, темизация, связь Figma ↔ code.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/leadership.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design leadership</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Команды, найм, развитие дизайнеров, процессы, design quality.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/strategy.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design strategy</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Приоритеты, системные изменения, синхронизация дизайна и продукта.</p>
          </div>
        </div>

        {/* Проекты */}
        <section className="mt-16">
          <h2 className="font-medium mb-1">Проекты</h2>

          <ProjectGrid projects={projects} />
        </section>

      </section>
    </main>
  );
}

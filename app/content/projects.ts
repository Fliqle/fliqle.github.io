import type { Project } from "../components/project-grid";

type Locale = "ru" | "en";
type ProjectText = Pick<Project, "title" | "description">;
type CatalogEntry = Pick<Project, "logo" | "previews"> & {
  slug: string;
  dates: string;
} & Record<Locale, ProjectText>;

const catalog: CatalogEntry[] = [
  {
    slug: "mail",
    dates: "2019–2026",
    logo: "/projects/logos/Mail.svg",
    previews: [
      "/projects/Preview/mail-preview1.webp",
      "/projects/Preview/mail-preview2.webp",
    ],
    ru: {
      title: "Почта Mail",
      description: "Работал над ключевыми пользовательскими сценариями Почты и руководил командой дизайнеров",
    },
    en: {
      title: "Mail",
      description: "Worked on Mail's key user scenarios and led a team of designers",
    },
  },
  {
    slug: "paradigm",
    dates: "2019–2026",
    logo: "/projects/logos/paradigm.svg",
    previews: [
      "/projects/Preview/paradigm-preview1.webp",
      "/projects/Preview/paradigm-preview2.webp",
    ],
    ru: {
      title: "Дизайн-система Paradigm",
      description: "От библиотеки компонентов до архитектуры токенов, процессов и команды, которая поддерживает систему.",
    },
    en: {
      title: "Paradigm Design System",
      description: "From a component library to token architecture, processes, and the team that maintains the system.",
    },
  },
  {
    slug: "vkui",
    dates: "2021–2024",
    logo: "/projects/logos/vkui.svg",
    previews: [
      "/projects/Preview/vkui-preview1.webp",
      "/projects/Preview/vkui-preview2.webp",
    ],
    ru: {
      title: "Дизайн-система VKUI",
      description: "Спроектировал архитектуру токенов и участвовал в объединении Paradigm и VKUI в общий системный фундамент для продуктов VK.",
    },
    en: {
      title: "VKUI Design System",
      description: "Designed the token architecture and took part in merging Paradigm and VKUI into a shared systemic foundation for VK's products.",
    },
  },
  {
    slug: "vkdobro",
    dates: "2022–2023",
    logo: "/projects/logos/vkdobro.svg",
    previews: [
      "/projects/Preview/dobro-preview1.webp",
      "/projects/Preview/dobro-preview2.webp",
    ],
    ru: {
      title: "VK Добро",
      description: "Благотворительный проект VK. Помогал с ребрендингом проекта и переводом на общую дизайн-систему",
    },
    en: {
      title: "VK Dobro",
      description: "VK's charity platform. Helped with the rebrand and the migration to the shared design system.",
    },
  },
  {
    slug: "rdc",
    dates: "2021–2026",
    logo: "/projects/logos/rdc.svg",
    previews: [
      "/projects/Preview/rdc-preview1.webp",
      "/projects/Preview/rdc-preview2.webp",
    ],
    ru: {
      title: "Russian Design Cup",
      description: "Самый масштабный конкурс для дизайнеров в России",
    },
    en: {
      title: "Russian Design Cup",
      description: "The largest design competition in Russia.",
    },
  },
  {
    slug: "vkeducation",
    dates: "2021–2026",
    logo: "/projects/logos/vkeducation.svg",
    previews: [
      "/projects/Preview/edu-preview1.webp",
      "/projects/Preview/edu-preview2.webp",
    ],
    ru: {
      title: "VK Education",
      description: "Лекции по основам дизайна интерфейсов и практика по Figma",
    },
    en: {
      title: "VK Education",
      description: "Lectures on interface design fundamentals and Figma practice.",
    },
  },
  {
    slug: "cloudizer",
    dates: "2026",
    logo: "/projects/logos/cloudizer.svg",
    previews: [
      "/projects/Preview/cloudizer-preview1.webp",
      "/projects/Preview/cloudizer-preview2.webp",
    ],
    ru: {
      title: "Cloudizer",
      description: "Личный проект — приложение для браузера, которое делает из Облака Mail аналог Pinterest",
    },
    en: {
      title: "Cloudizer",
      description: "Personal project — a browser extension that turns Mail Cloud into a Pinterest-like feed.",
    },
  },
  {
    slug: "ladoga",
    dates: "2025",
    logo: "/projects/logos/ladoga.svg",
    previews: [
      "/projects/Preview/ladoga-preview1.webp",
      "/projects/Preview/ladoga-preview2.webp",
    ],
    ru: {
      title: "Ladoga UI",
      description: "Совместный проект с командой VKUI по созданию базовой дизайн-системы",
    },
    en: {
      title: "Ladoga UI",
      description: "A joint project with the VKUI team to build a foundational design system.",
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  const prefix = locale === "en" ? "/en" : "";

  return catalog.map(({ slug, logo, previews, dates, ...text }) => ({
    href: `${prefix}/projects/${slug}`,
    logo,
    previews,
    dates,
    ...text[locale],
  }));
}

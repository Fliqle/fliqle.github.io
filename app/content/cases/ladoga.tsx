import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import { ZoomableImage } from "@/app/zoomable-image";
import ladogaMain from "@/public/projects/inside/Ladoga/main.webp";
import ladogaComponents from "@/public/projects/inside/Ladoga/components.webp";
import ladogaVariables from "@/public/projects/inside/Ladoga/variables.webp";
import ladogaButton from "@/public/projects/inside/Ladoga/button.webp";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "Ladoga UI — Валера Сироткин",
      description: "Кейс: проект Ladoga UI, 2025.",
    },
    header: (
      <>
        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Ladoga UI</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2025</p>

        <ProjectBanner src={ladogaMain} alt="Ladoga UI" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            Ladoga UI — совместный проект с командой VKUI по созданию базовой дизайн-системы,
            независимой от конкретного продукта и упрощающей старт новых проектов.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          Легковесный headless-фундамент для быстрого создания собственных дизайн-систем в новых и внутренних продуктах.
        </p>
        <p className="mb-6">
          У VK уже была зрелая дизайн-система VKUI, созданная преимущественно под задачи и специфику ВКонтакте. Однако не всем некрупным продуктам и внутренним инструментам требовалась вся сложность, масштаб и визуальная привязка большой экосистемной системы.

          Мы хотели создать легковесный фундамент, который можно было бы быстро внедрить и расширить, когда проекту необходима собственная уникальная дизайн-система.
        </p>
        <p className="mb-6">
          Я присоединился к Ladoga на раннем этапе, когда у инженерной команды еще не было выделенного дизайнера. Я полностью взял на себя дизайн-составляющую проекта и вел ее параллельно со своей основной ролью.

          Я спроектировал архитектуру и принципы системы, разработал цветовую палитру и систему токенов, собрал Figma-библиотеку, создал компоненты и описал их спецификации. Параллельно три инженера из команды VKUI занимались реализацией системы в коде. Позже к проекту присоединился выделенный дизайнер.
        </p>
          <ZoomableImage
          src={ladogaComponents}
          alt="Список компонентов скриншотом с Figma"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p className="mb-6">
          Ladoga проектировалась не под конкретный интерфейс. Ей предстояло стать универсальной основой для продуктов, которых на тот момент еще не существовало.

          Это означало необходимость четко разделить функциональное поведение компонентов и их визуальный язык, избегая паттернов, привязанных к какому-то одному продукту.
        </p>
        <p className="mb-6">
          Вместо пользовательских исследований мы провели анализ существующих подходов к проектированию дизайн-систем.

          Мы изучили:

          <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-4 px-4">
          <li>Base UI — как пример headless-примитивов;</li>
          <li>shadcn/ui — как подход к компонуемым компонентам;</li>
          <li>VKUI — как пример зрелой продуктовой системы.</li>
        </ul>

          Нашей целью было понять, как легковесные и headless-системы справляются с примитивами, композицией и темизацией, а также переосмыслить компонентную архитектуру VKUI.
        </p>
        <p className="mb-6">
          Поскольку Ladoga не была привязана к единому продукту, ее цветовая система должна была быть достаточно гибкой для поддержки самых разных визуальных языков.

          Мы разработали несколько оттенков для каждого базового цвета, чтобы решение подошло большому количеству проектов, сохранив при этом фирменный синий цвет VK в качестве главного акцента для преемственности с экосистемой.
        </p>
        <ZoomableImage
          src={ladogaVariables}
          alt="Система цветов"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p>
          За три месяца мы завершили первую рабочую версию Ladoga: headless-фундамент с гибкой цветовой системой, токенами дизайна, 17 базовыми компонентами и полной документацией.

          Система была протестирована на внутренних административных интерфейсах и передана команде для дальнейшего развития.

          Инициатива была приостановлена позже, после того как тимлид разработки, драйвивший проект, покинул компанию.
        </p>
                <ZoomableImage
          src={ladogaButton}
          alt="Система цветов"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p>
          Работа над Ladoga укрепила важный для меня принцип: дизайн-система не должна решать абсолютно все задачи продукта, чтобы быть полезной.

          Сохраняя фундамент небольшим, headless и компонуемым, мы дали возможность самым разным продуктам строит свой собственный визуальный язык на единой надежной основе.
        </p>
      </>
    ),
    sections: [],
  },
  en: {
    metadata: {
      title: "Ladoga UI — Valera Sirotkin",
      description: "Case study: Ladoga UI, 2025.",
    },
    header: (
      <>
        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Ladoga UI</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2025</p>

        <ProjectBanner src={ladogaMain} alt="Ladoga UI" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            Ladoga UI is a joint project with the VKUI team to build a foundational design system
            that&apos;s independent of any single product and makes it easier to start new projects.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          A lightweight headless foundation for quickly building your own design systems for new
          and internal products.
        </p>
        <p className="mb-6">
          VK already had a mature design system, VKUI, built primarily around VKontakte&apos;s needs
          and specifics. But not every smaller product or internal tool needed the full complexity,
          scale, and visual ties of a large ecosystem-wide system.

          We wanted to build a lightweight foundation that could be quickly adopted and extended
          whenever a project needed its own unique design system.
        </p>
        <p className="mb-6">
          I joined Ladoga at an early stage, when the engineering team didn&apos;t yet have a
          dedicated designer. I took full ownership of the design side of the project, running it
          alongside my main role.

          I designed the system&apos;s architecture and principles, developed the color palette and
          token system, built the Figma library, created the components and wrote their specs. In
          parallel, three engineers from the VKUI team implemented the system in code. A dedicated
          designer joined the project later.
        </p>
        <ZoomableImage
          src={ladogaComponents}
          alt="Component list screenshot from Figma"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p className="mb-6">
          Ladoga wasn&apos;t designed for any specific interface. It was meant to become a universal
          foundation for products that didn&apos;t exist yet at the time.

          That meant clearly separating components&apos; functional behavior from their visual
          language, avoiding patterns tied to any single product.
        </p>
        <p className="mb-6">
          Instead of user research, we analyzed existing approaches to designing design systems.

          We looked at:

          <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-4 px-4">
            <li>Base UI — as an example of headless primitives;</li>
            <li>shadcn/ui — as an approach to composable components;</li>
            <li>VKUI — as an example of a mature product system.</li>
          </ul>

          Our goal was to understand how lightweight, headless systems handle primitives,
          composition, and theming, and to rethink VKUI&apos;s component architecture.
        </p>
        <p className="mb-6">
          Since Ladoga wasn&apos;t tied to a single product, its color system had to be flexible
          enough to support a wide range of visual languages.

          We developed several shades for each base color so the system could fit a wide variety of
          projects, while keeping VK&apos;s signature blue as the main accent for continuity with the
          ecosystem.
        </p>
        <ZoomableImage
          src={ladogaVariables}
          alt="Color system"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p>
          In three months we completed the first working version of Ladoga: a headless foundation
          with a flexible color system, design tokens, 17 base components, and full documentation.

          The system was tested on internal admin interfaces and handed off to the team for further
          development.

          The initiative was later put on hold after the engineering lead who had been driving the
          project left the company.
        </p>
        <ZoomableImage
          src={ladogaButton}
          alt="Color system"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
        <p>
          Working on Ladoga reinforced a principle that matters to me: a design system doesn&apos;t
          need to solve every single product problem to be useful.

          By keeping the foundation small, headless, and composable, we let very different products
          build their own visual language on one solid base.
        </p>
      </>
    ),
    sections: [],
  },
} satisfies ProjectCaseTranslations;

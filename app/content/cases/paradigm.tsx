import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import { ProjectLinks } from "@/app/project-links";
import { ZoomableImage } from "@/app/zoomable-image";
import paradigmBanner from "@/public/projects/paradigm2.webp";
import paradigm1 from "@/public/projects/inside/paradigm/paradigm1.webp";
import paradigm2 from "@/public/projects/inside/paradigm/paradigm2.webp";
import paradigm3 from "@/public/projects/inside/paradigm/paradigm3.webp";
import paradigm4 from "@/public/projects/inside/paradigm/paradigm4.webp";
import paradigm5 from "@/public/projects/inside/paradigm/paradigm5.webp";
import paradigm6 from "@/public/projects/inside/paradigm/paradigm6.webp";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "Дизайн-система Paradigm — Валера Сироткин",
      description: "Кейс: дизайн-система Paradigm, 2019–2026.",
    },
    header: (
      <>

        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Дизайн-система Paradigm</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2019–2026</p>

                    <ProjectLinks
          links={[
            { href: "https://paradigm.mail.ru/", title: "Сайт Paradigm", description: "Документация, гайдлайны и компоненты Paradigm" },
            { href: "https://www.figma.com/@paradigm", title: "Paradigm в Figma Community", description: "UI-кит с готовыми компонентами для дизайнеров" },
          ]}
        />

        <ProjectBanner src={paradigmBanner} alt="Дизайн-система Paradigm" />



        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            Единая дизайн-система для B2B и B2C продуктов Mail и VK Workspace — токены,
            платформенные библиотеки и переиспользуемые компоненты, объединяющие визуальный
            язык нескольких продуктовых направлений и сообщество из десятков дизайнеров.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          За шесть лет работы над дизайн-системой Paradigm моя роль прошла путь от ведущего дизайнера до руководителя направления. Я начинал с перевода системных библиотек в Figma и ручного проектирования базовых UI-элементов, затем создал архитектуру токенов VKUI для всей компании, сфокусировался на запуске мобильной дизайн-системы, а в последние два года постепенно перешёл к работе с командой, стратегии и автоматизации процессов.
        </p>
      </>
    ),
    sections: [
      {
        id: "2019-2021",
        tag: "h2",
        heading: "2019–2021: фундамент системы и миграция в Figma",
        navLabel: "2019–2021: фундамент системы и миграция в Figma",
        className: "font-medium mb-1 mt-10",
        body: (
          <>

          </>
        ),
      },
      {
        id: "figma-migration",
        tag: "h3",
        heading: "Миграция из Sketch в Figma",
        navLabel: "Миграция из Sketch в Figma",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Моей первой большой системной задачей стал полный перенос Paradigm из файлов Sketch в Figma. Нужно было не просто скопировать компоненты, а заново пересобрать их структуру, используя новые возможности auto-layout, состояний и вариантов. Это позволило создать единый актуальный источник правды для всех дизайнеров Почты и Облака, ускорить сборку макетов и существенно снизить разрыв между дизайном и разработкой.
            </p>

            <ZoomableImage
              src={paradigm1}
              alt="Обложка архива UI-кита дизайн-системы Paradigm"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "core-components",
        tag: "h3",
        heading: "Проектирование базовых UI-компонентов",
        navLabel: "Проектирование базовых UI-компонентов",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Параллельно я лично проектировал и собирал ключевые UI-компоненты: кнопки, поля ввода (Input), чекбоксы, свитчи, модальные окна и карточки. Для каждого элемента я прорабатывал состояния, адаптивность и писал подробную техническую документацию с правилами применения. Позже собранные мной UI-киты стали базой, а сами библиотеки VKUI и Paradigm были опубликованы в Figma Community как Open Source инструменты.
            </p>
                    <ZoomableImage
              src={paradigm3}
              alt="Палитра цветовых токенов дизайн-системы Paradigm"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />

            <ZoomableImage
              src={paradigm2}
              alt="Библиотека базовых компонентов: поля ввода, логотипы сервисов и аватары"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2021-2023",
        tag: "h2",
        heading: "2021–2023: масштабирование — токены VKUI и единая база знаний",
        navLabel: "2021–2023: масштабирование — токены VKUI и единая база знаний",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              В этот период происходил экосистемный ребрендинг. Возникла необходимость связать продукты компании единым визуальным языком и наладить синхронизацию между B2C-сервисами и платформенными решениями.
            </p>
          </>
        ),
      },
      {
        id: "vkui-tokens",
        tag: "h3",
        heading: "Реархитектура дизайн-токенов VKUI",
        navLabel: "Реархитектура дизайн-токенов VKUI",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              В 2021 году мы объединили дизайн-систему Paradigm с общекомпанейской системой VKUI, где Paradigm стала одной из двух базовых тем. Совместно с командой ВКонтакте разработал новую структуру дизайн-токенов: спроектировал логику связей, систему именования и лично написал техническую документацию. Мы создали общий репозиторий, который поддерживал светлую и тёмную темы, а также давал продуктам локальные темы, что позволило гибко кастомизировать визуальный язык приложений без масштабного переписывания кода.
            </p>


            <ZoomableImage
              src={paradigm4}
              alt="Архитектура токенов для светлой и тёмной темы"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "site-relaunch",
        tag: "h3",
        heading: "Перезапуск сайта Paradigm",
        navLabel: "Перезапуск сайта Paradigm",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Официальный сайт дизайн-системы paradigm.mail.ru со временем потерял актуальность и требовал постоянных доработок от команды разработки. Чтобы снять нагрузку с разработчиков и сделать базу знаний живой, я полностью перенёс сайт на конструктор. Я обновил структуру, наполнил сайт гайдлайнами по компонентам и пересобрал раздел брендинга. Сайт превратился в автономную единую википедию для дизайнеров, редакторов и фронтендеров.
            </p>
          </>
        ),
      },
      {
        id: "pixso-rd",
        tag: "h3",
        heading: <>Исследование и R&D: тестирование Pixso</>,
        navLabel: "Исследование и R&D: тестирование Pixso",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Когда компании потребовалось проверить альтернативы импортозамещения для Figma, я возглавил пилотный проект по исследованию графического редактора Pixso. Я собрал фокус-группу из дизайнеров разных направлений, разработал план тестирования и раздал доступы. Мы провели серию сессий и совместных созвонов с нагрузочными стресс-тестами словарных библиотек и токенов. На основе собранных данных я составил аналитический отчёт и выступал с защитой итогов на Комитете директоров. В результате команда приняла взвешенное решение остаться на Figma, избежав рисков для процессов разработки.
            </p>
          </>
        ),
      },
      {
        id: "2024-2025",
        tag: "h2",
        heading: "2024–2025: единый мобильный опыт — Paradigm Mobile",
        navLabel: "2024–2025: единый мобильный опыт — Paradigm Mobile",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              С ростом мобильной аудитории Почты и Облака возник системный разрыв между нативными приложениями: платформы развивались изолированно, накапливая визуальный и технический долг.
            </p>
          </>
        ),
      },
      {
        id: "paradigm-mobile",
        tag: "h3",
        heading: "Создание Paradigm Mobile",
        navLabel: "Создание Paradigm Mobile",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Я спроектировал с нуля единую мобильную библиотеку <strong>Paradigm Mobile</strong>, которая объединила все нативные приложения Mail. В рамках этого проекта я выстроил сквозную систему цвета и типографики, напрямую наследуемую от базовой Paradigm. Библиотека включила более 30 ключевых системных компонентов, спроектированных с учётом особенностей iOS и Android, что позволило продуктовым командам собирать мобильные экраны из готовых блоков и избавило сервисы от фрагментации UI.
            </p>

            <ZoomableImage
              src={paradigm5}
              alt="Типографическая шкала Paradigm Mobile с размерами для iOS, Android и веба"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2025-2026",
        tag: "h2",
        heading: "2025–2026: от дизайнера к руководителю направления",
        navLabel: "2025–2026: от дизайнера к руководителю направления",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Со временем масштаб системы вырос настолько, что продолжать делать всё руками и одновременно развивать процессы стало невозможно. Моя роль изменилась: я перешёл от непосредственной сборки компонентов к руководству направлением.
            </p>
          </>
        ),
      },
      {
        id: "hiring-handoff",
        tag: "h3",
        heading: "Наем сотрудника и передача опердеятельности",
        navLabel: "Наем сотрудника и передача опердеятельности",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              В 2025 году я открыл вакансию, самостоятельно провёл весь цикл найма и привёл в команду выделенного специалиста по дизайн-системам. В течение первых месяцев я провёл онбординг и постепенно передал сотруднику работу над поддержкой мастер-файлов, рутинную сборку компонентов и обработку входящих запросов. Это стало важным этапом в моём развитии как руководителя: умение отпустить операционный процесс, доверять команде и освободить ресурс под задачи стратегического уровня.
            </p>
          </>
        ),
      },
      {
        id: "strategy-ai",
        tag: "h3",
        heading: "Стратегия, процессы и внедрение AI",
        navLabel: "Стратегия, процессы и внедрение AI",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Дальше я сфокусировался на управлении и инфраструктурных инициативах:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>Design Review и качество:</strong> внедрил системный процесс ревью выпускаемого продукта и оцифровал показатели покрытия продуктов компонентами.</li>
              <li><strong>Стримы B2B и B2C:</strong> занимался стратегической синхронизацией визуального языка между потребительскими продуктами (Mail, Cloud) и B2B-направлениями (VK Tech).</li>
              <li><strong>AI Design System:</strong> инициировал стрим автоматизированного проектирования компонентов с использованием Claude Code и Figma MCP, готовя дизайн-систему к интеграции с нейросетевыми инструментами.</li>
            </ul>
          </>
        ),
      },
      {
        id: "conclusion",
        tag: "h2",
        heading: "От создания кнопок к созданию среды",
        navLabel: "От создания кнопок к созданию среды",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p>
              За шесть лет мой фокус сместился от отрисовки конкретных пикселей и сборки файлов в Figma к созданию правил, архитектуры и среды, в которой продукты могут развиваться быстрее и качественнее. Моя главная цель сегодня — не делать каждый компонент самому, а выстраивать процессы, развивать людей в команде и формулировать системные ориентиры, которые помогают делать пользовательский опыт экосистемы цельным и удобным.
            </p>
                    <ZoomableImage
              src={paradigm6}
              alt="Обзор библиотеки компонентов Paradigm Mobile"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
    ],
  },
  en: {
    metadata: {
      title: "Paradigm Design System — Valera Sirotkin",
      description: "Case study: Paradigm design system, 2019–2026.",
    },
    header: (
      <>

        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Paradigm Design System</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2019–2026</p>

        <ProjectLinks
          links={[
            { href: "https://paradigm.mail.ru/", title: "Paradigm website", description: "Documentation, guidelines, and Paradigm components" },
            { href: "https://www.figma.com/@paradigm", title: "Paradigm on Figma Community", description: "UI kit with ready-made components for designers" },
          ]}
        />

        <ProjectBanner src={paradigmBanner} alt="Paradigm Design System" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            A unified design system for Mail and VK Workspace B2B and B2C products — tokens,
            platform libraries and reusable components aligning the visual language across
            several product lines and a community of dozens of designers.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          Over six years working on the Paradigm design system, my role moved from lead designer to head of the direction. I started by migrating our system libraries to Figma and hand-crafting basic UI elements, then built the VKUI token architecture for the whole company, focused on launching the mobile design system, and over the last two years gradually shifted toward working with the team, strategy, and process automation.
        </p>
      </>
    ),
    sections: [
      {
        id: "2019-2021",
        tag: "h2",
        heading: "2019–2021: laying the foundation and migrating to Figma",
        navLabel: "2019–2021: laying the foundation and migrating to Figma",
        className: "font-medium mb-1 mt-10",
        body: (
          <>

          </>
        ),
      },
      {
        id: "figma-migration",
        tag: "h3",
        heading: "Migrating from Sketch to Figma",
        navLabel: "Migrating from Sketch to Figma",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              My first big systemic task was fully moving Paradigm out of Sketch files and into Figma. The job wasn&apos;t just to copy the components over, but to rebuild their structure from scratch using Figma&apos;s auto-layout, states, and variants. This created a single source of truth for all Mail and Cloud designers, sped up assembling mockups, and significantly narrowed the gap between design and engineering.
            </p>

            <ZoomableImage
              src={paradigm1}
              alt="Cover of the Paradigm design system's UI kit archive"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "core-components",
        tag: "h3",
        heading: "Designing the core UI components",
        navLabel: "Designing the core UI components",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              In parallel, I personally designed and built the key UI components: buttons, inputs, checkboxes, switches, modals, and cards. For each element I worked through the states, responsiveness, and wrote detailed technical documentation with usage rules. The UI kits I put together later became the foundation, and the VKUI and Paradigm libraries themselves were published on Figma Community as Open Source tools.
            </p>

            <ZoomableImage
              src={paradigm3}
              alt="Paradigm's color token palette"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />

            <ZoomableImage
              src={paradigm2}
              alt="Base component library: inputs, service logos, and avatars"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2021-2023",
        tag: "h2",
        heading: "2021–2023: scaling up — VKUI tokens and a unified knowledge base",
        navLabel: "2021–2023: scaling up — VKUI tokens and a unified knowledge base",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              This period saw a company-wide rebrand. It became necessary to tie the company&apos;s products together with a single visual language and align B2C services with platform-level solutions.
            </p>
          </>
        ),
      },
      {
        id: "vkui-tokens",
        tag: "h3",
        heading: <>Rearchitecting VKUI&apos;s design tokens</>,
        navLabel: "Rearchitecting VKUI's design tokens",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              In 2021 we merged the Paradigm design system with the company-wide VKUI system, where Paradigm became one of its two base themes. Together with the VKontakte team, I developed a new design token structure: designed the logic of how tokens relate to each other, the naming system, and personally wrote the technical documentation. We built a shared repository that supported light and dark themes and also gave products their own local themes, which made it possible to flexibly customize an app&apos;s visual language without a large-scale code rewrite.
            </p>


            <ZoomableImage
              src={paradigm4}
              alt="Token architecture for the light and dark theme"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "site-relaunch",
        tag: "h3",
        heading: "Relaunching the Paradigm website",
        navLabel: "Relaunching the Paradigm website",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              The design system&apos;s official website, paradigm.mail.ru, had grown outdated over time and needed constant work from the engineering team. To take that load off developers and make the knowledge base easier to keep alive, I moved the whole site onto a website builder. I updated its structure, filled it with component guidelines, and rebuilt the branding section. The site turned into a self-sufficient, unified wiki for designers, editors, and frontend engineers.
            </p>
          </>
        ),
      },
      {
        id: "pixso-rd",
        tag: "h3",
        heading: <>R&amp;D: evaluating Pixso</>,
        navLabel: "R&D: evaluating Pixso",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              When the company needed to check import-substitution alternatives to Figma, I led a pilot project evaluating the Pixso graphics editor. I put together a focus group of designers from different areas, drew up a testing plan, and handed out access. We ran a series of sessions and joint calls with load and stress tests of our libraries and tokens. Based on the data we gathered, I put together an analysis report and presented and defended the findings to the executive committee. As a result, the team made a considered decision to stay on Figma, avoiding risk to our design and engineering processes.
            </p>
          </>
        ),
      },
      {
        id: "2024-2025",
        tag: "h2",
        heading: "2024–2025: one mobile experience — Paradigm Mobile",
        navLabel: "2024–2025: one mobile experience — Paradigm Mobile",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              As Mail and Cloud&apos;s mobile audience grew, a systemic gap opened up between the native apps: the platforms had been evolving in isolation, building up visual and technical debt.
            </p>
          </>
        ),
      },
      {
        id: "paradigm-mobile",
        tag: "h3",
        heading: "Building Paradigm Mobile",
        navLabel: "Building Paradigm Mobile",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              I designed <strong>Paradigm Mobile</strong> from scratch — a single mobile library that brought together all of Mail&apos;s native apps. As part of this project I built an end-to-end color and typography system inherited directly from the base Paradigm system. The library grew to more than 30 core system components, designed with iOS and Android specifics in mind, which let product teams assemble mobile screens from ready-made blocks and freed the apps from UI fragmentation.
            </p>

            <ZoomableImage
              src={paradigm5}
              alt="Paradigm Mobile's type scale with iOS, Android, and web sizes"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2025-2026",
        tag: "h2",
        heading: "2025–2026: from designer to head of the direction",
        navLabel: "2025–2026: from designer to head of the direction",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Over time the system grew to a scale where it was no longer possible to keep building everything by hand while also developing the processes around it. My role changed: I moved from directly assembling components to leading the direction.
            </p>
          </>
        ),
      },
      {
        id: "hiring-handoff",
        tag: "h3",
        heading: "Hiring and handing off day-to-day work",
        navLabel: "Hiring and handing off day-to-day work",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              In 2025 I opened a new role, ran the entire hiring process myself, and brought a dedicated design systems specialist onto the team. Over the first few months I onboarded them and gradually handed off the work of maintaining the master files, the routine assembly of components, and handling incoming requests. This was an important step in my growth as a manager: learning to let go of hands-on operational work, trust the team, and free up capacity for strategic-level tasks.
            </p>
          </>
        ),
      },
      {
        id: "strategy-ai",
        tag: "h3",
        heading: "Strategy, process, and adopting AI",
        navLabel: "Strategy, process, and adopting AI",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              From there I focused on management and infrastructure-level initiatives:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>Design review and quality:</strong> introduced a systemic review process for shipped product work and quantified metrics for how well products were covered by design system components.</li>
              <li><strong>B2B and B2C streams:</strong> worked on strategically aligning the visual language between consumer products (Mail, Cloud) and B2B lines (VK Tech).</li>
              <li><strong>AI design system:</strong> kicked off a stream for automated component design using Claude Code and the Figma MCP, preparing the design system for integration with AI tools.</li>
            </ul>
          </>
        ),
      },
      {
        id: "conclusion",
        tag: "h2",
        heading: "From building buttons to building an environment",
        navLabel: "From building buttons to building an environment",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p>
              Over six years my focus shifted from drawing individual pixels and assembling files in Figma to building the rules, architecture, and environment that let products evolve faster and better. My main goal today isn&apos;t to build every component myself, but to build processes, grow the people on the team, and set the systemic direction that helps make the ecosystem&apos;s user experience cohesive and easy to use.
            </p>
            <ZoomableImage
              src={paradigm6}
              alt="Overview of the Paradigm Mobile component library"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
    ],
  },
} satisfies ProjectCaseTranslations;

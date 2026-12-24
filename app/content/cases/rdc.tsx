import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import RDCbanner from "@/public/projects/inside/rdc/eUDrPv_L4LMGvDPzFp2CTBctUZbNen1w-XeS_hvcyy7q2NN1Dydem0BlroM8hfHje01dZE1tMTp9yOk8fqJRiYkp.webp";
import rdc1 from "@/public/projects/inside/rdc/Slide 4.webp";
import rdc2 from "@/public/projects/inside/rdc/Slide 5.webp";
import rdc3 from "@/public/projects/inside/rdc/Slide 6.webp";
import { ZoomableImage } from "@/app/zoomable-image";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "Russian Design Cup — Валера Сироткин",
      description: "Кейс: Russian Design Cup, 2021–2026.",
    },
    header: (
      <>

        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Russian Design Cup</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2026</p>

        <ProjectBanner src={RDCbanner} alt="Russian Design Cup" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            Russian Design Cup — конкурс для дизайнеров, который существует уже 15 лет. Я помогаю организовывать его с 2020 года.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          За это время моя роль сильно изменилась: от PR и рассылок до полноценной организации конкурса. Последние годы вместе с Пашей Карповым мы были основными драйверами RDC внутри VK и отвечали за проведение конкурса от идеи и бюджета до жюри, платформы, коммуникаций и финала.
        </p>
                <ZoomableImage
            src={rdc1}
            alt="Слайд с презентации Russian Design Cup, на котором показан начало конкурса"
            sizes="(max-width: 692px) 100vw, 692px"
            className="rounded-xl mt-3 mb-4 w-full h-auto"
          />
      </>
    ),
    sections: [
      {
        id: "what-i-did",
        tag: "h2",
        heading: "Что я делал",
        navLabel: "Что я делал",
        className: "font-medium mb-1 mt-10",
        body: (
          <>

          </>
        ),
      },
      {
        id: "pr-communications",
        tag: "h3",
        heading: "PR и коммуникации",
        navLabel: "PR и коммуникации",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Начинал с продвижения конкурса: занимался рассылками, PR и коммуникацией с участниками. Помогал привлекать внимание к конкурсу и поддерживать интерес на протяжении всех этапов.
            </p>
          </>
        ),
      },
      {
        id: "running-competition",
        tag: "h3",
        heading: "Организация конкурса",
        navLabel: "Организация конкурса",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Вместе с Пашей отвечал за проведение конкурса целиком: планирование, координацию команд и подрядчиков, сроки, бюджет и решение организационных вопросов.
            </p>
                          <ZoomableImage
                src={rdc2}
                alt="Слайд с презентации Russian Design Cup, на котором показан начало конкурса"
                sizes="(max-width: 692px) 100vw, 692px"
                className="rounded-xl mt-3 mb-4 w-full h-auto"
              />
          </>
        ),
      },
      {
        id: "budget",
        tag: "h3",
        heading: "Бюджет",
        navLabel: "Бюджет",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Помогал собирать общий бюджет конкурса и объединять в нём бюджеты разных направлений.
            </p>
          </>
        ),
      },
      {
        id: "landing",
        tag: "h3",
        heading: "Лендинг",
        navLabel: "Лендинг",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Организовал переезд основного лендинга на конструктор сайтов. Это позволило отказаться от постоянного привлечения разработчиков: теперь большинство изменений я мог делать самостоятельно, что заметно ускорило выпуск обновлений.
            </p>
                          <ZoomableImage
                src={rdc3}
                alt="Слайд с презентации Russian Design Cup, на котором показан начало конкурса"
                sizes="(max-width: 692px) 100vw, 692px"
                className="rounded-xl mt-3 mb-4 w-full h-auto"
              />
          </>
        ),
      },
      {
        id: "jury",
        tag: "h3",
        heading: "Жюри",
        navLabel: "Жюри",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Организовывал работу жюри, договаривался с экспертами об участии в конкурсе и финале, координировал оценку работ. Сам также участвовал в оценивании.
            </p>
          </>
        ),
      },
      {
        id: "platforms",
        tag: "h3",
        heading: "Платформы",
        navLabel: "Платформы",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Вёл переговоры с платформами, на которых проходил конкурс. За время моей работы RDC проводился на Студии от ПРОСТОРа - мини-приложении ВКонтакте, а с 2026 года — на Dprofile.
            </p>
          </>
        ),
      },
      {
        id: "final-broadcasts",
        tag: "h3",
        heading: "Финал и трансляции",
        navLabel: "Финал и трансляции",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Участвовал в подготовке и проведении онлайн-трансляций, был ведущим финала со стороны организаторов. Помогал организовывать офлайн-финал и координировать финалистов.
            </p>
          </>
        ),
      },
      {
        id: "content-promotion",
        tag: "h3",
        heading: "Контент и продвижение",
        navLabel: "Контент и продвижение",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Создавал креативы, писал тексты и готовил материалы для продвижения конкурса. В зависимости от задачи совмещал роли организатора, дизайнера, копирайтера, разработчика и ведущего.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    metadata: {
      title: "Russian Design Cup — Valera Sirotkin",
      description: "Case study: Russian Design Cup, 2021–2026.",
    },
    header: (
      <>

        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Russian Design Cup</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2026</p>

        <ProjectBanner src={RDCbanner} alt="Russian Design Cup" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            Russian Design Cup is a design competition that has been running for 15 years.
            I&apos;ve been helping organize it since 2020.
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          Over the years my role changed a lot: from PR and email campaigns to running the competition end to end. In recent years, together with Pasha Karpov, we were the main drivers of RDC inside VK, responsible for everything from the concept and budget to the jury, platform, communications, and the final.
        </p>
                <ZoomableImage
            src={rdc1}
            alt="Slide from the Russian Design Cup presentation showing the start of the competition"
            sizes="(max-width: 692px) 100vw, 692px"
            className="rounded-xl mt-3 mb-4 w-full h-auto"
          />
      </>
    ),
    sections: [
      {
        id: "what-i-did",
        tag: "h2",
        heading: "What I did",
        navLabel: "What I did",
        className: "font-medium mb-1 mt-10",
        body: (
          <>

          </>
        ),
      },
      {
        id: "pr-communications",
        tag: "h3",
        heading: "PR and communications",
        navLabel: "PR and communications",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              I started on the promotional side: handling email campaigns, PR, and communication with participants. I helped draw attention to the competition and keep people engaged through every stage.
            </p>
          </>
        ),
      },
      {
        id: "running-competition",
        tag: "h3",
        heading: "Running the competition",
        navLabel: "Running the competition",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Together with Pasha, I was responsible for running the entire competition: planning, coordinating teams and contractors, timelines, budget, and general organizational issues.
            </p>
                          <ZoomableImage
                src={rdc2}
                alt="Slide from the Russian Design Cup presentation showing the start of the competition"
                sizes="(max-width: 692px) 100vw, 692px"
                className="rounded-xl mt-3 mb-4 w-full h-auto"
              />
          </>
        ),
      },
      {
        id: "budget",
        tag: "h3",
        heading: "Budget",
        navLabel: "Budget",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Helped put together the competition&apos;s overall budget, bringing together budgets from different areas.
            </p>
          </>
        ),
      },
      {
        id: "landing",
        tag: "h3",
        heading: "Landing page",
        navLabel: "Landing page",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Organized the move of the main landing page to a website builder. This removed the need to constantly involve developers: I could make most changes myself, which noticeably sped up releasing updates.
            </p>
                          <ZoomableImage
                src={rdc3}
                alt="Slide from the Russian Design Cup presentation showing the start of the competition"
                sizes="(max-width: 692px) 100vw, 692px"
                className="rounded-xl mt-3 mb-4 w-full h-auto"
              />
          </>
        ),
      },
      {
        id: "jury",
        tag: "h3",
        heading: "Jury",
        navLabel: "Jury",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Organized the jury&apos;s work, arranged for experts to take part in the competition and the final, and coordinated the judging of entries. I also took part in judging myself.
            </p>
          </>
        ),
      },
      {
        id: "platforms",
        tag: "h3",
        heading: "Platforms",
        navLabel: "Platforms",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Negotiated with the platforms hosting the competition. During my time on the project, RDC has run on Studio by PROSTOR — a VKontakte mini app — and, since 2026, on Dprofile.
            </p>
          </>
        ),
      },
      {
        id: "final-broadcasts",
        tag: "h3",
        heading: "Final and broadcasts",
        navLabel: "Final and broadcasts",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Took part in preparing and running the online broadcasts and hosted the final on behalf of the organizers. Helped organize the offline final and coordinate the finalists.
            </p>
          </>
        ),
      },
      {
        id: "content-promotion",
        tag: "h3",
        heading: "Content and promotion",
        navLabel: "Content and promotion",
        className: "font-medium mb-1 mt-6",
        body: (
          <>
            <p className="mb-6">
              Created creatives, wrote copy, and prepared materials to promote the competition. Depending on the task, I combined the roles of organizer, designer, copywriter, developer, and host.
            </p>
          </>
        ),
      },
    ],
  },
} satisfies ProjectCaseTranslations;

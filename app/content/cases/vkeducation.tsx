import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import { ZoomableImage } from "@/app/zoomable-image";
import vkEducationBanner from "@/public/projects/inside/Education/DN-109.webp";
import vkEducationFigma from "@/public/projects/inside/Education/figma-education.webp";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "VK Education — Валера Сироткин",
      description: "Кейс: проект VK Education, 2021–2026.",
    },
    header: (
      <>

        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">VK Education</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2026</p>

        <ProjectBanner src={vkEducationBanner} alt="VK Education" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            5 лет преподаю дизайн студентам Технопарка — от основ визуального мышления до самостоятельной работы в Figma
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          Уже пять лет я читаю лекции и провожу практические семинары по дизайну для студентов Технопарка — образовательной программы для студентов МГТУ им. Н. Э. Баумана.
        </p>
        <p className="mb-6">
          За это время через мои занятия прошло около 400 студентов. Я помогаю разработчикам разобраться в основах дизайна, освоить Figma и научиться самостоятельно собирать интерфейсы — не просто повторяя готовые макеты, а понимая, из каких элементов и решений они состоят.
        </p>
      </>
    ),
    sections: [
      {
        id: "task",
        tag: "h2",
        heading: "Задача",
        navLabel: "Задача",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Студенты приходят в Технопарк прежде всего как разработчики. В течение семестра они работают над большими проектами, которые в конце защищают.
            </p>
            <p className="mb-6">
              При этом современному разработчику важно не только уметь реализовывать готовый интерфейс, но и понимать, почему он устроен именно так: как работает визуальная иерархия, из чего складывается интерфейс, как связаны между собой элементы и как сохранить целостность продукта при его масштабировании.
            </p>
            <p className="mb-6">
              Моя задача — дать студентам базовое понимание дизайна и практический инструмент, с которым они смогут самостоятельно работать над интерфейсами своих проектов.
            </p>
          </>
        ),
      },
      {
        id: "approach",
        tag: "h2",
        heading: "Подход",
        navLabel: "Подход",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Обучение состоит из лекции об основах дизайна и двух практических семинаров в Figma.
            </p>
            <p className="mb-6">
              Вместо изучения инструмента ради самого инструмента мы собираем интерфейс постепенно: от простых примитивов к компонентам, а затем из компонентов — отдельные страницы. Такой подход помогает студентам увидеть дизайн как систему, а не просто набор визуальных решений.
            </p>
            <ZoomableImage
              src={vkEducationFigma}
              alt="Список компонентов скриншотом с Figma"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
            <p className="mb-6">
              Полученные навыки они применяют в своих семестровых проектах. Изначально я проводил занятия для групп фронтенд-разработки, а с прошлого года также обучаю студентов мобильной разработки.
            </p>
            <p className="mb-6">
              За пять лет занятия прошли около 400 студентов, и я получаю стабильно положительную обратную связь. Многие выпускники Технопарка впоследствии приходят работать в нашу компанию — поэтому для меня это не только образовательный проект, но и возможность познакомиться с будущими коллегами ещё на этапе их обучения.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    metadata: {
      title: "VK Education — Valera Sirotkin",
      description: "Case study: VK Education, 2021–2026.",
    },
    header: (
      <>

        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">VK Education</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2026</p>

        <ProjectBanner src={vkEducationBanner} alt="VK Education" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            5 years teaching design to Tekhnopark students — from the basics of visual thinking to working independently in Figma
          </p>
        </div>
      </>
    ),
    intro: (
      <>
        <p className="mb-6">
          For five years now I&apos;ve been giving lectures and running hands-on design workshops for students of Tekhnopark — an educational program for students of Bauman Moscow State Technical University.
        </p>
        <p className="mb-6">
          Over that time, around 400 students have gone through my classes. I help developers understand the basics of design, learn Figma, and build interfaces on their own — not just copying ready-made mockups, but understanding the elements and decisions behind them.
        </p>
      </>
    ),
    sections: [
      {
        id: "task",
        tag: "h2",
        heading: "The task",
        navLabel: "The task",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Students come to Tekhnopark primarily as developers. Over the course of a semester they work on large projects, which they defend at the end.
            </p>
            <p className="mb-6">
              At the same time, it&apos;s important for a modern developer not only to be able to implement a ready-made interface, but also to understand why it&apos;s built the way it is: how visual hierarchy works, what an interface is made of, how its elements relate to one another, and how to keep a product consistent as it scales.
            </p>
            <p className="mb-6">
              My goal is to give students a basic understanding of design and a practical tool they can use to work on the interfaces of their own projects.
            </p>
          </>
        ),
      },
      {
        id: "approach",
        tag: "h2",
        heading: "Approach",
        navLabel: "Approach",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              The course consists of a lecture on design fundamentals and two hands-on Figma workshops.
            </p>
            <p className="mb-6">
              Instead of learning the tool for its own sake, we build an interface step by step: from simple primitives to components, and then from components to full pages. This approach helps students see design as a system rather than just a set of visual choices.
            </p>
            <ZoomableImage
              src={vkEducationFigma}
              alt="Screenshot of a component list from Figma"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
            <p className="mb-6">
              They apply these skills in their semester projects. I originally taught frontend development groups, and since last year I&apos;ve also been teaching mobile development students.
            </p>
            <p className="mb-6">
              Over five years, around 400 students have taken the course, and the feedback has been consistently positive. Many Tekhnopark graduates go on to join our company — so for me this isn&apos;t just an educational project, but also a chance to meet future colleagues while they&apos;re still studying.
            </p>
          </>
        ),
      },
    ],
  },
} satisfies ProjectCaseTranslations;

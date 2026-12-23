import type { Metadata } from "next";
import Link from "next/link";
import { ProjectBanner } from "../../project-banner";
import { ZoomableImage } from "../../zoomable-image";
import ladogaMain from "../../../public/projects/inside/Ladoga/main.webp";
import ladogaComponents from "../../../public/projects/inside/Ladoga/components.webp";
import ladogaVariables from "../../../public/projects/inside/Ladoga/variables.webp";
import ladogaButton from "../../../public/projects/inside/Ladoga/button.webp";

export const metadata: Metadata = {
  title: "Ladoga UI — Валера Сироткин",
  description: "Кейс: проект Ladoga UI, 2025.",
};

export default function LadogaProject() {
  return (
    <main className="project-page mx-auto max-w-[692px] px-6 antialiased mt-12">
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

      <div className="project-copy text-gray-700 dark:text-gray-300 space-y-2 mb-48 leading-relaxed">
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
      </div>
    </main>
  );
}

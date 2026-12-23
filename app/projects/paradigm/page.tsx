import type { Metadata } from "next";
import Link from "next/link";
import { ProjectBanner } from "../../project-banner";
import { ProjectLinks } from "../../project-links";
import { ArticleNav } from "../../article-nav";
import { ZoomableImage } from "../../zoomable-image";
import paradigmBanner from "../../../public/projects/paradigm2.webp";
import paradigm1 from "../../../public/projects/inside/paradigm/paradigm1.webp";
import paradigm2 from "../../../public/projects/inside/paradigm/paradigm2.webp";
import paradigm3 from "../../../public/projects/inside/paradigm/paradigm3.webp";
import paradigm4 from "../../../public/projects/inside/paradigm/paradigm4.webp";
import paradigm5 from "../../../public/projects/inside/paradigm/paradigm5.webp";
import paradigm6 from "../../../public/projects/inside/paradigm/paradigm6.webp";

export const metadata: Metadata = {
  title: "Дизайн-система Paradigm — Валера Сироткин",
  description: "Кейс: дизайн-система Paradigm, 2019–2026.",
};

export default function ParadigmProject() {
  return (
    <main className="project-page mx-auto max-w-[692px] px-6 antialiased mt-12">
      <ArticleNav
        sections={[
          { id: "2019-2021", label: "2019–2021: фундамент системы и миграция в Figma" },
          { id: "figma-migration", label: "Миграция из Sketch в Figma" },
          { id: "core-components", label: "Проектирование базовых UI-компонентов" },
          { id: "2021-2023", label: "2021–2023: масштабирование — токены VKUI и единая база знаний" },
          { id: "vkui-tokens", label: "Реархитектура дизайн-токенов VKUI" },
          { id: "site-relaunch", label: "Перезапуск сайта Paradigm" },
          { id: "pixso-rd", label: "Исследование и R&D: тестирование Pixso" },
          { id: "2024-2025", label: "2024–2025: единый мобильный опыт — Paradigm Mobile" },
          { id: "paradigm-mobile", label: "Создание Paradigm Mobile" },
          { id: "2025-2026", label: "2025–2026: от дизайнера к руководителю направления" },
          { id: "hiring-handoff", label: "Наем сотрудника и передача опердеятельности" },
          { id: "strategy-ai", label: "Стратегия, процессы и внедрение AI" },
          { id: "conclusion", label: "От создания кнопок к созданию среды" },
        ]}
      />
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

      <div className="project-copy text-gray-700 dark:text-gray-300 space-y-2 mb-48 leading-relaxed">
        <p className="mb-6">
          За шесть лет работы над дизайн-системой Paradigm моя роль прошла путь от ведущего дизайнера до руководителя направления. Я начинал с перевода системных библиотек в Figma и ручного проектирования базовых UI-элементов, затем создал архитектуру токенов VKUI для всей компании, сфокусировался на запуске мобильной дизайн-системы, а в последние два года постепенно перешёл к работе с командой, стратегии и автоматизации процессов.
        </p>

        <h2 id="2019-2021" className="font-medium mb-1 mt-10">2019–2021: фундамент системы и миграция в Figma</h2>

        <h3 id="figma-migration" className="font-medium mb-1 mt-6">Миграция из Sketch в Figma</h3>
        <p className="mb-6">
          Моей первой большой системной задачей стал полный перенос Paradigm из файлов Sketch в Figma. Нужно было не просто скопировать компоненты, а заново пересобрать их структуру, используя новые возможности auto-layout, состояний и вариантов. Это позволило создать единый актуальный источник правды для всех дизайнеров Почты и Облака, ускорить сборку макетов и существенно снизить разрыв между дизайном и разработкой.
        </p>

        <ZoomableImage
          src={paradigm1}
          alt="Обложка архива UI-кита дизайн-системы Paradigm"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <h3 id="core-components" className="font-medium mb-1 mt-6">Проектирование базовых UI-компонентов</h3>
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


        <h2 id="2021-2023" className="font-medium mb-1 mt-10">2021–2023: масштабирование — токены VKUI и единая база знаний</h2>
        <p className="mb-6">
          В этот период происходил экосистемный ребрендинг. Возникла необходимость связать продукты компании единым визуальным языком и наладить синхронизацию между B2C-сервисами и платформенными решениями.
        </p>

        <h3 id="vkui-tokens" className="font-medium mb-1 mt-6">Реархитектура дизайн-токенов VKUI</h3>
        <p className="mb-6">
          В 2021 году мы объединили дизайн-систему Paradigm с общекомпанейской системой VKUI, где Paradigm стала одной из двух базовых тем. Совместно с командой ВКонтакте разработал новую структуру дизайн-токенов: спроектировал логику связей, систему именования и лично написал техническую документацию. Мы создали общий репозиторий, который поддерживал светлую и тёмную темы, а также давал продуктам локальные темы, что позволило гибко кастомизировать визуальный язык приложений без масштабного переписывания кода.
        </p>


        <ZoomableImage
          src={paradigm4}
          alt="Архитектура токенов для светлой и тёмной темы"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <h3 id="site-relaunch" className="font-medium mb-1 mt-6">Перезапуск сайта Paradigm</h3>
        <p className="mb-6">
          Официальный сайт дизайн-системы paradigm.mail.ru со временем потерял актуальность и требовал постоянных доработок от команды разработки. Чтобы снять нагрузку с разработчиков и сделать базу знаний живой, я полностью перенёс сайт на конструктор. Я обновил структуру, наполнил сайт гайдлайнами по компонентам и пересобрал раздел брендинга. Сайт превратился в автономную единую википедию для дизайнеров, редакторов и фронтендеров.
        </p>

        <h3 id="pixso-rd" className="font-medium mb-1 mt-6">Исследование и R&D: тестирование Pixso</h3>
        <p className="mb-6">
          Когда компании потребовалось проверить альтернативы импортозамещения для Figma, я возглавил пилотный проект по исследованию графического редактора Pixso. Я собрал фокус-группу из дизайнеров разных направлений, разработал план тестирования и раздал доступы. Мы провели серию сессий и совместных созвонов с нагрузочными стресс-тестами словарных библиотек и токенов. На основе собранных данных я составил аналитический отчёт и выступал с защитой итогов на Комитете директоров. В результате команда приняла взвешенное решение остаться на Figma, избежав рисков для процессов разработки.
        </p>

        <h2 id="2024-2025" className="font-medium mb-1 mt-10">2024–2025: единый мобильный опыт — Paradigm Mobile</h2>
        <p className="mb-6">
          С ростом мобильной аудитории Почты и Облака возник системный разрыв между нативными приложениями: платформы развивались изолированно, накапливая визуальный и технический долг.
        </p>

        <h3 id="paradigm-mobile" className="font-medium mb-1 mt-6">Создание Paradigm Mobile</h3>
        <p className="mb-6">
          Я спроектировал с нуля единую мобильную библиотеку <strong>Paradigm Mobile</strong>, которая объединила все нативные приложения Mail. В рамках этого проекта я выстроил сквозную систему цвета и типографики, напрямую наследуемую от базовой Paradigm. Библиотека включила более 30 ключевых системных компонентов, спроектированных с учётом особенностей iOS и Android, что позволило продуктовым командам собирать мобильные экраны из готовых блоков и избавило сервисы от фрагментации UI.
        </p>

        <ZoomableImage
          src={paradigm5}
          alt="Типографическая шкала Paradigm Mobile с размерами для iOS, Android и веба"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-4 w-full h-auto"
        />


        <h2 id="2025-2026" className="font-medium mb-1 mt-10">2025–2026: от дизайнера к руководителю направления</h2>
        <p className="mb-6">
          Со временем масштаб системы вырос настолько, что продолжать делать всё руками и одновременно развивать процессы стало невозможно. Моя роль изменилась: я перешёл от непосредственной сборки компонентов к руководству направлением.
        </p>

        <h3 id="hiring-handoff" className="font-medium mb-1 mt-6">Наем сотрудника и передача опердеятельности</h3>
        <p className="mb-6">
          В 2025 году я открыл вакансию, самостоятельно провёл весь цикл найма и привёл в команду выделенного специалиста по дизайн-системам. В течение первых месяцев я провёл онбординг и постепенно передал сотруднику работу над поддержкой мастер-файлов, рутинную сборку компонентов и обработку входящих запросов. Это стало важным этапом в моём развитии как руководителя: умение отпустить операционный процесс, доверять команде и освободить ресурс под задачи стратегического уровня.
        </p>

        <h3 id="strategy-ai" className="font-medium mb-1 mt-6">Стратегия, процессы и внедрение AI</h3>
        <p className="mb-6">
          Дальше я сфокусировался на управлении и инфраструктурных инициативах:
        </p>
        <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
          <li><strong>Design Review и качество:</strong> внедрил системный процесс ревью выпускаемого продукта и оцифровал показатели покрытия продуктов компонентами.</li>
          <li><strong>Стримы B2B и B2C:</strong> занимался стратегической синхронизацией визуального языка между потребительскими продуктами (Mail, Cloud) и B2B-направлениями (VK Tech).</li>
          <li><strong>AI Design System:</strong> инициировал стрим автоматизированного проектирования компонентов с использованием Claude Code и Figma MCP, готовя дизайн-систему к интеграции с нейросетевыми инструментами.</li>
        </ul>

        <h2 id="conclusion" className="font-medium mb-1 mt-10">От создания кнопок к созданию среды</h2>
        <p>
          За шесть лет мой фокус сместился от отрисовки конкретных пикселей и сборки файлов в Figma к созданию правил, архитектуры и среды, в которой продукты могут развиваться быстрее и качественнее. Моя главная цель сегодня — не делать каждый компонент самому, а выстраивать процессы, развивать людей в команде и формулировать системные ориентиры, которые помогают делать пользовательский опыт экосистемы цельным и удобным.
        </p>
                <ZoomableImage
          src={paradigm6}
          alt="Обзор библиотеки компонентов Paradigm Mobile"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />
      </div>
    </main>
  );
}

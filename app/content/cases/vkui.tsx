import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import { ProjectLinks } from "@/app/project-links";
import { ZoomableImage } from "@/app/zoomable-image";
import vkuiBanner from "@/public/projects/vkui2.webp";
import vkui1 from "@/public/projects/inside/vkui/vkui1.webp";
import vkui2 from "@/public/projects/inside/vkui/vkui2.webp";
import vkui3 from "@/public/projects/inside/vkui/vkui3.webp";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "Дизайн-система VKUI — Валера Сироткин",
      description: "Кейс: дизайн-система VKUI, 2021–2024.",
    },
    header: (
      <>

        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Дизайн-система VKUI</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2024</p>

        <ProjectLinks
          links={[
            { href: "https://vkcom.github.io/VKUI/", title: "Сайт дизайн-системы", description: "Документация и гайдлайны VKUI" },
            { href: "https://www.figma.com/@vk", title: "VKUI в Figma Community", description: "UI-кит с готовыми компонентами для дизайнеров" },
          ]}
        />

        <ProjectBanner src={vkuiBanner} alt="Дизайн-система VKUI" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            VKUI — основная дизайн-система VK для веб- и мобильных интерфейсов. Участвовал в
            разработке и развитии библиотеки компонентов и токенов, которыми пользуются десятки
            продуктовых команд.
          </p>
        </div>
      </>
    ),
    sections: [
      {
        id: "context-merge",
        tag: "h2",
        heading: "Контекст и импульс к объединению",
        navLabel: "Контекст и импульс к объединению",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Всё началось в момент, когда компания входила в фазу масштабного экосистемного ребрендинга. На тот момент у нас существовало две фундаментальные дизайн-системы:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>VKUI</strong> — React-библиотека компонентов, которую развивала отдельная выделенная команда специально под нужды мобильного приложения и веб-версии ВКонтакте.</li>
              <li><strong>Paradigm</strong> — система, которая развивалась исторически с 2012 года и служила визуальным ядром для продуктов Mail (Почта, Облако, Главная страница).</li>
            </ul>
            <p className="mb-6">
              Содержать и параллельно разрабатывать две самостоятельные дизайн-системы требовало колоссальных ресурсов фронтенда и создавало визуальный разрыв при переходе пользователей между сервисами. Чтобы решить обе проблемы, было принято решение объединить системы в одну — сделать <strong>VKUI</strong> основным техническим и компонентным стандартом компании, а <strong>Paradigm</strong> интегрировать как одну из базовых тем.
            </p>
          </>
        ),
      },
      {
        id: "workshop",
        tag: "h2",
        heading: "Объединение токенов",
        navLabel: "Объединение токенов",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Объединить две зрелые системы невозможно просто волевым решением в Jira. Чтобы прийти к единому знаменателю, мы собрались вместе с командой разработки и дизайна ВКонтакте в их офисе и начали сложный процесс совместной синхронизации.
            </p>
            <p className="mb-6">
              Основная задача состояла в том, чтобы спуститься на самый нижний уровень — к токенам цвета и типографики. Мы буквально вручную разбирали каждый оттенок, сравнивали наименования, искали пересечения и убирали дубли.
            </p>
                    <ZoomableImage
              src={vkui1}
              alt="Таблица сравнения токенов VKUI и Paradigm при синхронизации"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
            <blockquote className="border-l-2 border-gray-300 dark:border-gray-700 pl-4 italic text-gray-600 dark:text-gray-400 mb-6">
              За 4 дня непрерывных дискуссий и разборов нам удалось договориться об MVP-наборе токенов. Он включал в себя порядка 160 токенов в тёмной и светлой темах, которые полностью покрывали визуальные потребности продуктов Mail и ВКонтакте.
            </blockquote>
            <p className="mb-6">
              Мне доверили собрать <strong>самую первую версию библиотеки</strong> и наполнить её цветами. Мы вместе с Ваней Барышевым и Лешей Зайцевым из ВКонтакте спроектировали логику связей токенов, заложили правила именования (naming convention), затем я написал документацию. Так появился фундамент для общего репозитория токенов, поддерживающего как глобальные темы (Light / Dark), так и кастомные темы для отдельных продуктов.
            </p>
            <ZoomableImage
              src={vkui2}
              alt="Синхронизация состояний и вариаций кнопки между 2kit и VKUI"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "components",
        tag: "h2",
        heading: "Сборка компонентов и единый язык (Design × Dev)",
        navLabel: "Сборка компонентов и единый язык (Design × Dev)",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Когда уровень токенов был зафиксирован, мы перешли к компонентной базе. В качестве пилота мы взяли <strong>Кнопку (Button)</strong> и пошагово собрали все возможные её состояния, размеры, вариации иконок и эффекты. На её примере мы отточили подход к неймингу параметров. Для нас было критически важно сформировать <strong>Single Source of Truth</strong> — единый понятийный аппарат, чтобы дизайнер в Figma и разработчик в React-коде оперировали абсолютно идентичными пропсами и терминами.
            </p>
            <p className="mb-6">
              Далее библиотека начала стремительно наполняться:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li>Базовые UI-примитивы: Input, Checkbox, Switch, Radio, Avatar, Badge.</li>
              <li>Сложные элементы: Modal Card, Action Sheet, Segmented Control, Tabs.</li>
            </ul>
            <p className="mb-6">
              На протяжении всей сборки мы работали в теснейшей связке с платформенной командой VKUI. Мы строго контролировали, насколько каждый новый компонент соответствует созданной системе токенов, и проверяли отступы.
            </p>
          </>
        ),
      },
      {
        id: "scaling",
        tag: "h2",
        heading: "Масштабирование и внедрение в продукты Mail",
        navLabel: "Масштабирование и внедрение в продукты Mail",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Моей ключевой практической задачей на этапе внедрения было масштабировать обновлённый VKUI на продукты Mail (Почта, Облако). Процесс миграции мы выстроили поэтапно, чтобы не останавливать продуктовые фичи:
            </p>
            <ol className="list-decimal list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>Перевод макетов на токены:</strong> сначала мы перевели существующие файлы и экраны в Figma на новую систему токенов.</li>
              <li><strong>Внедрение продуктовых тем:</strong> бывали кейсы, когда стандартной палитры не хватало под специфические сценарии. В таких случаях я самостоятельно добавлял и прописывал продуктовые темы напрямую в <Link href="https://github.com/VKCOM/vkui-tokens" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-500 decoration-1 underline-offset-[2.5px] hover:decoration-neutral-400 dark:hover:decoration-neutral-600">общий репозиторий токенов</Link>.</li>
              <li><strong>Замена компонентов в коде:</strong> на этапе разработки инженеры постепенно заменяли устаревшие элементы интерфейса на базовые компоненты из библиотеки VKUI (Button, Input, Checkbox и др.).</li>
            </ol>
            <p className="mb-6">
              Главным плюсом нового фундамента стало то, что продукты Mail сразу «из коробки» получили <strong>встроенную адаптивность</strong> и <strong>автоматическое переключение тёмной и светлой тем</strong> без необходимости писать кастомный код для каждого экрана. В ходе всего процесса я выступал связующим звеном — поддерживал постоянную коммуникацию между разработчиками VKUI и продуктовыми командами Mail.
            </p>
            <ZoomableImage
              src={vkui3}
              alt="Документация по синхронизации системы цветов и типографики"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "results",
        tag: "h2",
        heading: "Результаты",
        navLabel: "Результаты",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-4 px-4">
              <li><strong>Объединение экосистемы:</strong> две изолированные дизайн-системы превратились в единый платформенный стандарт, доступный в Open Source и Figma Community.</li>
              <li><strong>Единая архитектура токенов:</strong> создана структура из 160+ токенов, поддерживающая тёмную, светлую и продуктовые темы компании.</li>
              <li><strong>Ускорение разработки:</strong> продукты Mail получили гибкую темизацию и готовую компонентную базу, существенно сократившую time-to-market новых фич.</li>
              <li><strong>Единый словарь:</strong> команды дизайна и разработки Mail и VK синхронизировали терминологию и процессы сборки интерфейсов.</li>
            </ul>
          </>
        ),
      },
    ],
  },
  en: {
    metadata: {
      title: "VKUI Design System — Valera Sirotkin",
      description: "Case study: VKUI design system, 2021–2024.",
    },
    header: (
      <>

        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">VKUI Design System</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2021–2024</p>

        <ProjectLinks
          links={[
            { href: "https://vkcom.github.io/VKUI/", title: "Design system website", description: "VKUI documentation and guidelines" },
            { href: "https://www.figma.com/@vk", title: "VKUI on Figma Community", description: "UI kit with ready-made components for designers" },
          ]}
        />

        <ProjectBanner src={vkuiBanner} alt="VKUI Design System" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            VKUI is VK&apos;s core design system for web and mobile interfaces. Contributed to
            developing and evolving the component library and tokens used by dozens of product teams.
          </p>
        </div>
      </>
    ),
    sections: [
      {
        id: "context-merge",
        tag: "h2",
        heading: "Context and the push to merge",
        navLabel: "Context and the push to merge",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              It all started as the company was entering a phase of large-scale ecosystem rebranding. At the time, we had two fundamental design systems:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>VKUI</strong> — a React component library maintained by a dedicated team specifically for VKontakte&apos;s mobile app and web version.</li>
              <li><strong>Paradigm</strong> — a system that had been evolving since 2012 and served as the visual core for Mail products (Mail, Cloud, the homepage).</li>
            </ul>
            <p className="mb-6">
              Maintaining and developing two independent design systems in parallel demanded enormous frontend resources and created a visual gap whenever users moved between services. To fix both problems, we decided to merge the systems into one — making <strong>VKUI</strong> the company&apos;s core technical and component standard, and integrating <strong>Paradigm</strong> as one of its base themes.
            </p>
          </>
        ),
      },
      {
        id: "workshop",
        tag: "h2",
        heading: "Unifying the tokens",
        navLabel: "Unifying the tokens",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              You can&apos;t merge two mature systems by decree in Jira. To reach common ground, we got together with VKontakte&apos;s development and design team at their office and started a complex process of joint alignment.
            </p>
            <p className="mb-6">
              The core task was to drop down to the lowest level — color and typography tokens. We literally went through every shade by hand, compared naming, looked for overlaps, and removed duplicates.
            </p>
            <blockquote className="border-l-2 border-gray-300 dark:border-gray-700 pl-4 italic text-gray-600 dark:text-gray-400 mb-6">
              After 4 days of continuous discussion and analysis, we agreed on an MVP token set. It included around 160 tokens across light and dark themes, fully covering the visual needs of Mail and VKontakte products.
            </blockquote>
            <p className="mb-6">
              I was trusted to put together <strong>the very first version of the library</strong> and fill it with colors. Together with Vanya Baryshev and Lesha Zaytsev from VKontakte, I designed the logic behind how tokens relate to each other, set the naming convention, and then wrote the documentation myself. That became the foundation for a shared token repository supporting both global themes (light/dark) and custom themes for individual products.
            </p>

            <ZoomableImage
              src={vkui1}
              alt="Table comparing VKUI and Paradigm tokens during the sync"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-4 w-full h-auto"
            />
            <ZoomableImage
              src={vkui2}
              alt="Syncing button states and variants between 2kit and VKUI"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "components",
        tag: "h2",
        heading: "Building the components and a shared language (design × dev)",
        navLabel: "Building the components and a shared language (design × dev)",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              Once the token layer was locked in, we moved on to the component base. As a pilot, we took the <strong>Button</strong> and, step by step, built out all of its possible states, sizes, icon variations, and effects. It&apos;s where we refined our approach to naming parameters. It was critical for us to establish a <strong>single source of truth</strong> — a shared vocabulary so that a designer in Figma and an engineer in React code worked with exactly the same props and terms.
            </p>
            <p className="mb-6">
              From there the library grew rapidly:
            </p>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li>Basic UI primitives: Input, Checkbox, Switch, Radio, Avatar, Badge.</li>
              <li>Complex elements: Modal Card, Action Sheet, Segmented Control, Tabs.</li>
            </ul>
            <p className="mb-6">
              Throughout the build we worked in very close coordination with the VKUI platform team. We strictly checked how well each new component matched the token system we&apos;d built, and reviewed spacing.
            </p>
          </>
        ),
      },
      {
        id: "scaling",
        tag: "h2",
        heading: "Scaling and rolling out to Mail products",
        navLabel: "Scaling and rolling out to Mail products",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <p className="mb-6">
              My key hands-on task during the rollout phase was scaling the updated VKUI to Mail products (Mail, Cloud). We structured the migration in stages so we wouldn&apos;t have to pause product feature work:
            </p>
            <ol className="list-decimal list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-6 px-4">
              <li><strong>Migrating layouts to tokens:</strong> first we moved existing Figma files and screens onto the new token system.</li>
              <li><strong>Rolling out product themes:</strong> there were cases where the standard palette wasn&apos;t enough for specific scenarios. In those cases I added and defined product themes directly in the <Link href="https://github.com/VKCOM/vkui-tokens" target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-500 decoration-1 underline-offset-[2.5px] hover:decoration-neutral-400 dark:hover:decoration-neutral-600">shared token repository</Link> myself.</li>
              <li><strong>Swapping components in code:</strong> during development, engineers gradually replaced outdated interface elements with base components from the VKUI library (Button, Input, Checkbox, etc.).</li>
            </ol>
            <p className="mb-6">
              The biggest upside of the new foundation was that Mail products got <strong>built-in responsiveness</strong> and <strong>automatic light/dark theme switching</strong> out of the box, with no need to write custom code for every screen. Throughout the process I acted as the connecting link, keeping up steady communication between the VKUI engineers and the Mail product teams.
            </p>
            <ZoomableImage
              src={vkui3}
              alt="Documentation for syncing the color system and typography"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "results",
        tag: "h2",
        heading: "Results",
        navLabel: "Results",
        className: "font-medium mb-1 mt-10",
        body: (
          <>
            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-4 px-4">
              <li><strong>Unified ecosystem:</strong> two isolated design systems turned into a single platform standard, available as Open Source and on Figma Community.</li>
              <li><strong>Unified token architecture:</strong> built a structure of 160+ tokens supporting dark, light, and the company&apos;s product themes.</li>
              <li><strong>Faster development:</strong> Mail products gained flexible theming and a ready-made component base, meaningfully cutting time-to-market for new features.</li>
              <li><strong>Shared vocabulary:</strong> Mail and VK design and engineering teams aligned their terminology and interface-assembly processes.</li>
            </ul>
          </>
        ),
      },
    ],
  },
} satisfies ProjectCaseTranslations;

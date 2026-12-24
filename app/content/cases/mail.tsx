import Link from "next/link";
import { ProjectBanner } from "@/app/project-banner";
import { ZoomableImage } from "@/app/zoomable-image";
import { ProjectLinks } from "@/app/project-links";
import mailBanner from "@/public/Mail.png";
import productImage from "@/public/projects/inside/mail/mail-case-product.webp";
import productFullSize from "@/public/projects/inside/mail/mail-case-product-full.webp";
import systemsImage from "@/public/projects/inside/mail/mail-case-systems.webp";
import systemsFullSize from "@/public/projects/inside/mail/mail-case-systems-full.webp";
import startPageImage from "@/public/projects/inside/mail/mail-case-start-page.webp";
import startPageFullSize from "@/public/projects/inside/mail/mail-case-start-page-full.webp";
import webNavigationImage from "@/public/projects/inside/mail/mail-case-web-navigation.webp";
import webNavigationFullSize from "@/public/projects/inside/mail/mail-case-web-navigation-full.webp";
import type { ProjectCaseTranslations } from "@/app/project-case";

export const project = {
  ru: {
    metadata: {
      title: "Почта Mail — Валера Сироткин",
      description: "Кейс: системный дизайн Почты Mail, 2019–2026.",
    },
    header: (
      <>

        <Link
          href="/"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          На главную
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Почта Mail</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2019–2026</p>

        <ProjectBanner src={mailBanner} alt="Почта Mail" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            7 лет работы над продуктами Mail. Начинал как продуктовый дизайнер: запускал новые
            сценарии внутри Почты, работал над портальной навигацией и оплатами. Затем
            сфокусировался на дизайн-системах и масштабировании решений между продуктами. Последние
            два года руководил командой продуктовых дизайнеров Почты.
          </p>
        </div>
      </>
    ),
    sections: [
      {
        id: "2019-2021",
        tag: "h2",
        heading: "2019–2021: работа с продуктом",
        navLabel: "2019–2021: работа с продуктом",
        body: (
          <>
            <p className="mb-6">
              <strong>Моя роль:</strong> Product Design · UX · User Flows
            </p>

            <p className="mb-6">
              Я переработал структуру единой портальной навигации, которая связывала продукты Mail и включала меню проектов и аккаунта. Целью было обновить интерфейс и упростить переход между продуктами экосистемы.
            </p>

            <p className="mb-6">
              Я участвовал в запуске раздела «Оплаты» внутри Почты. Идея заключалась в том, чтобы использовать информацию из входящих писем — счетов, квитанций и других финансовых документов — и помочь пользователям решать связанные с ними задачи прямо в Почте.
            </p>

            <p className="mb-6">
              В новом разделе можно было оплачивать услуги, управлять регулярными платежами и просматривать историю операций. На момент запуска сервис поддерживал оплату услуг тысяч компаний в нескольких категориях повседневных платежей.
            </p>

            <p className="mb-6">
              Я спроектировал раздел с нуля: определил его структуру, основные сценарии и пользовательские потоки.
            </p>

            <ZoomableImage
              src={productImage}
              fullSizeSrc={productFullSize}
              alt="Портальная навигация и раздел «Оплаты»"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2021-2025",
        tag: "h2",
        heading: "2021–2025: от отдельных продуктов к системам",
        navLabel: "2021–2025: от отдельных продуктов к системам",
        body: (
          <>
            <p className="mb-6">
              <strong>Моя роль:</strong> Senior Product Designer · UX · User Flows · Design Systems
            </p>

            <p className="mb-6">
              В 2021 году я сосредоточился на дизайн-системах. Вместо отдельных экранов я всё больше занимался общей инфраструктурой, которая позволяла переиспользовать решения в разных продуктах.
            </p>

            <p className="mb-6">
              Первые секунды после запуска определяли, насколько быстрым приложение казалось пользователю. Я изучил процесс запуска и решения конкурентов, а также разобрал состояния интерфейса во время загрузки. Вместе с инженерами мы оптимизировали запуск и проработали скелетоны и обратную связь интерфейса.
            </p>

            <p className="mb-6">
              <strong>Результат:</strong> время запуска приложений сократилось примерно на <strong>30%</strong>. Жалоб на скорость работы в App Store и Google Play также стало меньше.
            </p>

            <p className="mb-6">
              Продукты VK Workspace используют Paradigm как технологическую основу и при этом следуют визуальному языку VK Tech. Я спроектировал тему <strong>Paradigm Tech</strong>, которая сохраняет визуальную идентичность VK Tech на общей архитектуре Paradigm. Тема включает цветовые и типографические токены, описана в Figma и интегрирована в кодовую базу как отдельный модуль.
            </p>

            <p className="mb-6">
              <strong>Результат:</strong> новые продукты могут использовать общий фундамент без отдельной дизайн-системы и дублирования работы.
            </p>

            <p className="mb-6">
              Команда Help регулярно обращалась к дизайнерам за небольшими изменениями. Я предложил передать типовые правки самой продуктовой команде и создал мастер-файл с основными экранами и шаблонами Help. Готовые элементы и ограничения помогали команде сохранять визуальную целостность продукта.
            </p>

            <p className="mb-6">
              <strong>Результат:</strong> команда Help стала самостоятельно вносить типовые правки и обращаться к дизайнерам за консультациями.
            </p>

            <ZoomableImage
              src={systemsImage}
              fullSizeSrc={systemsFullSize}
              alt="Материалы о системной работе над продуктами Mail"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2025-2026",
        tag: "h2",
        heading: "2025–2026: от дизайнера к руководителю",
        navLabel: "2025–2026: от дизайнера к руководителю",
        body: (
          <>
            <p className="mb-6">
              В 2025 году я перешёл от системной и продуктовой работы к руководству командой продуктовых дизайнеров. Сначала я возглавил команду из двух дизайнеров, которая искала новые продуктовые возможности и проводила эксперименты в Почте. Позже команда выросла до пяти дизайнеров.
            </p>

            <p className="mb-6">
              Я стал определять направление работы, распределять задачи, взаимодействовать с продуктовой командой и помогать дизайнерам самостоятельно отвечать за крупные части продукта.
            </p>
          </>
        ),
      },
      {
        id: "core-tasks",
        tag: "h3",
        heading: "Мои основные задачи",
        navLabel: "Мои основные задачи",
        body: (
          <>
            <ul className="list-disc space-y-2 pl-5">
              <li>определение дизайн-приоритетов совместно с продуктовой командой;</li>
              <li>распределение задач внутри команды;</li>
              <li>найм и адаптация новых дизайнеров;</li>
              <li>участие в performance review;</li>
              <li>помощь дизайнерам в развитии и переходе к большей самостоятельности;</li>
              <li>взаимодействие с другими дизайн-командами.</li>
            </ul>
          </>
        ),
      },
      {
        id: "what-we-shipped",
        tag: "h3",
        heading: "Что мы сделали",
        navLabel: "Что мы сделали",
        body: (
          <>
            <p className="mb-6">
              Одним из направлений работы команды были новые сценарии и эксперименты в Почте.
            </p>

            <p className="mb-6">
              В мобильном приложении мы пересобрали навигацию раздела <strong>«Покупки»</strong>, чтобы сделать кешбэк, витрину и скидки доступнее и понятнее. Я участвовал в разработке решения, подготовке дизайна к реализации и UX-исследовании с пользователями.
            </p>

            <p className="mb-6">
              <strong>84%</strong> пользователей оценили новый интерфейс как более удобный, <strong>83%</strong> — как более понятный и структурированный, а <strong>81%</strong> положительно оценили новую навигацию.
            </p>

            <p className="mb-6">
              Мы также экспериментировали с новым главным экраном Почты: разделили экран и добавили виджеты. Идея состояла в том, чтобы дать пользователям доступ к нескольким важным сценариям прямо с главного экрана. Для меня этот проект стал примером перехода от проектирования интерфейса к поиску новых продуктовых моделей.
            </p>

            <ProjectLinks
              links={[
                {
                  href: "https://vk.company/ru/press/releases/12492/",
                  title: "Почта Mail представила новую стартовую страницу с умными виджетами",
                  description: "Пресс-релиз VK",
                },
              ]}
            />

            <ZoomableImage
              src={startPageImage}
              fullSizeSrc={startPageFullSize}
              alt="Новая стартовая страница Почты Mail с виджетами"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />

            <p className="mb-6">
              Мы переработали навигацию в веб-версии Почты, чтобы пользователи чаще обращались к другим продуктам экосистемы. Я участвовал в разработке структуры и ключевых взаимодействий, а затем мы развивали решение вместе с продуктовой командой. В результате выросло среднее число продуктов на пользователя.
            </p>

            <ProjectLinks
              links={[
                {
                  href: "https://vk.company/ru/press/releases/12529/",
                  title: "Mail объединил сервисы для работы и повседневных задач в единой веб-навигации",
                  description: "Пресс-релиз VK",
                },
              ]}
            />

            <ZoomableImage
              src={webNavigationImage}
              fullSizeSrc={webNavigationFullSize}
              alt="Единая веб-навигация сервисов Mail"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "design-leadership",
        tag: "h3",
        heading: "Управление дизайн-командой",
        navLabel: "Управление дизайн-командой",
        body: (
          <>
            <p className="mb-6">
              По мере роста команды мне стало важно сделать её работу более прозрачной и предсказуемой.
            </p>

            <p className="mb-6">
              Я настроил планирование: ввёл детальные отчёты в Jira, обновил шаблон задач, организовал еженедельную отчётность по спринтам и разбивку крупных продуктовых задач на более мелкие. Это помогло лучше видеть загрузку команды, планировать ресурсы и заранее замечать риск задержек.
            </p>

            <p className="mb-6">
              Количество задач, которые переносили из спринта в спринт дольше четырёх спринтов, сократилось на <strong>80%</strong>.
            </p>

            <p className="mb-6">
              Я также организовал регулярное участие дизайнеров в discovery-встречах и выстроил процесс фиксации, оценки и планирования продуктовых гипотез.
            </p>

            <p className="mb-6">
              Гипотезы дизайнеров стали частью общего продуктового роадмапа. Мы поставили цель: <strong>20%</strong> гипотез в общей продуктовой очереди должны быть предложены дизайнерами. Фактическая доля составила <strong>25%</strong>.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    metadata: {
      title: "Mail — Valera Sirotkin",
      description: "Case study: systemic design of Mail, 2019–2026.",
    },
    header: (
      <>

        <Link
          href="/en"
          className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
        >
          Back home
        </Link>

        <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Mail</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2019–2026</p>

        <ProjectBanner src={mailBanner} alt="Mail" />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
          <p>
            7 years working on Mail products. Started as a product designer, shipping new scenarios
            inside Mail and working on portal navigation and payments. Later focused on design
            systems and scaling solutions across products. For the last two years, led Mail&apos;s
            product design team.
          </p>
        </div>
      </>
    ),
    sections: [
      {
        id: "2019-2021",
        tag: "h2",
        heading: "2019–2021: product design",
        navLabel: "2019–2021: product design",
        body: (
          <>
            <p className="mb-6">
              <strong>My role:</strong> Product Design · UX · User Flows
            </p>

            <p className="mb-6">
              I redesigned the shared navigation that connected Mail products and included both the product and account menus. The goal was to refresh the interface and make it easier to move between products in the ecosystem.
            </p>

            <p className="mb-6">
              I helped launch the Payments section in Mail. The idea was to use information already found in incoming emails, such as bills, receipts, and other financial documents, so users could act on it directly in Mail.
            </p>

            <p className="mb-6">
              Users could pay bills, manage recurring payments, and view their transaction history. At launch, the service supported payments to thousands of companies across several everyday categories.
            </p>

            <p className="mb-6">
              I designed the section from scratch, defining its structure, core scenarios, and user flows.
            </p>

            <ZoomableImage
              src={productImage}
              fullSizeSrc={productFullSize}
              alt="Shared navigation and the Payments section"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2021-2025",
        tag: "h2",
        heading: "2021–2025: from individual products to systems",
        navLabel: "2021–2025: from individual products to systems",
        body: (
          <>
            <p className="mb-6">
              <strong>My role:</strong> Senior Product Designer · UX · User Flows · Design Systems
            </p>

            <p className="mb-6">
              In 2021, I shifted my focus to design systems. I spent more time building shared infrastructure that let teams reuse solutions across products.
            </p>

            <p className="mb-6">
              The first few seconds of launch shaped how fast an app felt. I reviewed the launch flow, compared competing apps, and examined the interface states users saw while waiting. Working with engineers, we optimized startup and refined loading skeletons and interface feedback.
            </p>

            <p className="mb-6">
              <strong>Result:</strong> app launch time fell by about <strong>30%</strong>. Complaints about performance also decreased in the App Store and Google Play.
            </p>

            <p className="mb-6">
              VK Workspace products use Paradigm as their technical foundation while following the VK Tech visual language. I designed <strong>Paradigm Tech</strong>, a theme that preserves the VK Tech visual identity on Paradigm’s shared architecture. Its color and typography tokens are documented in Figma and integrated into the codebase as a separate module.
            </p>

            <p className="mb-6">
              <strong>Result:</strong> new products can use a shared foundation without building separate design systems or duplicating work.
            </p>

            <p className="mb-6">
              The Help team often asked designers to make small updates. I proposed letting the product team make routine changes directly and created a central file with key screens and templates. Ready-to-use elements and constraints helped the team keep the product visually consistent.
            </p>

            <p className="mb-6">
              <strong>Result:</strong> the Help team could handle routine updates independently and consult designers when needed.
            </p>

            <ZoomableImage
              src={systemsImage}
              fullSizeSrc={systemsFullSize}
              alt="Examples of design systems work across Mail products"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "2025-2026",
        tag: "h2",
        heading: "2025–2026: from designer to design lead",
        navLabel: "2025–2026: from designer to design lead",
        body: (
          <>
            <p className="mb-6">
              In 2025, I moved from product and systems design into leading a product design team. I started with two designers exploring new opportunities and running experiments in Mail. The team later grew to five designers.
            </p>

            <p className="mb-6">
              I focused on setting direction, assigning work, collaborating with product managers, and helping designers take ownership of major areas of the product.
            </p>
          </>
        ),
      },
      {
        id: "core-tasks",
        tag: "h3",
        heading: "My core responsibilities",
        navLabel: "My core responsibilities",
        body: (
          <>
            <ul className="list-disc space-y-2 pl-5">
              <li>Setting design priorities with the product team.</li>
              <li>Assigning work across the team.</li>
              <li>Hiring and onboarding designers.</li>
              <li>Taking part in performance reviews.</li>
              <li>Helping designers grow and work more independently.</li>
              <li>Collaborating with other design teams.</li>
            </ul>
          </>
        ),
      },
      {
        id: "what-we-shipped",
        tag: "h3",
        heading: "What we shipped",
        navLabel: "What we shipped",
        body: (
          <>
            <p className="mb-6">
              One area of focus was exploring new ways people could use Mail.
            </p>

            <p className="mb-6">
              In the mobile app, we redesigned navigation in the <strong>Shopping</strong> section to make cashback, the storefront, and discounts easier to find and understand. I helped shape the solution, prepare the designs for implementation, and conduct UX research with users.
            </p>

            <p className="mb-6">
              <strong>84%</strong> of users found the new interface easier to use, <strong>83%</strong> found it clearer and better organized, and <strong>81%</strong> responded positively to the new navigation.
            </p>

            <p className="mb-6">
              We also experimented with a split-screen, widget-based start page. The idea was to give users access to several key tasks directly from the start page. For me, this was a shift from designing an interface to exploring new product models.
            </p>

            <ProjectLinks
              links={[
                {
                  href: "https://vk.company/ru/press/releases/12492/",
                  title: "Mail introduced a new start page with smart widgets",
                  description: "VK press release · In Russian",
                },
              ]}
            />

            <ZoomableImage
              src={startPageImage}
              fullSizeSrc={startPageFullSize}
              alt="The new Mail start page with widgets"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />

            <p className="mb-6">
              We redesigned navigation in Mail’s web version to encourage people to use more products in the ecosystem. I helped define the structure and key interactions, then continued developing the solution with the product team. The average number of products used per person increased.
            </p>

            <ProjectLinks
              links={[
                {
                  href: "https://vk.company/ru/press/releases/12529/",
                  title: "Mail unified work and everyday services in a single web navigation",
                  description: "VK press release · In Russian",
                },
              ]}
            />

            <ZoomableImage
              src={webNavigationImage}
              fullSizeSrc={webNavigationFullSize}
              alt="Shared web navigation for Mail services"
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-12 w-full h-auto"
            />
          </>
        ),
      },
      {
        id: "design-leadership",
        tag: "h3",
        heading: "Design leadership",
        navLabel: "Design leadership",
        body: (
          <>
            <p className="mb-6">
              As the team grew, I wanted to make our work easier to track and plan.
            </p>

            <p className="mb-6">
              I introduced detailed Jira reports, updated the task template, set up weekly sprint reporting, and broke large product tasks into smaller pieces. That helped us understand the team’s workload, plan resources, and spot potential delays earlier.
            </p>

            <p className="mb-6">
              The number of tasks carried over from sprint to sprint for more than four sprints fell by <strong>80%</strong>.
            </p>

            <p className="mb-6">
              I also made designers regular participants in discovery meetings and set up a process for documenting, scoring, and planning product hypotheses.
            </p>

            <p className="mb-6">
              Designers’ hypotheses became part of the shared product roadmap. Our goal was for designers to propose <strong>20%</strong> of the hypotheses in the overall product backlog. The actual share reached <strong>25%</strong>.
            </p>
          </>
        ),
      },
    ],
  },
} satisfies ProjectCaseTranslations;

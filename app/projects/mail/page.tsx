import type { Metadata } from "next";
import Link from "next/link";
import { ProjectBanner } from "../../project-banner";
import { ArticleNav } from "../../article-nav";
import { ZoomableImage } from "@/app/zoomable-image";
import { ProjectLinks } from "@/app/project-links";
import mailBanner from "../../../public/Mail.png";
import productImage from "../../../public/projects/inside/mail/mail-case-product.webp";
import productFullSize from "../../../public/projects/inside/mail/mail-case-product-full.webp";
import systemsImage from "../../../public/projects/inside/mail/mail-case-systems.webp";
import systemsFullSize from "../../../public/projects/inside/mail/mail-case-systems-full.webp";
import startPageImage from "../../../public/projects/inside/mail/mail-case-start-page.webp";
import startPageFullSize from "../../../public/projects/inside/mail/mail-case-start-page-full.webp";
import webNavigationImage from "../../../public/projects/inside/mail/mail-case-web-navigation.webp";
import webNavigationFullSize from "../../../public/projects/inside/mail/mail-case-web-navigation-full.webp";

export const metadata: Metadata = {
  title: "Почта Mail — Валера Сироткин",
  description: "Кейс: системный дизайн Почты Mail, 2019–2026.",
};

export default function MailProject() {
  return (
    <main className="project-page mx-auto max-w-[692px] px-6 antialiased mt-12">
      <ArticleNav
        sections={[
          { id: "2019-2021", label: "2019–2021: работа с продуктом" },
          { id: "2021-2025", label: "2021–2025: от отдельных продуктов к системам" },
          { id: "2025-2026", label: "2025–2026: от дизайнера к руководителю" },
          { id: "core-tasks", label: "Мои основные задачи" },
          { id: "what-we-shipped", label: "Что мы сделали" },
          { id: "design-leadership", label: "Управление дизайн-командой" },
        ]}
      />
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

      <div className="project-copy text-gray-700 dark:text-gray-300 space-y-2 mb-48 leading-relaxed">
        <h2 id="2019-2021">2019–2021: работа с продуктом</h2>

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

        <h2 id="2021-2025">2021–2025: от отдельных продуктов к системам</h2>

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

        <h2 id="2025-2026">2025–2026: от дизайнера к руководителю</h2>

        <p className="mb-6">
          В 2025 году я перешёл от системной и продуктовой работы к руководству командой продуктовых дизайнеров. Сначала я возглавил команду из двух дизайнеров, которая искала новые продуктовые возможности и проводила эксперименты в Почте. Позже команда выросла до пяти дизайнеров.
        </p>

        <p className="mb-6">
          Я стал определять направление работы, распределять задачи, взаимодействовать с продуктовой командой и помогать дизайнерам самостоятельно отвечать за крупные части продукта.
        </p>

        <h3 id="core-tasks">Мои основные задачи</h3>

        <ul className="list-disc space-y-2 pl-5">
          <li>определение дизайн-приоритетов совместно с продуктовой командой;</li>
          <li>распределение задач внутри команды;</li>
          <li>найм и адаптация новых дизайнеров;</li>
          <li>участие в performance review;</li>
          <li>помощь дизайнерам в развитии и переходе к большей самостоятельности;</li>
          <li>взаимодействие с другими дизайн-командами.</li>
        </ul>

        <h3 id="what-we-shipped">Что мы сделали</h3>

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

        <h3 id="design-leadership">Управление дизайн-командой</h3>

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
      </div>
    </main>
  );
}

import type { StaticImageData } from "next/image";
import vkBanner from "@/public/VK.png";
import mailBanner from "@/public/Mail.png";
import tensorBanner from "@/public/Tensor.png";

type Locale = "ru" | "en";
type Highlight = string | { before: string; href: string; label: string };
type ExperienceText = {
  company: string;
  role: string;
  alt: string;
  highlights: Highlight[];
};
type ExperienceEntry = {
  period: string;
  image: StaticImageData;
} & Record<Locale, ExperienceText>;

const paymentsArticle = "https://www.sostav.ru/publication/mail-ru-zapustila-platformu-dlya-oplaty-uslug-pryamo-v-pochte-41094.html";

const experience: ExperienceEntry[] = [
  {
    period: "2025–2026",
    image: vkBanner,
    ru: {
      company: "VK",
      role: "Руководитель направления дизайна и дизайн-системы Mail",
      alt: "Баннер VK",
      highlights: [
        "Руководил командой из 5 продуктовых дизайнеров: распределял зоны ответственности, участвовал в performance review и развитии команды.",
        "Участвовал в найме и нанял 2 новых дизайнеров в команду.",
        "Совместно с Product определял приоритеты и цели дизайн-команды и участвовал в формировании стратегии Почты на 2026 год.",
        "За время работы команда прошла путь от экспериментов в мобильном приложении Почты к работе с ключевыми пользовательскими сценариями всей Почты.",
        "Работал над трансформацией мобильного опыта Почты, включая эксперименты с главной страницей и основными пользовательскими сценариями.",
        "Планировал и управлял бюджетом направления в течение двух лет, включая инструменты, software, подписки, конференции и обучение.",
        "Продолжаю взаимодействовать с более широким дизайн-сообществом Mail, включая продуктовые, коммуникационные и дизайн-системные команды.",
      ],
    },
    en: {
      company: "VK",
      role: "Head of Design and Design System for Mail",
      alt: "VK banner",
      highlights: [
        "Led a team of 5 product designers: distributed areas of responsibility, ran performance reviews and team development.",
        "Took part in hiring and brought 2 new designers onto the team.",
        "Worked with Product to set priorities and goals for the design team and contributed to Mail's 2026 strategy.",
        "Over this period the team moved from experiments in the Mail mobile app to owning the key user scenarios across all of Mail.",
        "Worked on transforming the mobile Mail experience, including experiments with the home screen and core user scenarios.",
        "Planned and managed the department's budget over two years, including tools, software, subscriptions, conferences and training.",
        "Continue engaging with the broader Mail design community, including product, communications and design-system teams.",
      ],
    },
  },
  {
    period: "2021–2025",
    image: vkBanner,
    ru: {
      company: "VK",
      role: "Design System Lead",
      alt: "Баннер VK",
      highlights: [
        "Руководил развитием и внедрением общей дизайн-системы для B2B и B2C.",
        "Работал с сообществом примерно из 25 дизайнеров, участвующих в развитии и использовании дизайн-системы.",
        "Развивал токены, платформенные библиотеки и переиспользуемые компоненты.",
        "Выстраивал процессы между Design, Product и Engineering.",
        "Развивал инструменты и процессы, снижающие операционную нагрузку дизайнеров и ускоряющие передачу решений в разработку.",
        "Синхронизировал визуальный язык и паттерны между несколькими продуктовыми направлениями.",
      ],
    },
    en: {
      company: "VK",
      role: "Design System Lead",
      alt: "VK banner",
      highlights: [
        "Led the development and rollout of a shared design system for B2B and B2C.",
        "Worked with a community of about 25 designers contributing to and using the design system.",
        "Developed tokens, platform libraries and reusable components.",
        "Built processes between Design, Product and Engineering.",
        "Built tools and processes that reduced designers' operational load and sped up handoff to development.",
        "Aligned the visual language and patterns across several product lines.",
      ],
    },
  },
  {
    period: "2019–2021",
    image: mailBanner,
    ru: {
      company: "Mail.ru Group",
      role: "Ведущий дизайнер, Арт-директор",
      alt: "Баннер Mail.ru Group",
      highlights: [
        "Развивал системный дизайн Mail и Облака, выстраивая кросс-продуктовые паттерны, компоненты и навигационные принципы.",
        { before: "Создавал новые разделы — например, полностью спроектировал и", href: paymentsArticle, label: "отрисовал новый раздел «Оплаты» в Почте." },
        "Переработал раздел настроек почтового клиента, улучшив структуру, визуальный язык и пользовательский сценарий.",
        "Участвовал в разработке конструктора лендингов, который затем стал основой конструктора рассылок — от UX-фреймворков до финального визуального слоя.",
        "Внёс вклад в ребрендинг Mail/VK — работал над адаптацией визуальных решений в продуктовых интерфейсах.",
        "Занимался дизайном внутренних интерфейсов: интранет-системы, админки и платформы обучения Стади, с учётом внутренних процессов и специфики корпоративного UX.",
      ],
    },
    en: {
      company: "Mail.ru Group",
      role: "Lead Designer, Art Director",
      alt: "Mail.ru Group banner",
      highlights: [
        "Developed systemic design for Mail and Cloud products, building cross-product patterns, components and navigation principles.",
        { before: "Built new sections — for example, fully designed and", href: paymentsArticle, label: "shipped the new «Payments» section in Mail." },
        "Redesigned the mail client's settings section, improving structure, visual language and user flow.",
        "Contributed to the landing-page builder, which later became the foundation of the email-campaign builder — from UX frameworks to the final visual layer.",
        "Contributed to the Mail/VK rebrand — adapted visual solutions across product interfaces.",
        "Designed internal interfaces: intranet systems, admin panels and the Stady learning platform, accounting for internal processes and corporate UX specifics.",
      ],
    },
  },
  {
    period: "2016–2019",
    image: tensorBanner,
    ru: {
      company: "Компания «Тензор»",
      role: "Ведущий проектировщик интерфейсов",
      alt: "Баннер компании «Тензор»",
      highlights: [
        "Спроектировал раздел «Бухгалтерия» целиком — от концепции и пользовательских сценариев до финального ТЗ и сопровождения реализации.",
        "Активно участвовал в сопровождении разработки: поддерживал команду на всех этапах, уточнял детали, тестировал реализацию и проверял соответствие требованиям.",
        "Участвовал в создании системных интерфейсных стандартов: продумывал логику поведения компонентов, описывал UX-паттерны и согласовывал их с заказчиками и командами.",
        "Был активным участником дизайн-комьюнити внутри компании: делился новостями индустрии, выступал с докладами, собрал и вел группу с дизайн-дайджестом во внутренней соцсети.",
      ],
    },
    en: {
      company: "Tensor",
      role: "Lead Interface Designer",
      alt: "Tensor banner",
      highlights: [
        "Designed the «Accounting» section end to end — from concept and user scenarios to the final spec and implementation support.",
        "Actively supported development: helped the team at every stage, clarified details, tested implementation and checked it against requirements.",
        "Contributed to systemic interface standards: designed component behavior logic, documented UX patterns and aligned them with clients and teams.",
        "Was an active member of the in-house design community: shared industry news, gave talks, and started and ran an internal design-digest group.",
      ],
    },
  },
];

export function getExperience(locale: Locale) {
  return experience.map(({ period, image, ...text }) => ({
    period,
    image,
    ...text[locale],
  }));
}

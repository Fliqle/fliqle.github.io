type Locale = "ru" | "en";

type PublicationText = {
  title: string;
  description: string;
};

type LocalizedPublication<Text extends PublicationText> = {
  href: string;
} & Record<Locale, Text>;

type ArticleText = PublicationText & { label: string };

const articles: LocalizedPublication<ArticleText>[] = [
  {
    href: "https://vc.ru/design/3239654-podgotovka-dizajn-sistemy-k-rabote-s-ii-agentami",
    ru: {
      label: "vc.ru · Дизайн",
      title: "О чём дизайн-система раньше молчала: как подготовить её к работе с ИИ-агентами",
      description: "Как устранить неоднозначности в дизайн-системе, передать агентам знания о ней и проверять результат.",
    },
    en: {
      label: "vc.ru · In Russian",
      title: "What design systems never said out loud: preparing them for AI agents",
      description: "How to remove ambiguity, give agents the knowledge they need, and validate their output.",
    },
  },
];

const talks: LocalizedPublication<PublicationText>[] = [
  {
    href: "https://vkvideo.ru/live-60345511_456239064?list=19d771be8bf022641a",
    ru: {
      title: "Октябрь 2026 · Russian Design Cup 2026 Финал",
      description: "Финал конкурса Russian Design Cup 2026",
    },
    en: {
      title: "October 2026 · Russian Design Cup 2026 Final",
      description: "The Russian Design Cup 2026 final",
    },
  },
  {
    href: "https://team.vk.company/a11y_training/design/",
    ru: {
      title: "VK · Цифровая доступность для дизайнеров",
      description: "Записал курс о том, как проектировать доступные цифровые продукты",
    },
    en: {
      title: "VK Course · Digital Accessibility for Designers",
      description: "Created a course on designing accessible digital products",
    },
  },
  {
    href: "https://vkvideo.ru/video-60345511_456239051",
    ru: {
      title: "Октябрь 2025 · Russian Design Cup 2025 Финал",
      description: "Был ведущим финала RDC, представлял участников, модерировал работу жюри",
    },
    en: {
      title: "October 2025 · Russian Design Cup 2025 Final",
      description: "Hosted the RDC final, introduced the participants, and moderated the jury",
    },
  },
  {
    href: "https://vk.com/video_ext.php?oid=-152990965&id=456239715&hd=2",
    ru: {
      title: "Май 2025 · Кубок дизайн-систем",
      description: "Участвовал как представитель компании VK в первом кубке дизайн-систем",
    },
    en: {
      title: "May 2025 · Design Systems Cup",
      description: "Represented VK at the first Design Systems Cup",
    },
  },
  {
    href: "https://vk.com/video_ext.php?oid=-147415323&id=456240496&hd=2",
    ru: {
      title: "Октябрь 2024 · VK Design Conf’24",
      description: "Рассказал про работу с доступностью на уровне дизайн-системы",
    },
    en: {
      title: "October 2024 · VK Design Conf’24",
      description: "Talked about working with accessibility at the design system level",
    },
  },
  {
    href: "https://vk.com/video_ext.php?oid=-156923926&id=456239244&hd=2&autoplay=0",
    ru: {
      title: "Ноябрь 2023 · VK Design Conf’23",
      description: "Вместе с Лешей Зайцевым рассказали как устроена работа VKUI",
    },
    en: {
      title: "November 2023 · VK Design Conf’23",
      description: "Together with Lyosha Zaytsev, told the story of how VKUI works",
    },
  },
  {
    href: "https://vk.com/video_ext.php?oid=-60345511&id=456239047&hash=2b1935d9afebcab5",
    ru: {
      title: "Апрель 2022 · Russian Design Cup X2",
      description: "Выступил в финале Russian Design Cup и рассказал про фишки в Figma",
    },
    en: {
      title: "April 2022 · Russian Design Cup X2",
      description: "Spoke in the Russian Design Cup final about Figma tricks",
    },
  },
];

export function getPublications(locale: Locale) {
  return {
    articles: articles.map(({ href, ...text }) => ({ href, ...text[locale] })),
    talks: talks.map(({ href, ...text }) => ({ href, ...text[locale] })),
  };
}

# Работа с репозиторием

Персональный сайт на Next.js 15 (App Router), React 19, TypeScript и Tailwind CSS 4. Сайт статический: `npm run build` пишет экспорт в `out/`. Пуш в `main` запускает деплой GitHub Pages.

## Карта

| Задача | Где смотреть |
| --- | --- |
| Главная и каталог проектов | `app/page.tsx`, `app/en/page.tsx`; каталог RU/EN в `app/content/projects.ts`; карточки и hover-превью в `app/components/project-grid.tsx` |
| Опыт работы и публикации | `app/{about,materials}/page.tsx` и соответствующие страницы в `app/en/`; данные в `app/content/experience.ts` и `app/content/publications.ts` |
| Кейс проекта | Контент RU/EN в `app/content/cases/<slug>.tsx`; общий шаблон в `app/components/project-case.tsx`; маршруты в `app/projects/` и `app/en/projects/` |
| Шапка, навигация, CV | `app/components/site-header.tsx`, эффект ссылки в `app/components/plucked-link.tsx`, PDF в `public/` |
| Общий layout, метаданные, аналитика | `app/layout.tsx`, `app/components/yandex-metrika.tsx` |
| Дизайн-токены, Geist, темы, типографика | `app/globals.css` (`:root`, `@theme`, `prefers-color-scheme`); шрифты в `public/fonts/` |
| Оглавление, обложки, ссылки и просмотр фото | `app/components/article-nav.tsx`, `app/components/project-banner.tsx`, `app/components/project-links.tsx`, `app/components/zoomable-image.tsx` (PhotoSwipe) |
| Ресурсы проектов | `public/projects/`: `inside/` — иллюстрации кейсов, `logos/` — SVG карточек, `Preview/` — hover-превью; иконки главной в `public/svg/` |

## Как выполнять задачи

Новые переиспользуемые UI-компоненты размещай в `app/components/`. Общая компактная ссылка `ButtonS` лежит в `app/components/button-s.tsx`.

- Начинай с `git status --short` и строки карты по задаче. Для поиска используй `rg -n` по нужным путям и `git ls-files` для перечня отслеживаемых ресурсов. Читай совпадения с ближайшим контекстом вместо целых кейсов.
- По умолчанию пропускай `node_modules/`, `.next/`, `out/`, локальные прототипы и исходники в `Preview/`. Не выводи в контекст PDF, изображения, длинные SVG-пути и lockfile целиком. Для ассетов обычно достаточно имени, размера и ссылки из кода.
- Проверь парный маршрут RU/EN. Сохраняй slug, якоря и ссылки, если задача не требует их менять. Пользуйся общими компонентами и токенами, сохраняй статический экспорт, проверяй обе темы при визуальной правке.
- Держи diff в рамках задачи: сохраняй чужие изменения, избегай пакетной конвертации, форматирования соседних файлов и смены зависимостей без необходимости. Используй уже работающий локальный сервер и результаты актуальных проверок. Публикуй изменения по запросу.

## Проверки

- `npm run check:content` — проверка пар RU/EN, статически заданных локальных путей и якорей кейсов без сервера и сборки.

- Node.js 20 соответствует CI. `npm ci` нужен при первом запуске или изменении lockfile.
- `git diff --check` — базовая проверка. Для изменений TS/TSX: `npx tsc --noEmit`. Для визуальных правок: `npm run dev` и целевые маршруты.
- `npm run build` проверяет типы, линтинг и статический экспорт. Для изменений только в Markdown достаточно проверки diff и путей. Dev и build используют `.next/`: останови dev перед build и запусти снова, если нужен просмотр.

Для обновления контента и планирования его переноса из TSX см. [docs/content-workflows.md](docs/content-workflows.md).

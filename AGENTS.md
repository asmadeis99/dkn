# Feature-Sliced Design (FSD) Rules

## Pages structure (`src/app/_pages/`)
Каждая страница создаётся как папка `src/app/<page-name>/` со слоями внутри:

- **model/** — логика с моделью (стейт, типы, бизнес-логика)
- **ui/** — React-компоненты страницы
- **constants/** — все строковые значения (кроме латиницы в пропсах)
- **lib/** — вспомогательные функции
- **page.tsx** — сборка страницы (импортирует model, ui, constants, lib) + Next.js App Router entry

## Shared (`src/app/shared/`)

- **components/** — переиспользуемые компоненты
- **types/** — общие типы
- **constants/** — общие константы

В каждой папке `shared` обязательно есть `index.ts` — barrel-экспорт всех сущностей из папки.

## Import rules

- `page.tsx` импортирует соседние model, ui, constants, lib
- `shared` импортируется через `@/app/shared/*`

## Component creation rules

- Компоненты страницы создаются внутри `src/app/<page-name>/ui/` — каждый компонент в своём файле `<ComponentName>.tsx` с одноимённым экспортом
- Если компоненту требуется состояние или бизнес-логика — она выносится в `src/app/<page-name>/model/`, вспомогательные функции — в `src/app/<page-name>/lib/`
- Все строковые значения на кириллице (кроме латиницы в пропсах MUI-компонентов) выносятся в `src/app/<page-name>/constants/index.ts`
- Внутри UI-компонентов не должно быть хардкода кириллических строк — только ссылки на константы

## Design priority

При разработке компонентов:
1. Цветовая палитра проекта имеет наивысший приоритет: бордовый `#7d1616`, молочный `#ffffff`, чёрный `#120000`
2. Дизайн-решения проекта (FSD-структура, MUI, типографика, отступы, скругления) имеют приоритет перед любыми внешними источниками
3. Информация из внешних источников (сайты-референсы, описания от сторонних моделей) используется только для семантики и контента, но не переопределяет цветовую схему, отступы и визуальный стиль проекта

---

# Applied Design Practices

## Color system
- **Primary**: `#7d1616` (burgundy) — основной цвет бренда для заголовков, кнопок, акцентов
- **Primary hover/dark**: `#5f1010` — затемнение для ховеров кнопок и декоративных элементов
- **Footer bg**: `#6f1919` — отдельный оттенок бордового для подвала
- **Text**: `#120000` (near-black) — основной цвет текста
- **Background**: `#ffffff` (white) — фон основных секций
- **Section alt**: `#f9f5f5` — очень светлый бордовый оттенок для чередующихся секций
- **Paper**: `#faf5f0` — тёплый «бумажный» фон для карточек с текстурой
- **Gradients**: `linear-gradient(135deg, #7d1616 0%, #5f1010 50%, #120000 100%)` — для hero-секции
- **Shadows**: `rgba(125,22,22,0.1–0.15)` — тени с бордовым отливом, а не нейтральные серые

## Typography
- **Hierarchy**: `h2` (3.5rem) → `h3` (2.5–3rem) → `h4` (2rem) → `h5` (1.35rem) → `h6` (1.25rem) → `body1`
- **Hero heading**: `h2`, weight 800, font-size `{ xs: "2rem", md: "3.5rem" }`, line-height 1.1
- **Section headings**: `h3`, weight 700, centered, цвет `#120000`
- **Sub-headings**: `h5`, weight 700, centered, цвет `#7d1616`
- **Decorative text**: serif (`"Times New Roman", Georgia, serif`), uppercase, letter-spacing 0.05em, для особых заголовков (например, «Пробные занятия»)
- **Body**: MUI `body1` / `body2`, line-height 1.6–1.8, цвет `text.secondary` или `#120000`
- **Responsive**: размеры заголовков адаптивны через `{ xs: "...", md: "..." }`
- **Декоративный ribbon**: uppercase, weight 800, letter-spacing 0.15em

## Header (two-level)
- **Top bar**: бордовый `#7d1616`, высота ~40px, caption-текст с ОГРНИП/ИНН/email, `rgba(255,255,255,0.8)` для второстепенного текста
- **Main nav**: белый фон, `position: sticky`, тень `0 1px 3px rgba(0,0,0,0.08)`, высота 64px
- **Logo**: `h6` бордовый `#7d1616`, weight 700, рядом caption «Репетиторский центр» полупрозрачный
- **Nav links**: кнопки MUI `textTransform: "none"`, цвет `#120000`, при ховере `#7d1616`
- **CTA button**: `contained`, бордовый, `borderRadius: "6px"`, ховер `#5f1010`
- **Mobile**: `Drawer` справа, ширина 280px, список ссылок + CTA-кнопка внизу

## Footer
- **Bg**: `#6f1919`, белый текст
- **Три колонки**: название+город, навигация, контакты+соцсети
- **Соцсети**: `TelegramIcon`, `WhatsAppIcon` на белом, ховер `rgba(255,255,255,0.1)`
- **Нижняя часть**: border-top `rgba(255,255,255,0.2)`, caption с копирайтом, ОГРНИП, ИНН

## Layout system
- **Container**: MUI `Container` with `maxWidth="lg"` (1200px)
- **Vertical spacing**: `py: { xs: 6, md: 10 }` для секций
- **Стек**: MUI `Stack` с `direction` и `spacing` для вертикальных/горизонтальных раскладок
- **Центрирование**: `textAlign: "center"`, `mx: "auto"`, `justifyContent: "center"` через `sx`
- **Чередование**: секции чередуются по фону: `#ffffff` → `#f9f5f5` → `#ffffff` → ...
- **Hero**: `minHeight: "90vh"`, `display: "flex"`, `alignItems: "center"`, градиент

## Card patterns
- **Clean card**: MUI `Card`, `borderRadius: 3`, тень `0 4px 20px rgba(125,22,22,0.1)`, ховер `translateY(-4px)`
- **Paper card**: `Box` с `bgcolor: "#faf5f0"`, отступы `p: { xs: 3, sm: 4 }`, width ~460px, box-shadow `0 2px 12px rgba(0,0,0,0.06)`
- **Paper texture**: псевдоэлемент `::before` с `repeating-linear-gradient(0deg, transparent, transparent 2px, #120000 2px, #120000 3px)`, opacity 0.03
- **Decorative border**: `::before / ::after` с абсолютным позиционированием и `hr`-линиями
- **Ribbon**: `inline-block`, bg `#7d1616`, белый текст, псевдоэлементы с `border` для треугольных срезов по краям
- **Background wavy lines**: абсолютное позиционирование, `border-radius: 50%`, opacity 0.06–0.1

## Hero section
- **Full-screen**: `minHeight: "90vh"`, градиентный фон из трёх ступеней
- **Content**: max-width 720px, крупный заголовок, подзаголовок `h6` opacity 0.9
- **CTAs**: две кнопки — основная (белая, бордовый текст), дополнительная (outlined, белая рамка)
- **Без изображений**: hero строится только на типографике и градиенте

## Section patterns
- **About**: центрированный текст, max-width 720px, h3 + body1
- **Programs grid**: карточки в `Stack` с `direction: { xs: "column", md: "row" }`, flex: 1, max-width 380px
- **Why us**: нумерованные иконки в кругах (56x56, бордовый фон, белый текст), 4 колонки `flex: "1 1 240px"`
- **Contact**: бордовый фон `#6f1919`, белый текст, email + кнопки Telegram/WhatsApp

## Hover & Transition effects
- **Card hover**: `transform: translateY(-4px)`, `transition: "transform 0.2s"`
- **Nav link hover**: смена цвета `#120000` → `#7d1616`, `bgcolor: "transparent"`
- **Button hover**: стандартный MUI + кастомный `bgcolor: "#5f1010"`
- **Footer link hover**: `opacity 0.8` → `#ffffff`

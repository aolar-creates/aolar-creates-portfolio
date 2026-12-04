/*
  Site-wide portfolio content: person, hero tiles, links, experience, skills and stats.
  Ported from reference/assets/content.js. Every text has a Russian and an English version.
*/
import type { Experience, Localized, Person, SiteLink, Skills, Stats, Strength } from "@/types/content";

export const person: Person = {
  name: { ru: "Алина Оларь", en: "Alina Olar" },
  role: { ru: "Продуктовый дизайнер", en: "Product Designer" },
  city: { ru: "Алматы", en: "Almaty" },
  timezone: "Asia/Almaty",
  utc: "UTC+5",
  email: "aolar.creates@gmail.com",
  cv: null,
  open: true,
  format: {
    ru: "Рассматриваю любой формат: офис, гибрид или удалёнку. Переезд в другую страну или город тоже обсуждаем — зависит от вакансии и условий.",
    en: "I'm open to any format: office, hybrid or remote. Relocation to another country or city is also on the table, depending on the role and terms.",
  },
  domains: {
    ru: "Мне интересны сложные продукты, где есть AI, непростые пользовательские сценарии и новый подход. Готова взять больше ответственности.",
    en: "I'm drawn to complex products that combine AI, non-trivial user flows and a fresh approach. I'm ready to take on more responsibility.",
  },
  notDomains: { ru: "Не рассматриваю геймдев и сомнительные проекты.", en: "Not considering gamedev or dubious projects." },
  work: {
    intro: {
      ru: "DAR, Алматы — B2B SaaS-платформа для операционной деятельности компаний: документы и электронная подпись, согласования, HR-процессы, проекты, задачи и AI-ассистент. Продуктовый дизайнер в discovery-команде с марта 2025.",
      en: "DAR, Almaty — a B2B SaaS platform for company operations: documents and e-signature, approvals, HR processes, projects, tasks and an AI assistant. Product Designer in the discovery team since March 2025.",
    },
    items: [
      {
        k: "×3,5",
        h: { ru: "Документооборот", en: "Document management" },
        d: {
          ru: "Самый используемый модуль платформы; за год веб-аудитория выросла в 3,5 раза",
          en: "The platform's most used module; web audience grew 3.5× in a year",
        },
      },
      {
        k: "×2,3",
        h: { ru: "Простой маршрут согласования", en: "A simple approval route" },
        d: {
          ru: "Отстояла его вместо конструктора процессов; во второй месяц использование выросло в 2,3 раза",
          en: "Argued for it instead of the process builder; usage grew 2.3× in the second month",
        },
      },
      {
        k: "40%",
        h: { ru: "Кадровый документооборот", en: "HR documents" },
        d: {
          ru: "Через месяц после запуска — треть всех документов, около 40% активных клиентов",
          en: "A month after launch: a third of all documents, about 40% of active clients",
        },
      },
      {
        k: "AI",
        h: { ru: "AI-агент для проектов", en: "Project AI agent" },
        d: {
          ru: "Вела продукт и дизайн; мой шаблон спецификации агента теперь используют для остальных агентов",
          en: "Led product and design; my agent spec template is now used for the other agents",
        },
      },
    ],
  },
  education: {
    ru: "Бакалавриат по экономике — Санкт-Петербургский гуманитарный университет профсоюзов (2018–2023). Затем курс UX/UI-дизайна в DAR University (декабрь 2023 — июнь 2024). Экономика помогает связывать дизайн-решения с бизнес-целями.",
    en: "BA in Economics — St. Petersburg University of the Humanities and Social Sciences (2018–2023). Then a UX/UI design course at DAR University (Dec 2023 — Jun 2024). Economics helps me tie design decisions to business goals.",
  },
  languages: {
    ru: "Русский — родной. Английский — Pre-Intermediate (A2+/B1).",
    en: "Russian — native. English — Pre-Intermediate (A2+/B1).",
  },
  careerStart: "2024-06-02",
  careerPath: {
    ru: "Пришла в DAR стажёром UI/UX-дизайнера, с сентября 2024 — Junior UI/UX-дизайнер, с марта 2025 — продуктовый дизайнер. Через пять месяцев после прихода взяла дизайн только что запущенного модуля документооборота как единственный дизайнер.",
    en: "I joined DAR as a UI/UX design intern, became a Junior UI/UX designer in September 2024 and a Product Designer in March 2025. Five months in, I took over the newly launched document-management module as its only designer.",
  },
  team: {
    ru: "Сейчас работаю в большой продуктовой Discovery-команде. В ней несколько сильных дизайнеров, у каждого свои модули, задачи и зона ответственности. Людей не веду и не менторю.",
    en: "I'm currently in a large product Discovery team with several strong designers, each owning their own modules, tasks and area of responsibility. I don't manage or mentor anyone.",
  },
  tools: [
    {
      k: "UI",
      n: "Figma, FigJam, Figma Make",
      d: { ru: "Макеты, прототипы, флоу и AI-прототипы", en: "Design, prototypes, flows and AI prototypes" },
    },
    {
      k: "AI",
      n: "Claude, Claude Design, ChatGPT",
      d: { ru: "AI-first дизайн, прототипы, тексты и анализ", en: "AI-first design, prototypes, copy and analysis" },
    },
    {
      k: "UX",
      n: "Miro, Google Forms, Typeform",
      d: { ru: "Доски, воркшопы и опросы пользователей", en: "Boards, workshops and user surveys" },
    },
    {
      k: "Data",
      n: "Amplitude",
      d: { ru: "Продуктовая аналитика и воронки", en: "Product analytics and funnels" },
    },
    {
      k: "Docs",
      n: "Jira, Confluence, Notion",
      d: { ru: "Задачи, требования и документация", en: "Tasks, requirements and documentation" },
    },
  ],
  proud: {
    ru: "Горжусь своей работой в целом, а не одним кейсом. Больше всего — своими идеями, отдачей и глубиной исследования продукта, а не визуальными решениями. Горжусь обратной связью от клиентов и каждым релизом.",
    en: "I'm proud of my work as a whole, not just one case. Most of all of my ideas, my commitment and the depth of my product research, more than visual decisions. I'm proud of client feedback and of every release.",
  },
  argue: {
    ru: "Спорю аргументами, а не ощущениями. Опираюсь на гайдлайны и исследования, привожу правила и цитаты, собираю экраны и похожие ошибки других приложений. Так разговор идёт про источники и факты, а не про вкусы или конфликт.",
    en: "I argue with evidence, not feelings. I lean on guidelines and research, cite rules and quotes, and collect screens and similar mistakes from other apps. That keeps the conversation about sources and facts, not taste or conflict.",
  },
  argueExample: {
    ru: "Пример — документооборот. Сначала решили перенести все согласования документов в конструктор бизнес-процессов. Я выступила против и спроектировала простой маршрут прямо в документе: подписать, согласовать, ознакомиться — для клиентов без сложных процессов. Во второй месяц после запуска использование маршрута выросло в 2,3 раза.",
    en: "Example: document management. The initial decision was to move all document approvals into the business-process builder. I argued against it and designed a simple route right inside the document — sign, approve, acknowledge — for clients without complex processes. In the second month after launch, route usage grew 2.3×.",
  },
  ds: {
    ru: "Опыта в дизайн-системах у меня пока немного. Участвовала в исследовании для дизайн-системы: собирали общие правила — документацию для дизайнеров по поведениям, экранам и лейаутам, чтобы все рисовали по одним правилам. В основном работала с готовой дизайн-системой. Сейчас делаю редизайн нашего мобильного приложения и собираю для него свою дизайн-систему в AI-first формате, через Claude: подхожу комплексно — цвета, поведения.",
    en: "My design-system experience is still limited. I took part in research for a design system: we gathered shared rules — documentation for designers on behaviours, screens and layouts, so everyone designs by the same rules. Mostly I've worked with an existing design system. Right now I'm redesigning our mobile app and building its own design system AI-first, with Claude, taking a holistic approach to colours and behaviours.",
  },
  metrics: {
    how: {
      ru: "Глобальная цель всегда приходит от бизнеса, а внутри Discovery я ставлю свои UX-метрики. После релиза делаем большую сверку: данные Amplitude, база данных с бэкенда и аналитика рекламных кампаний — достигла ли воронка цели благодаря дизайну.",
      en: "The global goal always comes from the business; within Discovery I set my own UX metrics. After release we run a big reconciliation: Amplitude data, the backend database and ad-campaign analytics — did the funnel hit its goal thanks to the design.",
    },
    example: {
      ru: "Пример — документооборот. Его выкатывали по частям, поэтому через месяц после полного запуска сравнили три среза: месяц до функционала, месяц поэтапного выката и месяц после полного запуска. Смотрим тенденцию и сохраняется ли она, строим гипотезы, что дало прирост или спад.",
      en: "Example: document management. It rolled out in parts, so a month after full launch we compared three slices: the month before the feature, the month of phased rollout and the month after full launch. We look at the trend and whether it holds, then form hypotheses on what drove growth or decline.",
    },
  },
  process: {
    intro: {
      ru: "Могу закрыть весь цикл фичи или продукта — от первых требований до аналитики после релиза:",
      en: "I can cover the full cycle of a feature or product — from first requirements to post-release analytics:",
    },
    steps: [
      {
        h: { ru: "Требования и контекст", en: "Requirements and context" },
        d: {
          ru: "Собираю первичные требования, провожу первые кастдевы, анализирую конкурентов",
          en: "Gather initial requirements, run first customer interviews, analyse competitors",
        },
      },
      {
        h: { ru: "Прототипы и тесты", en: "Prototypes and tests" },
        d: {
          ru: "Собираю первые прототипы, провожу UX- и юзабилити-тесты",
          en: "Build first prototypes, run UX and usability tests",
        },
      },
      {
        h: { ru: "Защита и передача", en: "Review and hand-off" },
        d: {
          ru: "Презентую решение команде и передаю в разработку",
          en: "Present the solution to the team and hand it off to development",
        },
      },
      {
        h: { ru: "Ревью и приёмка", en: "Design review and acceptance" },
        d: {
          ru: "Делаю дизайн-ревью и бизнес-приёмку: соответствует ли результат требованиям",
          en: "Do design review and business acceptance against the requirements",
        },
      },
      {
        h: { ru: "Запуск и клиенты", en: "Launch and clients" },
        d: {
          ru: "Готовлю план коммуникации, созваниваюсь с клиентами, показываю фичу, собираю обратную связь",
          en: "Prepare the communication plan, meet clients, demo the feature, collect feedback",
        },
      },
      {
        h: { ru: "Итоги и следующие гипотезы", en: "Results and next hypotheses" },
        d: {
          ru: "Отрабатываю обратную связь, слежу за аналитикой, подвожу итоги и формулирую новые гипотезы",
          en: "Act on feedback, track analytics, sum up results and form new hypotheses",
        },
      },
    ],
  },
  seeking: {
    ru: "Ищу роль Product Designer уровня Middle+, полная занятость",
    en: "Looking for a full-time Middle+ Product Designer role",
  },
};

export const positioning: Localized = {
  ru: "Делаю сложные B2B и AI-продукты *понятными* для людей и *выгодными* для бизнеса.",
  en: "I make complex B2B and AI products *intuitive* for people and *profitable* for business.",
};

export const now: Localized = { ru: "ИИ-агенты в продукте", en: "AI agents in the product" };

export const metric: { value: string; label: Localized } = {
  value: "×8",
  label: { ru: "больше подписаний в неделю за 4 недели", en: "more signatures per week in 4 weeks" },
};

export const strengths: Strength[] = [
  {
    title: { ru: "Закрываю весь цикл фичи", en: "I cover the full feature cycle" },
    text: { ru: "От кастдевов до аналитики после релиза", en: "From customer interviews to post-release analytics" },
    proof: "E2E",
  },
  {
    title: { ru: "Проектирую AI-интерфейсы", en: "I design AI interfaces" },
    text: { ru: "Ассистент прямо в списках", en: "The assistant lives in the lists" },
    proof: "AI",
  },
  {
    title: { ru: "Говорю на языке метрик", en: "I speak the language of metrics" },
    text: { ru: "Подтверждаю решения цифрами", en: "I back decisions with numbers" },
    proof: "×8",
  },
];

export const links: SiteLink[] = [
  { label: "Telegram", url: "https://t.me/lina_miracle" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/alina-olar" },
  { label: { ru: "Почта", en: "Email" }, url: "mailto:aolar.creates@gmail.com" },
];

export const experience: Experience[] = [
  {
    company: "DAR",
    role: { ru: "Продуктовый дизайнер", en: "Product Designer" },
    years: { ru: "март 2025 — сейчас", en: "Mar 2025 — now" },
  },
  {
    company: "DAR",
    role: { ru: "Стажёр → Junior UI/UX-дизайнер", en: "Intern → Junior UI/UX Designer" },
    years: { ru: "июнь 2024 — февраль 2025", en: "Jun 2024 — Feb 2025" },
  },
  {
    company: "DAR University",
    role: { ru: "Курс UX/UI-дизайна", en: "UX/UI design course" },
    years: { ru: "дек 2023 — июнь 2024", en: "Dec 2023 — Jun 2024" },
  },
  {
    company: { ru: "СПбГУП", en: "SPbUHSS" },
    role: { ru: "Бакалавриат, экономика", en: "BA in Economics" },
    years: { ru: "2018 — 2023", en: "2018 — 2023" },
  },
];

export const skills: Skills = {
  title: { ru: "Что я умею |и где это видно", en: "What I do |and where it shows" },
  items: [
    {
      h: { ru: "Исследования и аналитика", en: "Research & analytics" },
      d: { ru: "Решения из интервью и Amplitude", en: "Decisions from interviews and Amplitude" },
      p: { ru: "6 инсайтов → 6 решений", en: "6 insights → 6 decisions" },
      link: "#case-projects",
    },
    {
      h: { ru: "Сложные B2B-сценарии", en: "Complex B2B flows" },
      d: { ru: "Процессы, согласования, дорожные карты", en: "Processes, approvals, roadmaps" },
      p: { ru: "76% с первого раза", en: "76% first time" },
      link: "#case-requests",
    },
    {
      h: { ru: "ИИ-интерфейсы", en: "AI interfaces" },
      d: { ru: "Агенты внутри продукта", en: "Agents inside the product" },
      p: { ru: "5 агентов Darvis", en: "5 Darvis agents" },
      link: "#case-ai",
    },
    {
      h: { ru: "Запуск и рост метрик", en: "Launch & metric growth" },
      d: { ru: "Запуск, замер, итерации", en: "Launch, measure, iterate" },
      p: { ru: "×8 подписаний", en: "×8 signatures" },
      link: "#case-docs",
    },
    {
      h: { ru: "Дизайн-ревью и качество", en: "Design review & quality" },
      d: { ru: "Довожу макет до продакшена", en: "Mockup to production" },
      p: { ru: "~40 правок в месяц", en: "~40 fixes a month" },
    },
    {
      h: { ru: "Web, iOS, Android", en: "Web, iOS, Android" },
      d: { ru: "Три платформы, четыре языка", en: "Three platforms, four languages" },
      p: { ru: "Web и мобайл", en: "Web & mobile" },
    },
  ],
  tools: [
    "Figma",
    "Claude",
    "Claude Design",
    "Claude Code",
    "Amplitude",
    "Jira",
    "Confluence",
    "Google Drive",
    "Git",
    "MCP-коннекторы",
    "Скиллы для ИИ",
    "Прототипы в коде",
  ],
};

export const stats: Stats = {
  title: { ru: "Моя эффективность |в цифрах", en: "My effectiveness |in numbers" },
  items: [
    {
      v: "171",
      l: {
        ru: "правка интерфейса — мои задачи дизайн-ревью в Jira с июля 2026",
        en: "UI fixes — my design-review tickets in Jira since July 2026",
      },
    },
    {
      v: "~40",
      l: { ru: "правок в месяц довожу от макета до разработки", en: "fixes a month taken from mockup to development" },
    },
    { v: "60%", l: { ru: "моих правок уже закрыты и в продукте", en: "of my fixes already closed and shipped" } },
    {
      v: "4",
      l: {
        ru: "направления веду параллельно: документы, заявки, проекты, ИИ",
        en: "areas I run in parallel: documents, requests, projects, AI",
      },
    },
  ],
  foot: {
    ru: "Web, iOS и Android · 4 языка интерфейса · данные: Jira, июль–ноябрь 2026",
    en: "Web, iOS and Android · 4 UI languages · data: Jira, Jul–Nov 2026",
  },
};

/** CV button target: the CV file, or an email request when there is none (original `cvLink()`). */
export const cvLink = () => person.cv || `mailto:${person.email}?subject=CV`;

/** Labels of the skills tools toggle on the home page (were inline in the original app.js). */
export const skillsToggle: { showAll: Localized; less: Localized } = {
  showAll: { ru: "Показать все инструменты", en: "Show all tools" },
  less: { ru: "Свернуть", en: "Less" },
};

/*
  Case study «AI agents in the product»: work card and case page content.
  Ported from reference/assets/content.js. Every text has a Russian and an English version.
*/
import img_ai_cl_s1 from "@/assets/ai/cl/s1.jpg";
import img_ai_cl_h1 from "@/assets/ai/cl/h1.jpg";

export const aiProject = {
  slug: "ai",
  type: { ru: "AI · Web и мобайл", en: "AI · Web & mobile" },
  year: "2025–2026",
  title: { ru: "AI-агенты в продукте", en: "AI agents in the product" },
  text: {
    ru: "План, протокол, отчёт и контроль сроков — теперь [[с ИИ прямо в продукте]]",
    en: "Plans, minutes, reports and deadlines — now [[with AI right in the product]]",
  },
  metric: { value: "5", label: { ru: "агентов за одним полем ввода", en: "agents behind one input" } },
  tags: {
    ru: ["ИИ в интерфейсе", "AI-агенты", "Новый подход"],
    en: ["AI in the interface", "AI agents", "New approach"],
  },
  cover2: { ph2: img_ai_cl_s1, ph: img_ai_cl_h1 },
  grad: ["#B7B1F6", "#C2D2FB", "#DCEAFE"],
  style: "aip",
  page: {
    meta: [
      { k: { ru: "Роль", en: "Role" }, v: { ru: "Продуктовый дизайнер", en: "Product Designer" } },
      { k: { ru: "Продукт", en: "Product" }, v: { ru: "B2B SaaS · AI", en: "B2B SaaS · AI" } },
      { k: { ru: "Платформы", en: "Platforms" }, v: { ru: "Web, iOS, Android", en: "Web, iOS, Android" } },
      { k: { ru: "Языки", en: "Languages" }, v: { ru: "RU, KZ, EN, DE", en: "RU, KZ, EN, DE" } },
    ],
    headline: { ru: "Продукт, *с которым говорят*", en: "A product *you talk to*" },
    stand: {
      ru: "Одна фраза вместо форм и меню — дальше работает нужный агент.",
      en: "One phrase instead of forms and menus — the right agent does the rest.",
    },
    summary: [
      { value: "1", label: { ru: "фраза вместо форм и меню", en: "phrase instead of forms and menus" } },
      {
        value: "5",
        label: {
          ru: "агентов за ним: общий, задачи, отчёты, проекты, расходы",
          en: "agents behind it: general, tasks, reports, projects, expenses",
        },
      },
      {
        value: "90%",
        label: {
          ru: "точность маршрутизатора — вопрос сам находит агента",
          en: "router accuracy — the question finds its agent",
        },
      },
      {
        value: "82%",
        label: {
          ru: "людей пишут в общий чат, а не выбирают агента",
          en: "of people write to the shared chat instead of picking an agent",
        },
      },
    ],
    agents: {
      nav: { ru: "Агенты", en: "Agents" },
      title: { ru: "За одним входом — |пять агентов.", en: "Behind one entry — |five agents." },
      items: [
        {
          name: { ru: "Darvis", en: "Darvis" },
          role: { ru: "общий ассистент", en: "general assistant" },
          tone: { ru: ["честный", "собранный", "вежливый"], en: ["honest", "composed", "polite"] },
          core: {
            ru: "Встречи и календарь, люди и оргструктура, файлы и интернет. Профильные вопросы передаёт нужному агенту.",
            en: "Meetings and calendar, people and org structure, files and the web. Specialised questions go to the right agent.",
          },
          trait: {
            ru: "Надёжный диспетчер: быстрые вопросы решает сам, профильные отдаёт нужному агенту. Не уверен — переспросит, но не выдумает.",
            en: "A reliable dispatcher: handles quick questions itself and passes specialised ones to the right agent. If unsure, it asks — it never makes things up.",
          },
          feats: [
            {
              ru: "Переносит одну встречу или всю серию — сначала уточнит",
              en: "Moves one meeting or the whole series — asks first",
            },
            {
              ru: "Находит людей в любом падеже и алфавите: Yerlan = Ерлан",
              en: "Finds people in any case or alphabet: Yerlan = Ерлан",
            },
            { ru: "Пересказывает приложенный PDF или Word", en: "Summarises an attached PDF or Word file" },
          ],
        },
        {
          name: { ru: "Агент задач", en: "Task agent" },
          role: { ru: "задачи и статусы", en: "tasks & status" },
          tone: { ru: ["тактичный", "настойчивый", "краткий"], en: ["tactful", "persistent", "brief"] },
          core: {
            ru: "Задачи, сроки и статусы: создаёт и оценивает задачи, строит план из файла и собирает статусы у коллег.",
            en: "Tasks, deadlines and status: creates and estimates tasks, builds a plan from a file and collects status from colleagues.",
          },
          trait: {
            ru: "Тихий напарник: говорит, только когда важно. Утренняя сводка вместо потока уведомлений и не больше одного push в час.",
            en: "A quiet teammate: speaks only when it matters. A morning digest instead of a stream of alerts, and no more than one push an hour.",
          },
          feats: [
            {
              ru: "Утренняя сводка: что горит и что подготовлено заранее",
              en: "A morning digest: what’s urgent and what’s prepared in advance",
            },
            {
              ru: "Задачи из протокола, заметки или файла — 19 из одного DOCX",
              en: "Tasks from minutes, a note or a file — 19 from one DOCX",
            },
            {
              ru: "Сам спросит статус и эскалирует автору, если исполнитель молчит",
              en: "Asks for status itself and escalates to the author if the assignee is silent",
            },
          ],
        },
        {
          name: { ru: "Агент отчётов", en: "Report agent" },
          role: { ru: "отчёты и дашборды", en: "reports & dashboards" },
          tone: { ru: ["точный", "наглядный", "по делу"], en: ["precise", "visual", "to the point"] },
          core: {
            ru: "Отчёты и AI-дашборды: подключает внешние системы, считает отчёты и рассылает их по расписанию.",
            en: "Reports and AI dashboards: connects external systems, builds reports and sends them on a schedule.",
          },
          trait: {
            ru: "Аналитик: сначала вывод, потом цифры. Инсайты, проблемы и предложения — всегда первым блоком.",
            en: "An analyst: the conclusion first, then the numbers. Insights, problems and suggestions always come first.",
          },
          feats: [
            {
              ru: "Дашборд под вопрос, а не по шаблону",
              en: "A dashboard built for the question, not from a template",
            },
            { ru: "Отчёт по файлу, приложенному в чат", en: "A report from a file attached to the chat" },
            { ru: "Правит дашборд командами в чате", en: "Edits the dashboard via chat commands" },
          ],
        },
        {
          name: { ru: "Агент расходов", en: "Expense agent" },
          role: { ru: "расходы и чеки", en: "expenses & receipts" },
          tone: { ru: ["педантичный", "спокойный", "быстрый"], en: ["meticulous", "calm", "fast"] },
          core: {
            ru: "Расходы и чеки: расход одним сообщением или фото чека, поиск и отчёты в PDF и Excel, доступ по оргструктуре.",
            en: "Expenses and receipts: an expense from one message or a receipt photo, search and PDF/Excel reports, access by org structure.",
          },
          trait: {
            ru: "Аккуратный бухгалтер: минимум вопросов — сохраняет, как только данных хватает. Но дубль или сомнительную сумму не пропустит.",
            en: "A careful accountant: minimum questions — saves as soon as there’s enough data. But it won’t let a duplicate or a doubtful amount through.",
          },
          feats: [
            {
              ru: "Ловит дубли: «совпадают сумма, дата и продавец»",
              en: "Catches duplicates: “same amount, date and seller”",
            },
            {
              ru: "Сомнительную сумму в чеке попросит проверить до учёта",
              en: "Asks to check a doubtful receipt amount before counting it",
            },
            {
              ru: "Показывает эквивалент в тенге и вечернюю сводку",
              en: "Shows the tenge equivalent and an evening digest",
            },
          ],
        },
        {
          name: { ru: "Агент проектов", en: "Project agent" },
          role: { ru: "проекты и риски", en: "projects & risks" },
          tone: { ru: ["проактивный", "трезвый", "деловой"], en: ["proactive", "level-headed", "businesslike"] },
          core: {
            ru: "Проекты, сроки и риски: заводит проект из чата, собирает статусы и считает сдвиги. Свой вход — отдельно от чата Darvis.",
            en: "Projects, deadlines and risks: sets up a project from chat, collects status and works out slips. Its own entry, separate from the Darvis chat.",
          },
          trait: {
            ru: "Проектный менеджер: следит за сроками и пишет первым, если что-то под угрозой. Предлагает варианты, а решает человек.",
            en: "A project manager: watches deadlines and speaks up first when something is at risk. It offers options; a person decides.",
          },
          feats: [
            {
              ru: "Предупреждает о рисках и считает, на сколько уедет срок",
              en: "Warns about risks and works out how far a deadline slips",
            },
            {
              ru: "Проект по образцу похожего — создаёт после подтверждения",
              en: "A project modelled on a similar one — created after you confirm",
            },
            {
              ru: "Помнит диалог и продолжает с того места, где остановились",
              en: "Remembers the conversation and picks up where you left off",
            },
          ],
        },
      ],
    },
    arch: {
      eval: {
        h: { ru: "Как выбирали классификатор", en: "How we picked the classifier" },
        n: { ru: "на размеченных вопросах из продакшена", en: "on labelled production questions" },
        cols: { ru: ["Точность", "Полнота"], en: ["Precision", "Recall"] },
        rows: [
          { m: { ru: "Ключевые слова", en: "Keywords" }, p: 84, r: 76 },
          { m: { ru: "Эмбеддинги", en: "Embeddings" }, p: 62, pl: "58–66", r: 90 },
          { m: "gpt-5.4-mini", p: 80, r: 95 },
          { m: "claude-haiku-4-5", p: 83, r: 95 },
          { m: "gpt-5.4-nano", p: 90, r: 90, win: true },
        ],
        why: {
          ru: "Выбрали nano: единственный кандидат с 90% и по точности, и по полноте — при цене $0,20 за 1M входных токенов.",
          en: "We chose nano: the only candidate at 90% on both precision and recall — at $0.20 per 1M input tokens.",
        },
      },
    },
    econ: {
      nav: { ru: "Экономика", en: "Economics" },
      title: { ru: "Экономика", en: "Economics" },
      lead: {
        ru: "У каждого ответа есть цена, поэтому **ИИ заложен в тариф**, а кредиты списываются по факту — после ответа.",
        en: "Every answer has a price, so **AI is built into the plan**, and credits are charged at actual cost — after the answer.",
      },
    },
    timeline: {
      nav: { ru: "Путь", en: "Timeline" },
      title: { ru: "Путь продукта. |От бота к ИИ в интерфейсе.", en: "Timeline. |From a bot to AI in the interface." },
      items: [
        {
          date: { ru: "Дек 2023", en: "Dec 2023" },
          text: { ru: "Первый бот на Rasa — сценарии без LLM", en: "The first Rasa bot — scripted, no LLM" },
        },
        {
          date: { ru: "Янв 2025", en: "Jan 2025" },
          text: { ru: "ИИ-лимит в токенах вошёл в каждый тариф", en: "A token AI allowance became part of every plan" },
        },
        {
          date: { ru: "Май 2025", en: "May 2025" },
          text: {
            ru: "Проактивный агент задач: дайджесты, эскалации, PDCA",
            en: "A proactive task agent: digests, escalations, PDCA",
          },
        },
        {
          date: { ru: "Ноя 2025", en: "Nov 2025" },
          text: { ru: "MCP: агенты подключаются к данным продукта", en: "MCP: agents connect to product data" },
        },
        {
          date: { ru: "Май 2026", en: "May 2026" },
          text: {
            ru: "Утренний брифинг и итоги дня — каждый день в чате",
            en: "Morning briefing and day summary — in chat every day",
          },
        },
        {
          date: { ru: "Июл 2026", en: "Jul 2026" },
          text: {
            ru: "Карточка уточнений вместо вопросов текстом",
            en: "A clarification card instead of text questions",
          },
        },
        {
          date: { ru: "15 сен 2026", en: "15 Sep 2026" },
          text: { ru: "Новый чат Darvis и замер метрик", en: "New Darvis chat and metrics tracking" },
        },
        {
          date: { ru: "Окт 2026", en: "Oct 2026" },
          text: {
            ru: "Файлы в чате и первый проект из диалога с агентом",
            en: "Files in chat and a first project from a chat with the agent",
          },
        },
      ],
    },
    decisionsTitle: {
      ru: "Пять решений, |которые превратили чат в агентов",
      en: "Five decisions |that turned a chat into agents",
    },
    decisions: [
      {
        title: { ru: "Файлы прямо в чат", en: "Files right in chat" },
        problem: { ru: "Документы разбирали вручную", en: "Documents were read by hand" },
        text: {
          ru: "До 5 файлов в сообщении — агент пересказывает их и собирает задачи",
          en: "Up to 5 files per message — the agent sums them up and builds tasks",
        },
      },
      {
        title: { ru: "ИИ там, где работа", en: "AI where the work is" },
        problem: { ru: "Ассистент жил на отдельном экране", en: "The assistant lived on a separate screen" },
        text: {
          ru: "Поле Darvis и «+» внизу списков задач и заметок",
          en: "A Darvis field and “+” at the bottom of task and note lists",
        },
      },
      {
        title: { ru: "Уточнения карточкой", en: "Clarifications as a card" },
        problem: { ru: "Агент переспрашивал свободным текстом", en: "The agent asked follow-ups in free text" },
        text: {
          ru: "Вопросы с готовыми вариантами: тап вместо набора, «1 из 2», можно пропустить",
          en: "Questions with ready options: tap instead of typing, “1 of 2”, skippable",
        },
      },
      {
        title: { ru: "Агент приходит сам", en: "The agent comes to you" },
        problem: { ru: "Статус задач выясняли вручную", en: "Task status was chased by hand" },
        text: {
          ru: "План на день, красная зона дедлайна и эскалация с готовыми действиями",
          en: "A daily plan, a deadline red zone and an escalation with ready actions",
        },
      },
      {
        title: { ru: "Первый проект из чата", en: "First project from chat" },
        problem: { ru: "После регистрации — пустая страница", en: "A blank page after sign-up" },
        text: {
          ru: "Интро из 4 сцен и первый вопрос агента: проект собирается одним сообщением",
          en: "A 4-scene intro and the agent’s first question: a project is built from one message",
        },
      },
    ],
    integrations: {
      items: [
        {
          t: { ru: "Задачи и проекты", en: "Tasks & projects" },
          d: {
            ru: "создание и изменение задач, сводки и брифинги",
            en: "creating and editing tasks, digests and briefings",
          },
        },
        {
          t: { ru: "Встречи и календарь", en: "Meetings & calendar" },
          d: {
            ru: "создание, перенос и отмена встреч из чата",
            en: "creating, moving and cancelling meetings from chat",
          },
        },
        {
          t: { ru: "Заметки и протоколы", en: "Notes & minutes" },
          d: { ru: "протокол встречи и задачи из транскрипции", en: "meeting minutes and tasks from a transcript" },
        },
        {
          t: { ru: "Файлы в чате", en: "Files in chat" },
          d: {
            ru: "PDF, DOCX, XLSX до 25 МБ, до 5 файлов за раз",
            en: "PDF, DOCX, XLSX up to 25 MB, up to 5 files at once",
          },
        },
        { t: "Google Meet", d: { ru: "встречи", en: "meetings" } },
        { t: "Gmail", d: { ru: "почта", en: "mail" } },
        { t: "Google Sheets", d: { ru: "отчёты через агента отчётов", en: "reports via the report agent" } },
      ],
    },
    resultsBig: { ru: "Один вход. |Люди просто пишут Darvis.", en: "One entry. |People just write to Darvis." },
    results: [
      {
        value: "90%",
        label: {
          ru: "точность и полнота маршрутизатора — лучший из 5 кандидатов",
          en: "router precision and recall — best of 5 candidates",
        },
      },
      {
        value: "91%",
        label: {
          ru: "уточнений остаются у агента, который начал диалог",
          en: "of follow-ups stay with the agent that started",
        },
      },
      {
        value: "19",
        label: { ru: "задач агент создал из одного DOCX за раз", en: "tasks the agent created from one DOCX at once" },
      },
      {
        value: "×1,7",
        label: {
          ru: "больше сообщений в неделю: пик октября к первой неделе нового чата",
          en: "more weekly messages: the October peak vs the new chat’s first week",
        },
      },
      {
        value: "~8",
        label: {
          ru: "сообщений в среднем на каждого, кто пишет Darvis",
          en: "messages on average per person who writes to Darvis",
        },
      },
      {
        value: "1",
        label: {
          ru: "сообщение в чате — и первый проект создан",
          en: "chat message — and the first project is created",
        },
      },
    ],
    resultsSrc: {
      ru: "Данные: продуктовая аналитика Darlean, 15.09–17.11.2026",
      en: "Data: Darlean product analytics, 15 Sep – 17 Nov 2026",
    },
  },
};

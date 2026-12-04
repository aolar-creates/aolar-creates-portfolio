/*
  Copy of the AI case landing (/[lang]/cases/ai) that the original kept inline
  in renderAiLanding(): section titles, leads, demo scenarios, captions.
  Data that comes from the case content (results, decisions, agents, …) lives in ./ai.ts.
  Titles use "first |second" → "first <span>second</span>".
*/
import type { AiLandingCopy } from "@/types/ai-landing";
import img_old_home_2 from "@/assets/ai/cl/old-home-2.jpg";
import img_old_home_4 from "@/assets/ai/cl/old-home-4.jpg";
import img_widget_web from "@/assets/ai/cl/widget-web.jpg";
import img_s1 from "@/assets/ai/cl/s1.jpg";
import img_s2 from "@/assets/ai/cl/s2.jpg";
import img_s3 from "@/assets/ai/cl/s3.jpg";
import img_s4 from "@/assets/ai/cl/s4.jpg";
import img_s5 from "@/assets/ai/cl/s5.jpg";
import img_s6 from "@/assets/ai/cl/s6.jpg";
import img_h5 from "@/assets/ai/cl/h5.jpg";

export const aiLanding: AiLandingCopy = {
  toc: {
    quick: { ru: "Направление", en: "Direction" },
    routing: { ru: "Роутинг", en: "Routing" },
    back: { ru: "Назад", en: "Back" },
  },
  hero: {
    chat: { ru: "Новый чат", en: "New chat" },
    general: { ru: "Общий ассистент", en: "General assistant" },
    hello: { ru: "Доброе утро!", en: "Good morning!" },
    helloAsk: { ru: "Чем помочь?", en: "How can I help?" },
    day: { ru: "4 встречи · 4 задачи на сегодня", en: "4 meetings · 4 tasks today" },
    placeholder: { ru: "Спросите Darvis…", en: "Ask Darvis…" },
  },
  quick: {
    pill: { ru: "Направление", en: "Direction" },
    title: { ru: "Одно поле. |Любая задача — за секунды.", en: "One field. |Anything in seconds." },
    lead: {
      ru: "Рабочие продукты годами строились на формах и меню. Теперь в Darlean одно поле: пишешь так, как сказал бы коллеге, — Darvis сам выбирает агента и заполняет детали.",
      en: "Work software was built on forms and menus for years. Now Darlean has one field: write it the way you’d tell a colleague — Darvis picks the agent and fills in the details.",
    },
    scenarios: {
      ru: [
        {
          tab: "Проект",
          say: "Заведи проект «Ремонт офиса» к марту",
          ag: "Агент проектов",
          f: [
            ["folder", "Проект", "Ремонт офиса"],
            ["cal", "Срок", "до марта"],
            ["list", "Внутри", "этапы и первые задачи"],
            ["users", "Команда", "приглашена"],
          ],
          btn: "Открыть проект",
        },
        {
          tab: "Задача",
          say: "Поставь Анне задачу подготовить смету до пятницы",
          ag: "Агент задач",
          f: [
            ["list", "Задача", "Подготовить смету"],
            ["users", "Исполнитель", "Анна"],
            ["cal", "Срок", "пятница"],
            ["spark", "Поля", "заполнены по названию"],
          ],
          btn: "Создать задачу",
        },
        {
          tab: "Задачи из файла",
          say: "Сделай задачи из плана работ",
          file: "План работ.docx",
          ag: "Агент задач",
          f: [
            ["doc", "Файл", "План работ.docx"],
            ["list", "Найдено", "19 задач"],
            ["users", "Исполнители", "из документа"],
            ["cal", "Сроки", "из документа"],
          ],
          btn: "Создать все",
        },
        {
          tab: "Встреча",
          say: "Перенеси нашу еженедельную на 16:00",
          ag: "Darvis",
          f: [
            ["cal", "Встреча", "Еженедельная · среда"],
            ["route", "Время", "15:00 → 16:00"],
            ["spark", "Уточнение", "одну или всю серию?"],
          ],
          btn: "Только эту",
        },
        {
          tab: "Отчёт",
          say: "Собери отчёт по продажам за неделю",
          ag: "Агент отчётов",
          f: [
            ["chart", "Дашборд", "продажи за неделю"],
            ["spark", "Первым блоком", "инсайты, проблемы, предложения"],
            ["cal", "Рассылка", "по расписанию"],
          ],
          btn: "Открыть дашборд",
        },
        {
          tab: "Документ",
          say: "Перескажи договор с подрядчиком",
          file: "Договор.pdf",
          ag: "Darvis",
          f: [
            ["doc", "Документ", "Договор.pdf"],
            ["list", "Пересказ", "главное из документа"],
            ["ok", "Формат", "PDF или Word"],
          ],
          btn: "Открыть пересказ",
        },
        {
          tab: "Файлы",
          say: "Перескажи договор и сравни со сметой",
          file: ["Договор.pdf", "Смета.xlsx", "ТЗ.docx"],
          ag: "Darvis",
          f: [
            ["doc", "Файлы", "3 вложения: PDF, XLSX, DOCX"],
            ["list", "Пересказ", "главное из договора"],
            ["chart", "Сравнение", "договор и смета рядом"],
            ["ok", "Формат", "до 5 файлов по 25 МБ"],
          ],
          btn: "Открыть пересказ",
        },
        {
          tab: "Расход",
          say: "Оформи расход на такси по чеку",
          file: "Чек.jpg",
          ag: "Агент расходов",
          f: [
            ["coin", "Расход", "такси"],
            ["doc", "Источник", "фото чека"],
            ["ok", "Проверка", "дубли и сомнительная сумма"],
          ],
          btn: "Сохранить",
        },
      ],
      en: [
        {
          tab: "Project",
          say: "Set up an “Office renovation” project by March",
          ag: "Projects agent",
          f: [
            ["folder", "Project", "Office renovation"],
            ["cal", "Due", "by March"],
            ["list", "Inside", "stages and first tasks"],
            ["users", "Team", "invited"],
          ],
          btn: "Open project",
        },
        {
          tab: "Task",
          say: "Ask Anna to prepare the estimate by Friday",
          ag: "Tasks agent",
          f: [
            ["list", "Task", "Prepare the estimate"],
            ["users", "Assignee", "Anna"],
            ["cal", "Due", "Friday"],
            ["spark", "Fields", "filled from the title"],
          ],
          btn: "Create task",
        },
        {
          tab: "Tasks from a file",
          say: "Make tasks from the work plan",
          file: "Work plan.docx",
          ag: "Tasks agent",
          f: [
            ["doc", "File", "Work plan.docx"],
            ["list", "Found", "19 tasks"],
            ["users", "Owners", "from the document"],
            ["cal", "Due dates", "from the document"],
          ],
          btn: "Create all",
        },
        {
          tab: "Meeting",
          say: "Move our weekly to 4 PM",
          ag: "Darvis",
          f: [
            ["cal", "Meeting", "Weekly · Wednesday"],
            ["route", "Time", "3:00 → 4:00 PM"],
            ["spark", "Clarify", "just this one or the series?"],
          ],
          btn: "Just this one",
        },
        {
          tab: "Report",
          say: "Build a sales report for the week",
          ag: "Reports agent",
          f: [
            ["chart", "Dashboard", "weekly sales"],
            ["spark", "First block", "insights, issues, suggestions"],
            ["cal", "Delivery", "on a schedule"],
          ],
          btn: "Open dashboard",
        },
        {
          tab: "Document",
          say: "Summarise the contractor agreement",
          file: "Agreement.pdf",
          ag: "Darvis",
          f: [
            ["doc", "Document", "Agreement.pdf"],
            ["list", "Summary", "the key points"],
            ["ok", "Format", "PDF or Word"],
          ],
          btn: "Open summary",
        },
        {
          tab: "Files",
          say: "Summarise the contract and compare it with the estimate",
          file: ["Contract.pdf", "Estimate.xlsx", "Brief.docx"],
          ag: "Darvis",
          f: [
            ["doc", "Files", "3 attachments: PDF, XLSX, DOCX"],
            ["list", "Summary", "the key points of the contract"],
            ["chart", "Compare", "contract and estimate side by side"],
            ["ok", "Format", "up to 5 files, 25 MB each"],
          ],
          btn: "Open summary",
        },
        {
          tab: "Expense",
          say: "File a taxi expense from the receipt",
          file: "Receipt.jpg",
          ag: "Expenses agent",
          f: [
            ["coin", "Expense", "taxi"],
            ["doc", "Source", "receipt photo"],
            ["ok", "Check", "duplicates and odd amounts"],
          ],
          btn: "Save",
        },
      ],
    },
    share: {
      ru: "пользовательских сценариев к 2028 году переедет из привычных приложений в агентные интерфейсы",
      en: "of user experiences will move from native apps to agentic front ends by 2028",
    },
    growth: {
      ru: "корпоративных приложений с ИИ-агентами под задачи: 2025 → конец 2026",
      en: "of enterprise apps with task-specific AI agents: 2025 → end of 2026",
    },
    source: {
      ru: "Продукты по всему миру перестраиваются под разговор · Gartner, 2025",
      en: "Products everywhere are being rebuilt around conversation · Gartner, 2025",
    },
  },
  before: {
    pill: { ru: "Было", en: "Before" },
    title: { ru: "Старая главная. |Что в ней не работало.", en: "The old home. |What didn’t work." },
    altPrefix: { ru: "Старая главная: ", en: "Old home: " },
    shots: [
      { src: img_old_home_2, title: { ru: "Главная с Darvis", en: "Home with Darvis" } },
      { src: img_old_home_4, title: { ru: "Виджеты и AI Secretary", en: "Widgets and AI Secretary" } },
    ],
    problems: {
      ru: [
        [
          "Пустой вопрос вместо дня",
          "Экран начинается с «How can I help you?»: человек сам придумывает запрос, а что важно сегодня — не видно.",
        ],
        [
          "Всё одного веса",
          "Срочное, ответ агенту и уведомления — одинаковые карточки. Остальные 15 спрятаны за «Swipe down to see all».",
        ],
        [
          "Модули в карусели",
          "Календарь и другие модули листаются стопкой карточек: на экране один модуль, связи между ними нет.",
        ],
        [
          "Кнопки поверх контента",
          "При прокрутке плавающий «+» и точки пагинации ложатся на карточки, а в каждом виджете ещё свой «+».",
        ],
        ["Два входа в ИИ", "Кнопка ИИ в таббаре и приветствие Darvis сверху — непонятно, где с ним говорить."],
        ["Смешанный UI", "Английский интерфейс с русским контентом, а размытая сфера Darvis занимает пол-экрана."],
      ],
      en: [
        [
          "An empty question instead of a day",
          "The screen opens with “How can I help you?”: people have to invent a request, and what matters today is not visible.",
        ],
        [
          "Everything weighs the same",
          "Urgent items, agent replies and alerts are identical cards. The other 15 hide behind “Swipe down to see all”.",
        ],
        [
          "Modules in a carousel",
          "Calendar and other modules flip as a stack of cards: one module on screen, no links between them.",
        ],
        [
          "Buttons over content",
          "On scroll the floating “+” and page dots sit on top of cards, and every widget has its own “+” too.",
        ],
        [
          "Two ways into AI",
          "An AI button in the tab bar and Darvis’ greeting on top — it’s unclear where to talk to it.",
        ],
        ["Mixed UI", "An English UI with Russian content, and a blurred Darvis sphere taking half the screen."],
      ],
    },
    web: {
      kicker: { ru: "Веб", en: "Web" },
      title: { ru: "Виджет Darvis на главной в вебе", en: "The Darvis widget on the web home" },
      text: {
        ru: "Darvis — один из виджетов настраиваемой главной: рядом календарь, мониторинг заявок и заметки. Внутри — поле запроса с голосовым вводом и карточки агентов.",
        en: "Darvis is one of the widgets on a customizable home, next to the calendar, request monitoring and notes. Inside: a request field with voice input and agent cards.",
      },
      alt: { ru: "Веб-главная Darlean с виджетом Darvis", en: "Darlean web home with the Darvis widget" },
      src: img_widget_web,
    },
  },
  concept: {
    pill: { ru: "Концепт", en: "Concept" },
    title: {
      ru: "Онбординг. |Минута до первого собранного дня.",
      en: "Onboarding. |A minute to the first assembled day.",
    },
    badge: { ru: "Концепт · выбран после UX-тестирования", en: "Concept · chosen after UX testing" },
    lead: {
      ru: "Знакомство в чате с Darvis: роль и что важно утром — и по этим ответам Darvis строит главную. Подход сверили с онбордингом Superhuman, Motion, Copilot и ChatGPT.",
      en: "An intro chat with Darvis: your role and what matters in the morning — and Darvis builds the home from those answers. We checked the approach against Superhuman, Motion, Copilot and ChatGPT onboarding.",
    },
    principles: {
      ru: [
        ["Сначала польза", "Почту и календарь просим после знакомства, пока интерес на пике."],
        ["Главная под человека", "Роль и предпочтения сразу перестраивают главную."],
        ["Три вопроса", "В чате с Darvis: быстрые ответы или поле, чтобы написать своё."],
        ["Доверие встроено", "Darvis видит только то, к чему есть доступ, и действует после «Да»."],
      ],
      en: [
        ["Value first", "We ask for mail and calendar after the intro, while interest peaks."],
        ["A home built for the person", "Role and preferences rebuild the home right away."],
        ["Three questions", "In a chat with Darvis: quick replies and a field to type your own."],
        ["Trust built in", "Darvis sees only what it has access to and acts after a “Yes”."],
      ],
    },
    flowTitle: { ru: "Флоу: от знакомства до тихого режима", en: "Flow: from the intro to quiet mode" },
    flow: {
      ru: [
        ["s1", "Роль", "«Кто вы в компании?» — быстрый ответ или своё"],
        ["s2", "Что важнее утром", "Решения, пульс компании, мой день — до двух ответов"],
        ["s3", "Бриф", "Во сколько прислать утренний бриф"],
        ["s4", "Доступ", "Почта и календарь — после пользы, ничего без вас"],
        ["s5", "Сборка дня", "Darvis показывает, что нашёл в каждом источнике"],
        ["s6", "Готово", "Первый бриф — завтра утром"],
        ["h5", "Тихий режим до утра", "Срочное — сразу, остальное — в утренний бриф"],
      ],
      en: [
        ["s1", "Role", "“Who are you in the company?” — a quick reply or your own"],
        ["s2", "Morning focus", "Decisions, company pulse, my day — up to two answers"],
        ["s3", "Brief", "When to send the morning brief"],
        ["s4", "Access", "Mail and calendar — after the value, nothing without you"],
        ["s5", "Assembling", "Darvis shows what it found in each source"],
        ["s6", "Done", "The first brief arrives tomorrow morning"],
        ["h5", "Quiet mode till morning", "Urgent things right away, the rest in the morning brief"],
      ],
    },
    images: { s1: img_s1, s2: img_s2, s3: img_s3, s4: img_s4, s5: img_s5, s6: img_s6, h5: img_h5 },
  },
  anatomy: {
    pill: { ru: "Главная", en: "Home" },
    title: { ru: "Анатомия главной", en: "Anatomy of the home" },
    lead: {
      ru: "Один день в прототипе — по шагам. Сверху всегда итог дня, ниже — барабан дел: Darvis раскрывает то, что важно сейчас, и сворачивает сделанное.",
      en: "One day in the prototype, step by step. The day’s summary on top, a drum of tasks below: Darvis expands what matters now and folds away what’s done.",
    },
    videoLabel: {
      ru: "Прототип главной Darvis: один день руководителя",
      en: "Darvis home prototype: one executive day",
    },
    callouts: {
      ru: [
        [
          0,
          "l",
          0.5,
          0.115,
          "Заголовок и подсказка",
          "Итог дня одной фразой и совет Darvis: «есть 15 минут — выпейте кофе, я напомню о договоре».",
        ],
        [
          2.9,
          "r",
          0.5,
          0.575,
          "Барабан раскрывается",
          "«Ещё 2 дела» — и видна вся лента дня. «Свернуть» — снова только главное.",
        ],
        [
          6.1,
          "l",
          0.5,
          0.32,
          "Детали встречи",
          "Время, место, участники и Meet в одном листе. Вопросы к встрече Darvis уже собрал из переписки.",
        ],
        [
          12.4,
          "r",
          0.5,
          0.645,
          "Реплика Darvis",
          "Под лентой — одна фраза о главном сейчас: «Помимо плана ждут два письма».",
        ],
        [15.2, "l", 0.22, 0.365, "Подпись по Face ID", "Прямо с главной, без поиска документа."],
        [
          19.8,
          "r",
          0.5,
          0.2,
          "Дело закрыто — экран обновился",
          "Меняется не только строка в списке.",
          [
            [0.11, "Заголовок", "«День под контролем» → «День идёт ровно»"],
            [0.16, "Описание", "«Самое важное почти позади»"],
            [0.255, "Счётчик", "«1 из 4», готовое свернулось"],
            [0.745, "Реплика", "«Договор подписан — Марат уже отправил его»"],
          ],
        ],
        [
          27.3,
          "l",
          0.5,
          0.2,
          "Ближе к вечеру",
          "С каждым закрытым делом фразы короче.",
          [
            [0.11, "Заголовок", "«Полдня позади» → «День почти закрыт»"],
            [0.16, "Описание", "«Последний шаг — и вечер свободен»"],
            [0.565, "Реплика", "«Отчёт ушёл Асель. Остался один звонок»"],
          ],
        ],
        [
          30.6,
          "r",
          0.5,
          0.1,
          "Если останется время",
          "Из 13 писем за ночь важны два. Остальные 11 — рассылки, их можно не читать.",
        ],
        [
          33.5,
          "l",
          0.3,
          0.4,
          "В день — одним нажатием",
          "Darvis сам нашёл свободное окно.",
          [
            [0.265, "Реплика", "«Черновик ответа Гульнаре готов»"],
            [0.545, "В 13:00", "письмо встало в план дня"],
          ],
        ],
      ],
      en: [
        [
          0,
          "l",
          0.5,
          0.115,
          "Headline and hint",
          "The day in one phrase plus a Darvis tip: “you have 15 minutes — grab a coffee, I’ll remind you about the contract”.",
        ],
        [2.9, "r", 0.5, 0.575, "The drum unfolds", "“2 more” shows the whole day. “Collapse” keeps only what matters."],
        [
          6.1,
          "l",
          0.5,
          0.32,
          "Meeting details",
          "Time, place, people and Meet in one sheet. Darvis has already collected questions from the thread.",
        ],
        [
          12.4,
          "r",
          0.5,
          0.645,
          "Darvis line",
          "Under the list — one phrase about what matters now: “Two emails are waiting beyond the plan”.",
        ],
        [15.2, "l", 0.22, 0.365, "Sign with Face ID", "Right from the home, no hunting for the document."],
        [
          19.8,
          "r",
          0.5,
          0.2,
          "Task done — the screen updates",
          "Not just the row in the list changes.",
          [
            [0.11, "Headline", "“Day under control” → “Day is going smoothly”"],
            [0.16, "Subtitle", "“The most important part is almost behind”"],
            [0.255, "Counter", "“1 of 4”, done items fold away"],
            [0.745, "Darvis line", "“Contract signed — Marat has already sent it”"],
          ],
        ],
        [
          27.3,
          "l",
          0.5,
          0.2,
          "Towards evening",
          "Each closed task makes the phrases shorter.",
          [
            [0.11, "Headline", "“Half the day behind” → “Day almost closed”"],
            [0.16, "Subtitle", "“Last step — and the evening is free”"],
            [0.565, "Darvis line", "“Report sent. One call left”"],
          ],
        ],
        [
          30.6,
          "r",
          0.5,
          0.1,
          "If there’s time",
          "Of 13 overnight emails, two matter. The other 11 are newsletters — skip them.",
        ],
        [
          33.5,
          "l",
          0.3,
          0.4,
          "Into the day in one tap",
          "Darvis found a free slot itself.",
          [
            [0.265, "Darvis line", "“The reply draft is ready”"],
            [0.545, "At 13:00", "the email is now in the plan"],
          ],
        ],
      ],
    },
    quote: {
      before: { ru: "Я хочу ", en: "I want to " },
      mark: { ru: "управлять системой", en: "run the system" },
      after: { ru: ", а не система — мной.", en: ", not have the system run me." },
      caption: { ru: "Участник UX-теста главной", en: "Home-page UX test participant" },
    },
    uxKicker: { ru: "UX-тесты и A/B", en: "UX tests & A/B" },
    uxTitle: { ru: "Что я узнала", en: "What I learned" },
    uxList: {
      ru: [
        ["Люди думают днём, а не списком", "Поэтому главная — шкала времени: что когда и сколько свободно."],
        [
          "Стопка виджетов не читается",
          "Сверху один вывод с действием и причиной. Остальное — по запросу, а не по умолчанию.",
        ],
        ["Подсказка без причины — шум", "Каждая карточка объясняет, почему она здесь. Нет повода — нет карточки."],
        ["Одна главная не подходит всем", "Исполнителю — следующий шаг, лиду — блокеры, руководителю — решение."],
      ],
      en: [
        ["People think in a day, not a list", "So the home is a timeline: what, when and how much time is free."],
        [
          "A widget stack doesn’t read",
          "One takeaway on top, with an action and a reason. The rest on request, not by default.",
        ],
        ["A hint without a reason is noise", "Every card says why it’s there. No reason — no card."],
        [
          "One home doesn’t fit every role",
          "A member gets the next step, a lead gets blockers, a head gets a decision.",
        ],
      ],
    },
  },
  timeline: {
    today: { ru: "Сегодня", en: "Today" },
    range: { ru: "Декабрь 2023 — октябрь 2026", en: "December 2023 — October 2026" },
    views: {
      ru: ["День", "Неделя", "Месяц", "Год"],
      en: ["Day", "Week", "Month", "Year"],
    },
  },
  results: {
    shared: { ru: "пишут в общий чат Darvis", en: "write to the shared Darvis chat" },
    picked: { ru: "выбирают агента сами", en: "pick an agent themselves" },
  },
  bench: { lead: { ru: "Сравнили пять подходов к маршрутизации", en: "We compared five routing approaches" } },
  agents: {
    lead: {
      ru: "Человек не выбирает агента — пишет Darvis, а маршрутизатор сам отдаёт вопрос нужному. У каждого агента своя зона и свой характер.",
      en: "People don’t pick an agent — they write to Darvis, and the router hands the question to the right one. Each agent has its own area and character.",
    },
    character: { ru: "Характер", en: "Character" },
  },
  marquee: {
    title: { ru: "Агенты работают с", en: "Agents work with" },
    extra: {
      ru: [
        ["Jira", "задачи и проекты"],
        ["Confluence", "страницы и базы знаний"],
        ["Битрикс24", "сделки и CRM"],
        ["HubSpot", "сделки и воронка"],
        ["Google Таблицы и Диск", "файлы и таблицы"],
        ["Gmail", "письма в отчётах"],
        ["Любая система с API", "агент сам готовит подключение"],
      ],
      en: [
        ["Jira", "tasks and projects"],
        ["Confluence", "pages and knowledge"],
        ["Bitrix24", "deals and CRM"],
        ["HubSpot", "deals and pipeline"],
        ["Google Sheets & Drive", "files and sheets"],
        ["Gmail", "emails in reports"],
        ["Any system with an API", "the agent builds the connection"],
      ],
    },
    short: {
      ru: {
        "Задачи и проекты": "задачи, сводки, брифинги",
        "Встречи и календарь": "создать, перенести, отменить",
        "Заметки и протоколы": "протокол и задачи из записи",
        "Файлы в чате": "PDF, DOCX, XLSX до 25 МБ",
        "Любая система с API": "агент сам подключит",
      },
      en: {
        "Tasks & projects": "tasks, digests, briefings",
        "Meetings & calendar": "create, move, cancel",
        "Notes & minutes": "minutes and tasks from a recording",
        "Files in chat": "PDF, DOCX, XLSX up to 25 MB",
        "Any system with an API": "the agent connects it",
      },
    },
  },
  router: {
    pill: { ru: "Маршрутизатор", en: "Router" },
    title: { ru: "Один вход. |Нужный агент — за секунду.", en: "One entry. |The right agent in a second." },
    text: {
      ru: "Человек пишет в одно поле — лёгкая модель сама выбирает агента. Если агент недоступен, честно отвечает Darvis.",
      en: "A person writes in one field — a light model picks the agent. If an agent is down, Darvis answers honestly.",
    },
    stats: {
      ru: [
        ["~1 с", "выбор агента"],
        ["90%", "точность"],
        ["91%", "уточнений у того же агента"],
      ],
      en: [
        ["~1 s", "to pick an agent"],
        ["90%", "accuracy"],
        ["91%", "follow-ups stay"],
      ],
    },
    examples: {
      ru: [
        [1, "Сделай задачи из плана работ", "Нашёл 19 задач в файле — с исполнителями и сроками. Создаю?"],
        [2, "Сравни сентябрь и октябрь", "Собрал дашборд: сверху инсайты, ниже два среза рядом."],
        [3, "Вчера потратил 5 000 ₸ на такси", "Сохранил расход — без чека. Дублей нет."],
      ],
      en: [
        [1, "Make tasks from the work plan", "Found 19 tasks in the file — with owners and due dates. Create them?"],
        [2, "Compare September and October", "Built a dashboard: insights on top, two slices side by side."],
        [3, "Spent 5,000 ₸ on a taxi yesterday", "Saved the expense — no receipt. No duplicates."],
      ],
    },
  },
  econ: {
    questions: {
      ru: [
        "Сколько ИИ в тарифе?",
        "А если лимит закончился?",
        "Когда списываем?",
        "А если списание не прошло?",
        "Почему не свой GPU?",
      ],
      en: [
        "How much AI is in a plan?",
        "What if the allowance runs out?",
        "When do we charge?",
        "What if the charge fails?",
        "Why not our own GPU?",
      ],
    },
    rows: {
      ru: [
        ["ИИ-лимит в тарифе", "×150", "Pro: ×150 к бесплатному, Basic: ×50", "Токены входят в каждый тариф"],
        ["Пакет запросов", "до −36%", "крупный пакет дешевле за запрос", "Когда лимит закончился"],
        ["Списание", "после ответа", "цена известна только после ответа", "Кредиты — по факту"],
        ["Сбой списания", "1 ч", "надёжная очередь с повторами", "Ответ человеку уже пришёл"],
        ["Свой GPU vs API", "×62–93", "расшифровка на своей видеокарте дороже", "Остались на API"],
      ],
      en: [
        ["AI allowance in plan", "×150", "Pro: ×150 vs free, Basic: ×50", "Tokens come with every plan"],
        ["Request pack", "up to −36%", "the largest pack is cheaper per request", "When the allowance runs out"],
        ["Charging", "after answer", "the price is known only after the answer", "Credits at actual cost"],
        ["Failed charge", "1 h", "a durable retry queue", "The person already has the answer"],
        ["Own GPU vs API", "×62–93", "transcription on our own GPU is pricier", "We stayed on the API"],
      ],
    },
  },
  take: {
    pill: { ru: "Вывод", en: "Takeaway" },
    title: {
      ru: "ИИ — не ещё одна кнопка. |Это способ убрать рутину из интерфейса.",
      en: "AI is not one more button. |It’s a way to take routine out of the interface.",
    },
    principles: {
      ru: [
        ["Один вход", "82% людей и так пишут в общий чат. Поэтому вход один — вопрос сам уходит нужному агенту."],
        [
          "ИИ внутри работы",
          "Darvis живёт в задачах, заметках и на главной. Уточняет карточкой, а не встречным вопросом.",
        ],
        ["Решает человек", "Человек ставит цель и принимает решения. Агенты приходят с планом и делают остальное."],
      ],
      en: [
        [
          "One entry",
          "82% of people already write to the shared chat. So there is one entry — the question finds the right agent.",
        ],
        [
          "AI inside the work",
          "Darvis lives in tasks, notes and on the home screen. It clarifies with a card, not a counter-question.",
        ],
        ["People decide", "People set the goal and make decisions. Agents come with a plan and do the rest."],
      ],
    },
    next: {
      ru: "Дальше — больше проактивности там, где человек уже работает.",
      en: "Next — more proactivity where people already work.",
    },
  },
};

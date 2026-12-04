/*
  Case study «Project management»: work card and case page content.
  Ported from reference/assets/content.js. Every text has a Russian and an English version.
*/
import type { CaseProject } from "@/types/case";
import img_cases_projects_task_web from "@/assets/cases/projects/task-web.jpg";
import img_cases_projects_phone_swipe from "@/assets/cases/projects/phone-swipe.jpg";

export const projectsProject = {
  slug: "projects",
  type: { ru: "Web и мобайл", en: "Web & mobile" },
  year: "2024–2026",
  title: { ru: "Управление проектами", en: "Project management" },
  text: {
    ru: "Проекты под команду: три типа, дорожная карта, цели, загрузка и свои поля",
    en: "Projects that fit the team: three types, a roadmap, goals, workload and custom fields",
  },
  metric: {
    value: "×3",
    label: { ru: "чаще быстрые фильтры, чем панель фильтров", en: "more quick filters than the filter panel" },
  },
  tags: { ru: ["Дорожная карта", "Цели и KPI", "Кастомные поля"], en: ["Roadmap", "Goals & KPIs", "Custom fields"] },
  cover2: { web: img_cases_projects_task_web, ph: img_cases_projects_phone_swipe },
  grad: ["#C6DDFB", "#D6E6FC", "#EFF5FD"],
  style: "pm",
  page: {
    meta: [
      { k: { ru: "Роль", en: "Role" }, v: { ru: "Продуктовый дизайнер", en: "Product Designer" } },
      { k: { ru: "Продукт", en: "Product" }, v: { ru: "B2B SaaS", en: "B2B SaaS" } },
      { k: { ru: "Платформы", en: "Platforms" }, v: { ru: "Web, iOS, Android", en: "Web, iOS, Android" } },
      { k: { ru: "Модули", en: "Modules" }, v: { ru: "Проекты, Задачи", en: "Projects, Tasks" } },
    ],
    headline: {
      ru: "Проекты и задачи — вся команда *на одной карте*",
      en: "Projects & tasks — the whole team *on one map*",
    },
    stand: {
      ru: "Модуль, который растёт с компанией — от списка дел до спринтов. Теперь 64% новых задач создают в проектах.",
      en: "A module that grows with the company — from a to-do list to sprints. Now 64% of new tasks are created in projects.",
    },
    summary: [
      {
        value: "64%",
        label: { ru: "новых задач создают внутри проектов", en: "of new tasks are created inside projects" },
      },
      {
        value: "×3",
        label: { ru: "чаще быстрые срезы, чем панель фильтров", en: "more quick slices than the filter panel" },
      },
      { value: "№1", label: { ru: "вид проекта — дорожная карта", en: "project view — the roadmap" } },
      { value: "8/8", label: { ru: "запросов клиентов уже в продукте", en: "client requests already shipped" } },
    ],
    sections: [
      {
        nav: { ru: "Контекст", en: "Context" },
        title: { ru: "Контекст", en: "Context" },
        line: [
          {
            ru: "{logo} — платформа для управления бизнесом в Казахстане: задачи, заявки, HR и документы.",
            en: "{logo} — a business management platform in Kazakhstan: tasks, requests, HR and documents.",
          },
          {
            ru: "**Проекты и задачи** — модуль, где команда ставит задачи и доводит их до конца: от личного списка до дорожной карты и спринтов.",
            en: "**Projects & tasks** — the module where a team sets tasks and sees them through: from a personal list to a roadmap and sprints.",
          },
        ],
        text: {
          ru: "Проекты и задачи — модуль Darlean для личных дел и командных проектов.",
          en: "Projects & tasks is the Darlean module for personal to-dos and team projects.",
        },
      },
      {
        nav: { ru: "Задача", en: "Problem" },
        title: { ru: "Три боли |до проекта в Darlean.", en: "Three pains |before a project in Darlean." },
        pains: [
          {
            v: "apps",
            h: { ru: "Работа в трёх местах", en: "Work in three places" },
            d: {
              ru: "Задачи жили в WhatsApp, Zoom и Excel — нет одного места, где поставить задачу и увидеть срок.",
              en: "Tasks lived in WhatsApp, Zoom and Excel — no single place to set a task and see its deadline.",
            },
          },
          {
            v: "ask",
            h: { ru: "Контроль переспросом", en: "Tracking by asking" },
            d: {
              ru: "Понять, сделана ли задача, можно было только написав исполнителю.",
              en: "The only way to know if a task was done was to message the assignee.",
            },
          },
          {
            v: "size",
            h: { ru: "Один размер на всех", en: "One size for all" },
            d: {
              ru: "Личный список и спринты IT-команды получали один и тот же набор разделов.",
              en: "A personal list and an IT team’s sprints got the same set of sections.",
            },
          },
        ],
        duo: [
          {
            ru: "Команды вели работу в WhatsApp, Zoom и Excel: **нет одного места**, где поставить задачу, увидеть сроки и проверить, что её сделали.",
            en: "Teams ran work in WhatsApp, Zoom and Excel: **there was no single place** to set a task, see deadlines and check it got done.",
          },
          {
            ru: "Нужен был **проект, который растёт вместе с командой**: от простой доски до дорожной карты, целей и спринтов — и задачи, которые приходят сами из встреч, заметок и чата.",
            en: "We needed **a project that grows with the team**: from a simple board to a roadmap, goals and sprints — with tasks that arrive on their own from meetings, notes and chat.",
          },
        ],
        text: {
          ru: "Команды вели работу в мессенджерах и таблицах. Нужен был проект, который растёт вместе с командой.",
          en: "Teams ran work in messengers and spreadsheets. We needed a project that grows with the team.",
        },
      },
    ],
    research: {
      nav: { ru: "Инсайты", en: "Insights" },
      title: { ru: "Инсайты, |которые стали решениями.", en: "Insights |that became decisions." },
      ins: [
        {
          v: "≤30",
          h: { ru: "человек в командах, живущих в WhatsApp", en: "people in teams living in WhatsApp" },
          src: { ru: "интервью", en: "interviews" },
          do: { ru: "Старт — простая доска", en: "Start with a simple board" },
        },
        {
          v: "46%",
          h: { ru: "новых проектов — продвинутые", en: "of new projects are advanced" },
          src: { ru: "аналитика", en: "analytics" },
          do: { ru: "Три типа проекта", en: "Three project types" },
        },
        {
          v: "№1",
          h: { ru: "вид — дорожная карта", en: "view — the roadmap" },
          src: { ru: "аналитика", en: "analytics" },
          do: { ru: "Онбординг — с дорожной карты", en: "Onboarding starts with the roadmap" },
        },
        {
          v: "×3",
          h: { ru: "чаще чипы, чем «Все фильтры»", en: "more chips than “All filters”" },
          src: { ru: "аналитика", en: "analytics" },
          do: { ru: "Чипы над списком", en: "Chips above the list" },
        },
        {
          v: "98%",
          h: { ru: "задач — без исполнителя и срока", en: "of tasks — no assignee or due date" },
          src: { ru: "аналитика", en: "analytics" },
          do: { ru: "Задача одной строкой", en: "A task in one line" },
        },
        {
          v: "8",
          h: { ru: "повторяющихся запросов клиентов", en: "recurring client requests" },
          src: { ru: "поддержка", en: "support" },
          do: { ru: "Пять из восьми — в продукте", en: "Five of eight shipped" },
        },
      ],
      src: {
        ru: "Данные: интервью с МСБ, продуктовая аналитика Darlean и обращения в поддержку, 2025–2026",
        en: "Data: SMB interviews, Darlean product analytics and support tickets, 2025–2026",
      },
    },
    voices: {
      nav: { ru: "Голос клиентов", en: "Client voice" },
      title: { ru: "Голос клиентов. |О чём просили в поддержке.", en: "Client voice. |What they asked support for." },
      st: {
        done: { ru: "Сделали", en: "Shipped" },
        wip: { ru: "В работе", en: "In progress" },
        plan: { ru: "В бэклоге", en: "In backlog" },
      },
      items: [
        {
          q: { ru: "Ставить не только дату дедлайна, но и время", en: "Set not just a due date but a due time" },
          who: { ru: "сервисная компания", en: "service company" },
          st: "plan",
        },
        {
          q: { ru: "Выгрузить проект вместе с диаграммой Ганта", en: "Export a project together with its Gantt chart" },
          who: { ru: "энергетическая компания", en: "energy company" },
          st: "plan",
        },
        {
          q: {
            ru: "Назначать цену каждой задаче — как в нашей прежней программе",
            en: "Set a price on every task — like in our previous tool",
          },
          who: { ru: "клиент в Европе", en: "client in Europe" },
          st: "done",
        },
        {
          q: { ru: "Создать задачу, не привязывая её к вехе", en: "Create a task without tying it to a milestone" },
          who: { ru: "клиент в Европе", en: "client in Europe" },
          st: "done",
        },
        {
          q: { ru: "Загрузить задачи из Excel", en: "Import tasks from Excel" },
          who: { ru: "корпоративный клиент", en: "enterprise client" },
          st: "plan",
        },
        {
          q: { ru: "Перенести задачи с подзадачами в другой проект", en: "Move tasks with subtasks to another project" },
          who: { ru: "проектная команда", en: "project team" },
          st: "done",
        },
        {
          q: { ru: "Выгрузить проект в Excel вместе с комментариями", en: "Export a project to Excel with comments" },
          who: { ru: "корпоративный клиент", en: "enterprise client" },
          st: "done",
        },
        {
          q: {
            ru: "Восстановить удалённую задачу и архивировать старые",
            en: "Restore a deleted task and archive old ones",
          },
          who: { ru: "корпоративный клиент", en: "enterprise client" },
          st: "done",
        },
      ],
      note: {
        ru: "Разные клиенты просили об одном и том же: работать так же гибко, как в прежних инструментах, свободно переносить задачи между проектами, не терять данные и отдавать проект руководству в Excel. Пять запросов из восьми уже в продукте — цена задачи, задачи без вехи, перенос с подзадачами, экспорт с комментариями, восстановление и архив. Время дедлайна, импорт из Excel и выгрузка с диаграммой Ганта — в бэклоге.",
        en: "Different clients asked for the same things: work as flexibly as in their previous tools, move tasks freely between projects, never lose data and hand the project to management in Excel. Five of the eight requests are shipped — task prices, tasks without a milestone, moving with subtasks, export with comments, restore and archive. Due time, Excel import and export with the Gantt chart are in the backlog.",
      },
      src: {
        ru: "Данные: обращения в поддержку по задачам и проектам, июль 2025 – ноябрь 2026",
        en: "Data: support tickets on tasks and projects, Jul 2025 – Nov 2026",
      },
    },
    compete: {
      nav: { ru: "Конкуренты", en: "Competitors" },
      title: { ru: "Конкуренты.", en: "Competitors." },
      tools: [
        { name: "Asana", label: { ru: "Задачи", en: "Tasks" }, icon: "TaskSquare", bg: "#E7F0FD", color: "#2F74D0" },
        {
          name: "Zoho One",
          label: { ru: "Встречи", en: "Meetings" },
          icon: "Calendar",
          bg: "#E3F5EC",
          color: "#1B7A4E",
        },
        {
          name: "Kissflow",
          label: { ru: "Процессы", en: "Processes" },
          icon: "Routing2",
          bg: "#FFF1DC",
          color: "#A0600A",
        },
        {
          name: "Bitrix24",
          label: { ru: "Документы", en: "Documents" },
          icon: "DocumentText",
          bg: "#FFEDE3",
          color: "#C2541B",
        },
      ],
      head: [{ ru: "Четыре сервиса", en: "Four tools" }, { ru: "один проект", en: "one project" }],
      lead: {
        ru: "Каждый силён по отдельности, но ни один не закрывает всё вместе.",
        en: "Each is strong on its own, but none covers it all together.",
      },
      desc: {
        ru: "Darlean собирает задачи, встречи, процессы и документы вокруг проекта и начинает с простой доски.",
        en: "Darlean brings tasks, meetings, processes and documents around the project and starts with a simple board.",
      },
      src: { ru: "Данные: исследование рынка МСБ, Confluence", en: "Data: SMB market research, Confluence" },
    },
    midShow: {
      layout: "web",
      label: { ru: "Прототип", en: "Prototype" },
      title: { ru: "Своё поле за минуту. |Darvis заполнит сам.", en: "Your own field in a minute. |Darvis fills it in." },
      items: [
        {
          kind: "film",
          type: "proto",
          src: "/media/cases/projects/cfields.mp4",
          poster: "/media/cases/projects/cfields-poster.jpg",
          hint: { ru: "новое поле → колонка в таблице → фильтр", en: "new field → table column → filter" },
        },
      ],
    },
    pmt: {
      nav: { ru: "PMT-агент", en: "PMT agent" },
      title: { ru: "PMT-агент. |Менеджер проекта в чате.", en: "PMT agent. |A project manager in chat." },
      kicker: { ru: "AI Project Manager · Darvis", en: "AI Project Manager · Darvis" },
      lead: {
        ru: "**Цифровой руководитель проекта**: погружается в контекст, раскладывает цели на этапы и контрольные точки, следит за сроками и KPI и предлагает следующий шаг до того, как риск ударит по результату.",
        en: "**A digital project lead**: gets into the context, breaks goals into stages and checkpoints, watches deadlines and KPIs and suggests the next step before a risk hits the result.",
      },
      agent: { ru: "Агент по проекту", en: "Project agent" },
      ruleLabel: { ru: "Правило агента", en: "Agent rule" },
      scenes: [
        {
          n: { ru: "Новый проект", en: "New project" },
          h: { ru: "Бриф из диалога", en: "A brief from the chat" },
          t: {
            ru: "Уточняет срок и цель, а когда деталей хватает — собирает бриф проекта в Заметках: цели, бюджет, критерии успеха, команда, этапы и риски.",
            en: "Asks for the deadline and goal, and once there’s enough detail, drafts a project brief in Notes: goals, budget, success criteria, team, stages and risks.",
          },
          rule: { ru: "Ничего не создаёт без подтверждения", en: "Creates nothing without confirmation" },
          pts: {
            ru: [
              "Сначала уточняет срок и цель",
              "Бриф — в Заметках, по образцу прошлого проекта",
              "Создаёт проект только после «да»",
            ],
            en: [
              "Asks for the deadline and goal first",
              "A brief in Notes, modelled on a past project",
              "Creates the project only after a yes",
            ],
          },
        },
        {
          n: { ru: "Статус", en: "Status" },
          h: { ru: "Как дела в проекте", en: "How the project is going" },
          t: {
            ru: "На вопрос «как дела» — сначала главное: под угрозой ли срок, сколько готово и какие риски.",
            en: "Ask how it’s going — and get the point first: is the deadline at risk, how much is done, what the risks are.",
          },
          rule: { ru: "Сначала срок и главный риск, потом детали", en: "Deadline and main risk first, details after" },
          pts: {
            ru: [
              "Под угрозой ли срок — первой строкой",
              "Готовность по задачам, а не на глаз",
              "Риски — с тем, что они блокируют",
            ],
            en: [
              "Is the deadline at risk — in the first line",
              "Progress from tasks, not a guess",
              "Risks — with what they block",
            ],
          },
        },
        {
          n: { ru: "Анализ", en: "Analysis" },
          h: { ru: "Пишет первым о рисках", en: "Speaks up about risks first" },
          t: {
            ru: "Видит, что поставщик мебели молчит четвёртый день, и считает, на сколько уедет переезд, — до того, как это заметит команда.",
            en: "Notices the furniture supplier has been silent for four days and works out how far the move will slip — before the team notices.",
          },
          rule: { ru: "Предупреждает заранее, а не по факту", en: "Warns in advance, not after the fact" },
          pts: {
            ru: ["Пишет первым — без вопроса", "Считает, на сколько уедет срок", "План и прогноз — рядом"],
            en: [
              "Speaks first — no need to ask",
              "Works out how far the date slips",
              "Plan and forecast side by side",
            ],
          },
        },
        {
          n: { ru: "Решение", en: "Decision" },
          h: { ru: "Предлагает, но решаете вы", en: "It suggests, but you decide" },
          t: {
            ru: "Даёт варианты с последствиями. Одно касание — и эскалация ушла нужным людям.",
            en: "Offers options with their trade-offs. One tap — and the escalation goes to the right people.",
          },
          rule: { ru: "Последнее слово — всегда за человеком", en: "A person always has the final say" },
          pts: {
            ru: ["Три варианта — с последствиями", "Эскалация одним касанием", "После ответа пересчитает прогноз"],
            en: [
              "Three options — with trade-offs",
              "Escalation in one tap",
              "Recalculates the forecast after the reply",
            ],
          },
        },
      ],
      review: {
        h: { ru: "правок в моём ревью агента", en: "fixes in my review of the agent" },
        n: { ru: "60", en: "60" },
        cats: [
          {
            h: { ru: "Интерфейс и тексты", en: "UI & copy" },
            d: { ru: "как агент выглядит и говорит в чате", en: "how the agent looks and talks in chat" },
          },
          {
            h: { ru: "Логика сценариев", en: "Flow logic" },
            d: {
              ru: "когда агент спрашивает, а когда действует сам",
              en: "when the agent asks and when it acts on its own",
            },
          },
          {
            h: { ru: "Бизнес-решения", en: "Business decisions" },
            d: {
              ru: "что агент предлагает и что остаётся за менеджером",
              en: "what the agent suggests and what stays with the manager",
            },
          },
        ],
      },
    },
    timeline: {
      kanban: true,
      nav: { ru: "Путь", en: "Timeline" },
      title: {
        ru: "Путь продукта. |От списка задач до проектного офиса.",
        en: "Timeline. |From a task list to a project office.",
      },
      items: [
        {
          s: { ru: "Старт модуля", en: "Module kick-off" },
          date: { ru: "Май 2024", en: "May 2024" },
          text: {
            ru: "Старт модуля проектов: первые требования PMT",
            en: "Projects module kicks off: first PMT requirements",
          },
        },
        {
          s: { ru: "Единый список задач", en: "One task list" },
          date: { ru: "Июл 2024", en: "Jul 2024" },
          text: {
            ru: "Все задачи в одном списке, честная подсветка просрочек",
            en: "All tasks in one list, honest overdue highlighting",
          },
        },
        {
          s: { ru: "Проекты в мобайле", en: "Projects on mobile" },
          date: { ru: "Авг 2024", en: "Aug 2024" },
          text: { ru: "Проекты в мобильном приложении", en: "Projects in the mobile app" },
        },
        {
          s: { ru: "Напоминания", en: "Reminders" },
          date: { ru: "Дек 2024", en: "Dec 2024" },
          text: { ru: "Напоминания в задачах", en: "Reminders in tasks" },
        },
        {
          s: { ru: "Цели и KPI", en: "Goals & KPIs" },
          date: { ru: "Июл 2025", en: "Jul 2025" },
          text: { ru: "Цели и KPI внутри проекта", en: "Goals and KPIs inside a project" },
        },
        {
          s: { ru: "Новый список в мобайле", en: "New mobile list" },
          date: { ru: "Авг 2025", en: "Aug 2025" },
          text: {
            ru: "Новый список задач в мобильном: кольцо прогресса, быстрые фильтры, свайп «Готово»",
            en: "New mobile task list: progress ring, quick filters, swipe to Done",
          },
        },
        {
          s: { ru: "Массовые правки", en: "Bulk editing" },
          date: { ru: "Окт 2025", en: "Oct 2025" },
          text: { ru: "Массовое редактирование задач", en: "Bulk task editing" },
        },
        {
          s: { ru: "Дорожная карта", en: "Roadmap" },
          date: { ru: "Ноя 2025", en: "Nov 2025" },
          text: {
            ru: "Дорожная карта: диаграмма Ганта, 4 масштаба и связи FS/SS/FF/SF. Загрузка команды",
            en: "Roadmap: Gantt chart, 4 zoom levels and FS/SS/FF/SF links. Team workload",
          },
        },
        {
          s: { ru: "Кастомные поля", en: "Custom fields" },
          date: { ru: "Дек 2025", en: "Dec 2025" },
          text: {
            ru: "Старт кастомных полей: 4 типа, до 20 на проект",
            en: "Custom fields kick off: 4 types, up to 20 per project",
          },
        },
        {
          s: { ru: "Тариф «Проекты»", en: "“Projects” plan" },
          date: { ru: "Мар 2026", en: "Mar 2026" },
          text: {
            ru: "Тариф «Проекты»: готовый проект и онбординг по типу проекта",
            en: "“Projects” plan: a ready project and onboarding by project type",
          },
        },
        {
          s: { ru: "PMT-агент", en: "PMT agent" },
          date: { ru: "Сен 2026", en: "Sep 2026" },
          text: {
            ru: "PMT-агент: моё ревью — 60 правок интерфейса, логики и бизнес-решений",
            en: "PMT agent: my review — 60 fixes to UI, logic and business decisions",
          },
        },
        {
          s: { ru: "Поиск по ID и MCP", en: "ID search & MCP" },
          date: { ru: "Окт 2026", en: "Oct 2026" },
          text: {
            ru: "Поиск задач по ID — по запросу клиента. Проекты доступны из Claude и ChatGPT",
            en: "Search tasks by ID — a client request. Projects available from Claude and ChatGPT",
          },
        },
        {
          s: { ru: "Смена типа задачи", en: "Task type switch" },
          date: { ru: "Ноя 2026", en: "Nov 2026" },
          text: {
            ru: "Смена типа задачи без потери полей, Darvis заполняет поля по названию",
            en: "Changing task type without losing fields, Darvis fills fields by name",
          },
        },
      ],
    },
    decisionsAt: "types",
    decisionsTitle: {
      ru: "Десять решений, |которые сделали проект рабочим местом команды",
      en: "Ten decisions |that made the project a team’s workplace",
    },
    decisions: [
      {
        ill: "ptypes",
        title: { ru: "Три типа проекта", en: "Three project types" },
        problem: {
          ru: "Личный список и спринты IT-команды получали один набор разделов",
          en: "A personal list and an IT team’s sprints got the same set of sections",
        },
        text: {
          ru: "Базовый, Продвинутый и IT · Scrum: новые разделы включаются вместе с типом — компания растёт, а переезжать в другой инструмент не нужно",
          en: "Basic, Advanced and IT · Scrum: new sections switch on with the type — the company grows without moving to another tool",
        },
      },
      {
        ill: "pmcp",
        title: { ru: "Проекты в Claude и ChatGPT", en: "Projects in Claude and ChatGPT" },
        problem: { ru: "Данные проекта были заперты внутри продукта", en: "Project data was locked inside the product" },
        text: {
          ru: "Подключаешь Darlean к Claude или ChatGPT через вход Darlean — 62 инструмента работают с правами самого пользователя",
          en: "Connect Darlean to Claude or ChatGPT via Darlean sign-in — 62 tools work with the user’s own permissions",
        },
      },
      {
        ill: "psrc",
        title: { ru: "Задачи приходят сами", en: "Tasks arrive on their own" },
        problem: { ru: "Договорённости со встреч и из чатов терялись", en: "Agreements from meetings and chats got lost" },
        text: {
          ru: "Задача из протокола встречи, выделенного текста заметки, слота календаря или файла в Darvis — сразу с нужными полями",
          en: "A task from meeting minutes, selected note text, a calendar slot or a file in Darvis — with the right fields at once",
        },
      },
      {
        ill: "pbulk",
        title: { ru: "Задачи пачкой", en: "Tasks in bulk" },
        problem: { ru: "Задачи правили и переносили по одной", en: "Tasks were edited and moved one by one" },
        text: {
          ru: "Выделяешь несколько задач — меняешь их разом, перетаскиваешь или переносишь в другой проект вместе с подзадачами",
          en: "Select several tasks — edit them at once, drag them or move them to another project with their subtasks",
        },
      },
      {
        ill: "proad",
        title: { ru: "Дорожная карта со связями", en: "A roadmap with links" },
        problem: { ru: "Сроки и зависимости держали в голове", en: "Dates and dependencies lived in people’s heads" },
        text: {
          ru: "Гант с 4 масштабами и 4 типами связей: продлили одну задачу — следующие сдвинулись сами",
          en: "A Gantt with 4 zoom levels and 4 link types: extend one task — the next ones shift on their own",
        },
      },
      {
        ill: "pgoal",
        title: { ru: "Цели и KPI", en: "Goals & KPIs" },
        problem: { ru: "Задачи не были связаны с целями команды", en: "Tasks weren’t tied to the team’s goals" },
        text: {
          ru: "Цель проекта с KPI и прогрессом — видно, какие задачи на неё работают",
          en: "A project goal with KPIs and progress — you see which tasks move it",
        },
      },
      {
        ill: "pwork",
        title: { ru: "Загрузка команды", en: "Team workload" },
        problem: {
          ru: "Переработку и недоработку замечали слишком поздно",
          en: "Overwork and underwork were noticed too late",
        },
        text: {
          ru: "Часы из тайм-трекера против нормы: синий — норма, оранжевый — переработка, розовый — недоработка",
          en: "Tracked hours against the norm: blue — on track, orange — overwork, pink — underwork",
        },
      },
      {
        ill: "pcf",
        title: { ru: "Свои поля в проекте", en: "Custom fields per project" },
        problem: {
          ru: "Бюджет, клиента и этап держали в описании задачи",
          en: "Budget, client and stage lived in the task description",
        },
        text: {
          ru: "4 типа полей, «Для каких типов задач» и обязательность — новое поле сразу колонкой в таблице и в фильтрах",
          en: "4 field types, “applies to” and required flag — a new field appears as a table column and a filter at once",
        },
      },
      {
        ill: "pchips",
        title: { ru: "Быстрые срезы и поиск по ID", en: "Quick slices and search by ID" },
        problem: { ru: "Нужное искали в длинном списке", en: "People searched a long list by hand" },
        text: {
          ru: "Чипы «Назначено мне», «Просроченные», «Активные» над списком и поиск по номеру задачи — по запросу клиента",
          en: "“Assigned to me”, “Overdue”, “Active” chips above the list and search by task number — a client request",
        },
      },
      {
        ill: "ponb",
        title: { ru: "Проект с первого дня", en: "A project from day one" },
        problem: { ru: "Новый пользователь попадал в пустой раздел", en: "A new user landed in an empty section" },
        text: {
          ru: "Готовый «Мой проект» с 7 задачами-подсказками и онбординг: 5, 6 или 9 шагов по типу проекта",
          en: "A ready “My Project” with 7 how-to tasks and onboarding: 5, 6 or 9 steps by project type",
        },
      },
    ],
    showcase: [
      {
        layout: "web",
        label: { ru: "Прототип", en: "Prototype" },
        title: {
          ru: "Дорожная карта: тянешь задачу — связанные сдвигаются сами",
          en: "Roadmap: drag a task — linked ones shift on their own",
        },
        items: [
          {
            kind: "film",
            type: "proto",
            src: "/media/cases/projects/projects.mp4",
            poster: "/media/cases/projects/projects-poster.jpg",
            hint: { ru: "задачи и проекты в мобильном приложении", en: "tasks and projects in the mobile app" },
          },
        ],
      },
    ],
    integrations: {
      nav: { ru: "Интеграции", en: "Integrations" },
      title: { ru: "Интеграции. |Откуда приходят задачи.", en: "Integrations. |Where tasks come from." },
      items: [
        {
          t: "Darvis",
          d: {
            ru: "создаёт задачи с кастомными полями из чата и файлов",
            en: "creates tasks with custom fields from chat and files",
          },
        },
        {
          t: { ru: "Заметки", en: "Notes" },
          d: {
            ru: "задача из выделенного текста и протокола встречи",
            en: "a task from selected text and meeting minutes",
          },
        },
        {
          t: { ru: "Календарь", en: "Calendar" },
          d: {
            ru: "задача в слот календаря и встреча с командой проекта",
            en: "a task into a calendar slot and a meeting with the project team",
          },
        },
        {
          t: "Time Tracker",
          d: { ru: "часы по задачам — основа загрузки команды", en: "hours per task — the basis of team workload" },
        },
        {
          t: { ru: "Оргструктура", en: "Org structure" },
          d: { ru: "руководитель видит загрузку прямых подчинённых", en: "a manager sees direct reports’ workload" },
        },
        { t: "Drive", d: { ru: "файлы проекта", en: "project files" } },
      ],
    },
    resultsBig: { ru: "Результат. |Проекты стали центром работы.", en: "Results. |Projects became the centre of work." },
    results: [
      {
        value: "×3",
        label: {
          ru: "каждую новую задачу открывают в среднем трижды — с задачами реально работают",
          en: "every new task is opened three times on average — tasks are actually worked on",
        },
      },
      {
        value: "64%",
        label: {
          ru: "новых задач создают внутри проектов, а не в личном списке",
          en: "of new tasks are created inside projects, not in a personal list",
        },
      },
      {
        value: "№1",
        label: { ru: "вид проекта по посещаемости — дорожная карта", en: "most visited project view — the roadmap" },
      },
      {
        value: "×3",
        label: { ru: "чаще быстрые срезы, чем панель фильтров", en: "more quick slices than the filter panel" },
      },
      {
        value: "58%",
        label: {
          ru: "новых проектов — продвинутые и IT, со связями и спринтами",
          en: "of new projects are advanced or IT, with links and sprints",
        },
      },
      {
        value: "8/8",
        label: { ru: "запросов клиентов из поддержки уже в продукте", en: "client requests from support already shipped" },
      },
    ],
    resultsSrc: {
      ru: "Данные: продуктовая аналитика Darlean, 28.09–17.11.2026, и требования в Confluence",
      en: "Data: Darlean product analytics, 28 Sep – 17 Nov 2026, and Confluence requirements",
    },
    outcomes: [
      {
        ru: "Проект растёт вместе с командой: базовый → продвинутый → IT.",
        en: "A project grows with the team: basic → advanced → IT.",
      },
      {
        ru: "Сроки и зависимости видны на дорожной карте и сдвигаются сами.",
        en: "Dates and dependencies are visible on the roadmap and shift on their own.",
      },
      {
        ru: "Руководитель видит цели и загрузку команды в одном месте.",
        en: "A manager sees goals and team workload in one place.",
      },
      {
        ru: "Команда сама добавляет поля под процесс, а нужное — в один тап.",
        en: "A team adds fields for its process, and what it needs is one tap away.",
      },
    ],
    learningsTitle: { ru: "Вывод", en: "Takeaway" },
    learnings: {
      ru: "Лучшие решения модуля пришли не из идеи «сделать как в Asana», а из данных: люди живут в дорожной карте и быстрых срезах, ставят задачи одной строкой и растут из простой доски в спринты. Поэтому проект не навязывает процесс, а включает нужное по мере роста команды. Следующий шаг — PM-агент в каждом проекте и единые паттерны списков во всём продукте.",
      en: "The module’s best decisions came not from “make it like Asana” but from data: people live in the roadmap and quick slices, set tasks in one line and grow from a simple board into sprints. So a project doesn’t impose a process — it switches on what’s needed as the team grows. Next: a PM agent in every project and shared list patterns across the product.",
    },
  },
} satisfies CaseProject;

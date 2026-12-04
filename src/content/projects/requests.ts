/*
  Case study «Requests and processes»: work card and case page content.
  Ported from reference/assets/content.js. Every text has a Russian and an English version.
*/
import type { CaseProject } from "@/types/case";
import img_cases_requests_constructor_web from "@/assets/cases/requests/constructor-web.jpg";
import img_brand_darlean from "@/assets/brand/darlean.png";
import img_brand_darlean_dark from "@/assets/brand/darlean-dark.png";

export const requestsProject = {
  slug: "requests",
  type: { ru: "B2B · Web", en: "B2B · Web" },
  year: "2026",
  title: { ru: "Заявки и процессы", en: "Requests and processes" },
  text: {
    ru: "Заявки и конструктор процессов: от шаблона до подписи ЭЦП. [[76% утверждают с первого раза]]",
    en: "Requests and a process builder: from a template to an e-signature. [[76% approved first time]]",
  },
  metric: { value: "76%", label: { ru: "заявок утверждают с первого раза", en: "of requests approved first time" } },
  tags: {
    ru: ["Конструктор процессов", "Документооборот", "Автозапуск"],
    en: ["Process builder", "DocFlow", "Autostart"],
  },
  cover2: { web: img_cases_requests_constructor_web },
  grad: ["#CFEEDD", "#E3F5EB", "#F3FAF6"],
  style: "builder",
  page: {
    meta: [
      { k: { ru: "Роль", en: "Role" }, v: { ru: "Продуктовый дизайнер", en: "Product Designer" } },
      { k: { ru: "Продукт", en: "Product" }, v: { ru: "B2B SaaS", en: "B2B SaaS" } },
      { k: { ru: "Платформа", en: "Platform" }, v: { ru: "Web", en: "Web" } },
      {
        k: { ru: "Модули", en: "Modules" },
        v: { ru: "BPM, Документооборот, Оргструктура", en: "BPM, DocFlow, Org structure" },
      },
    ],
    headline: { ru: "Заявки на *автопилоте*", en: "Requests on *autopilot*" },
    stand: {
      ru: "Шаблоны и конструктор процессов, подпись ЭЦП прямо в маршруте и автозапуск следующего шага.",
      en: "Templates and a process builder, e-signing right on the route, and the next step starting on its own.",
    },
    summary: [
      { value: "76%", label: { ru: "заявок утверждают с первого раза", en: "of requests approved first time" } },
      { value: "1 200", label: { ru: "заявок в неделю", en: "requests a week" } },
      { value: "17", label: { ru: "кадровых процессов из коробки", en: "HR processes out of the box" } },
      {
        value: { ru: "~5 мин", en: "~5 min" },
        label: { ru: "медиана заполнения формы", en: "median time to fill in the form" },
      },
    ],
    sections: [
      {
        nav: { ru: "Контекст", en: "Context" },
        title: { ru: "Контекст", en: "Context" },
        parts: [
          {
            k: { ru: "Продукт", en: "Product" },
            name: "Darlean",
            logo: img_brand_darlean,
            logoDark: img_brand_darlean_dark,
            t: {
              ru: "Платформа для управления бизнесом в Казахстане: задачи, заявки, HR и документы в одном месте.",
              en: "A business management platform in Kazakhstan: tasks, requests, HR and documents in one place.",
            },
          },
          {
            k: { ru: "Модуль", en: "Module" },
            name: { ru: "Заявки и процессы", en: "Requests & processes" },
            t: {
              ru: "Сотрудник подаёт заявку — на отпуск, командировку или закупку, — и она идёт по маршруту согласования. Для бизнеса это основа кадрового делопроизводства внутри одного продукта.",
              en: "An employee submits a request — vacation, business trip or purchase — and it follows an approval route. For the business it is the backbone of HR paperwork inside one product.",
            },
          },
        ],
        text: {
          ru: "Заявки — модуль Darlean, где сотрудники подают заявки, а администраторы собирают маршруты согласования в конструкторе.",
          en: "Requests is the Darlean module where employees submit requests and admins build approval routes in a builder.",
        },
      },
      {
        nav: { ru: "Задача", en: "Problem" },
        title: { ru: "Хаос |и ручные маршруты", en: "Chaos |and hand-built routes" },
        qa: "chaos",
        duo: [
          {
            ru: "Процессы в компаниях хаотичны и меняются от ситуации, а **маршрут каждый раз собирали вручную** — с нуля в конструкторе.",
            en: "Company processes are chaotic and change with the situation, and **every route was built by hand** — from scratch in the builder.",
          },
          {
            ru: "Нужен был **конструктор, который повторяет реальную жизнь**: готовые шаблоны, ветвления, замещающие и подпись документа внутри заявки.",
            en: "We needed **a builder that mirrors real life**: ready templates, branching, deputies and document signing inside the request.",
          },
        ],
        text: {
          ru: "Процессы в компаниях хаотичны, а маршрут каждый раз собирали вручную. Нужен был конструктор, который повторяет реальную жизнь.",
          en: "Company processes are chaotic, and every route was built by hand. We needed a builder that mirrors real life.",
        },
      },
    ],
    users: {
      nav: { ru: "Для кого", en: "Users" },
      h: { ru: "Одна заявка — |четыре роли на маршруте.", en: "One request — |four roles along the route." },
      chain: true,
      title: { ru: "Для кого мы это делали", en: "Who we built it for" },
      items: [
        {
          ill: "adm",
          t: { ru: "Администратор процессов", en: "Process admin" },
          d: {
            ru: "Собирает маршрут сам — из шаблона или с нуля в конструкторе, без разработчика",
            en: "Builds the route on their own — from a template or from scratch, no developer needed",
          },
        },
        {
          ill: "emp",
          t: { ru: "Сотрудник", en: "Employee" },
          d: {
            ru: "Выбирает тип заявки, заполняет форму и до отправки видит, кто и в каком порядке согласует",
            en: "Picks a request type, fills in the form and sees who approves and in what order before sending",
          },
        },
        {
          ill: "apr",
          t: { ru: "Согласующий", en: "Approver" },
          d: {
            ru: "Решает из карточки: утвердить, вернуть на доработку или отклонить. В отпуске — задача уходит замещающему",
            en: "Decides from the card: approve, send back or decline. On leave — the task goes to a deputy",
          },
        },
        {
          ill: "kdp",
          t: { ru: "HR и кадры", en: "HR" },
          d: {
            ru: "Кадровые процессы из коробки: оффер, приём, отпуск, командировка, увольнение — с документами на русском и казахском",
            en: "HR processes out of the box: offer, hiring, leave, business trip, dismissal — with documents in Russian and Kazakh",
          },
        },
      ],
    },
    research: {
      nav: { ru: "Исследования", en: "Research" },
      title: { ru: "Исследования. |Клиенты, поддержка и рынок.", en: "Research. |Clients, support and the market." },
      src: {
        ru: "Данные: Confluence и обращения в поддержку, 2024–2026",
        en: "Data: Confluence and support tickets, 2024–2026",
      },
      stats: [
        {
          value: "23",
          label: {
            ru: "кадровых процесса и документа разобрали по шагам и полям",
            en: "HR processes and documents broken down by steps and fields",
          },
        },
        {
          value: "3–4",
          label: {
            ru: "шага из 30 реально выполняются в процессе клиента — остальное ветки",
            en: "of 30 steps actually run in a client’s process — the rest are branches",
          },
        },
        {
          value: "5",
          label: {
            ru: "конкурентов в сравнении: Bitrix24, Kissflow, Zoho One, Odoo, Asana",
            en: "competitors compared: Bitrix24, Kissflow, Zoho One, Odoo, Asana",
          },
        },
        {
          value: "4",
          label: {
            ru: "роли в одном маршруте: инициатор, согласующий, подписант, наблюдатель",
            en: "roles in one route: initiator, approver, signer, observer",
          },
        },
      ],
      note: {
        ru: "Ещё — обратная связь клиентов по кадровым процессам и разбор обращений в поддержку. Например, заявки зависали, когда согласующий уходил на больничный, не указав замещающего.",
        en: "Plus client feedback on HR processes and a review of support tickets. For example, requests got stuck when an approver went on sick leave without naming a deputy.",
      },
    },
    timeline: {
      nav: { ru: "Путь", en: "Timeline" },
      title: {
        ru: "Путь продукта. |От подписи в заявке до конструктора.",
        en: "Timeline. |From signing in a request to the builder.",
      },
      items: [
        {
          date: { ru: "2024", en: "2024" },
          text: {
            ru: "Первая версия на старом движке: часть процессов зашита в код, заявки зависают без замещающего",
            en: "First version on the old engine: some processes hard-coded, requests stall without a deputy",
          },
        },
        {
          date: { ru: "Июл 2026", en: "Jul 2026" },
          text: {
            ru: "Шаблоны процессов: галерея, предпросмотр и мастер настройки",
            en: "Process templates: gallery, preview and setup wizard",
          },
        },
        {
          date: { ru: "Авг 2026", en: "Aug 2026" },
          text: {
            ru: "Старт кадрового делопроизводства: заявки × документооборот, замещающие",
            en: "HR paperwork kick-off: requests × DocFlow, deputies",
          },
        },
        {
          date: { ru: "28 сен 2026", en: "28 Sep 2026" },
          text: { ru: "Запуск обновлённых заявок и замер метрик", en: "Launch of the updated requests and metrics tracking" },
        },
        {
          date: { ru: "Ноя 2026", en: "Nov 2026" },
          text: {
            ru: "Ветки внутри веток: условие в параллели до 3 уровней",
            en: "Branches inside branches: a condition inside a parallel block, up to 3 levels",
          },
        },
      ],
    },
    decisionsTitle: {
      ru: "Пять решений, |которые связали заявки, документы и людей",
      en: "Five decisions |that connected requests, documents and people",
    },
    decisions: [
      {
        ill: "gallery",
        title: { ru: "Шаблоны процессов", en: "Process templates" },
        problem: { ru: "Каждый процесс собирали с нуля", en: "Every process was built from scratch" },
        text: {
          ru: "Галерея готовых процессов: предпросмотр, назначение людей в два шага и сразу публикация",
          en: "A gallery of ready processes: preview, assign people in two steps and publish right away",
        },
      },
      {
        ill: "branch",
        title: { ru: "Ветки внутри веток", en: "Branches inside branches" },
        problem: { ru: "Маршрут не повторял реальную жизнь", en: "The route did not mirror real life" },
        text: {
          ru: "Условие внутри параллели и наоборот — до 3 уровней. «Иначе» можно оставить пустой",
          en: "A condition inside a parallel block and vice versa — up to 3 levels. “Else” can stay empty",
        },
      },
      {
        ill: "bpm",
        title: { ru: "Заявки × Документооборот", en: "Requests × DocFlow" },
        problem: { ru: "Согласование и подпись жили в разных модулях", en: "Approval and signing lived in different modules" },
        text: {
          ru: "Подпись ЭЦП — шаг заявки, а из Документооборота документ уходит по маршруту процесса. Связка запустилась: ⅔ подписаний — за последнюю неделю",
          en: "E-signing is a request step, and DocFlow can send a document along a process route. The link is live: ⅔ of signings came in the last week",
        },
      },
      {
        ill: "deputy",
        title: { ru: "Замещающий", en: "Deputy" },
        problem: {
          ru: "Заявки зависали, если согласующий на больничном",
          en: "Requests got stuck when an approver was on sick leave",
        },
        text: {
          ru: "Задача сама уходит замещающему из оргструктуры. 88% уже на новой оргструктуре",
          en: "The task goes to the deputy from the org structure automatically. 88% are already on the new org structure",
        },
      },
      {
        ill: "autostart",
        title: { ru: "Автозапуск процессов", en: "Process autostart" },
        problem: { ru: "Следующую заявку запускали вручную", en: "The next request was started by hand" },
        text: {
          ru: "Шаг автозапуска: заявка на командировку сама запускает приказ и переносит данные",
          en: "An autostart step: a trip request launches the order and carries the data over",
        },
      },
    ],
    showcase: [
      {
        layout: "web",
        label: { ru: "Прототип", en: "Prototype" },
        title: { ru: "Процесс из шаблона за два шага", en: "A process from a template in two steps" },
        items: [
          {
            kind: "film",
            type: "proto",
            src: "/media/cases/requests/requests.mp4",
            poster: "/media/cases/requests/requests-poster.jpg",
            hint: { ru: "конструктор процессов: согласование и подписание", en: "process builder: approval and signing" },
          },
        ],
      },
      {
        layout: "web",
        cls: "midshow",
        label: { ru: "Прототип", en: "Prototype" },
        title: { ru: "Заявки от запуска до решения", en: "Requests from launch to decision" },
        items: [
          {
            kind: "film",
            type: "proto",
            src: "/media/cases/requests/flow.mp4",
            poster: "/media/cases/requests/flow-poster.jpg",
            hint: { ru: "заявка: запуск, маршрут и решение", en: "a request: launch, route and decision" },
          },
        ],
      },
    ],
    integrations: {
      nav: { ru: "Интеграции", en: "Integrations" },
      title: { ru: "Интеграции. |С чем связан конструктор.", en: "Integrations. |What the builder connects to." },
      items: [
        {
          t: { ru: "Документооборот", en: "DocFlow" },
          d: {
            ru: "docx-шаблоны в заявке и подпись как шаг маршрута",
            en: "docx templates in a request and signing as a route step",
          },
        },
        { t: "NCALayer · eGov", d: { ru: "подпись документов заявки ЭЦП", en: "e-signing request documents" } },
        {
          t: { ru: "Оргструктура", en: "Org structure" },
          d: {
            ru: "позиции, департаменты, прямой руководитель и замещающие",
            en: "positions, departments, line manager and deputies",
          },
        },
        {
          t: { ru: "Справочники", en: "Directories" },
          d: {
            ru: "должности, причины, валюты — поля заявки из справочника",
            en: "positions, reasons, currencies — request fields from directories",
          },
        },
        {
          t: "Camunda",
          d: {
            ru: "движок маршрутов: условия, параллели, автозапуск",
            en: "route engine: conditions, parallels, autostart",
          },
        },
        {
          t: { ru: "1С", en: "1C" },
          d: { ru: "согласованные заявки на оплату уходят в 1С", en: "approved payment requests go to 1C" },
        },
        {
          t: "Enbek.kz",
          d: { ru: "трудовые договоры и кадровые документы", en: "employment contracts and HR documents" },
        },
      ],
    },
    resultsBig: {
      ru: "Заявки работают сами. |76% утверждают с первого раза.",
      en: "Requests run themselves. |76% are approved first time.",
    },
    results: [
      { value: "~2 000", label: { ru: "согласований в месяц", en: "approvals a month" } },
      {
        value: "76%",
        label: { ru: "решений — «утверждено» с первого раза", en: "of decisions are “approved” first time" },
      },
      { value: "70%", label: { ru: "конверсия «Создать» → «Отправлено»", en: "conversion “Create” → “Sent”" } },
      { value: "93%", label: { ru: "сразу выбирают шаблон", en: "pick a template right away" } },
      {
        value: { ru: "~5 мин", en: "~5 min" },
        label: { ru: "медианное время заполнения формы", en: "median time to fill in the form" },
      },
      {
        value: "20",
        label: { ru: "шаблонов кадровых документов на RU и KZ", en: "HR document templates in RU and KZ" },
      },
    ],
    resultsSrc: {
      ru: "Данные: продуктовая аналитика Darlean, 28.09–17.11.2026",
      en: "Data: Darlean product analytics, 28 Sep – 17 Nov 2026",
    },
    outcomes: [
      {
        ru: "Процесс из шаблона публикуется в два шага — без конструктора.",
        en: "A process from a template is published in two steps — no builder needed.",
      },
      {
        ru: "Маршрут ветвится как в жизни: условие внутри параллели до 3 уровней.",
        en: "The route branches like real life: a condition inside a parallel, up to 3 levels.",
      },
      {
        ru: "Подпись документа — шаг заявки, все подписанты известны заранее.",
        en: "Document signing is a request step, all signers are known upfront.",
      },
      {
        ru: "Связанные процессы запускаются сами: командировка → приказ.",
        en: "Linked processes start on their own: business trip → order.",
      },
    ],
    learningsTitle: { ru: "Вывод", en: "Takeaway" },
    learnings: {
      ru: "Заявки стали рабочим инструментом: 1 200 в неделю, и 76% утверждают с первого раза. Сильнее всего сработали шаблоны — сотрудник сразу выбирает нужный тип, а администратор публикует процесс в два шага. Следующий рычаг — 17% возвратов на доработку: подсказки прямо в тех полях, из-за которых заявки возвращают чаще всего.",
      en: "Requests became a working tool: 1,200 a week, and 76% are approved first time. Templates worked best — employees pick the right type at once, and admins publish a process in two steps. The next lever is the 17% sent back for rework: hints right in the fields that cause returns most often.",
    },
  },
} satisfies CaseProject;

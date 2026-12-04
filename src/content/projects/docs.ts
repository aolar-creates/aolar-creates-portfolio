/*
  Case study «Document management system»: work card and case page content.
  Ported from reference/assets/content.js. Every text has a Russian and an English version.
*/
import type { CaseProject } from "@/types/case";
import img_shots_docflow from "@/assets/shots/docflow.jpg";
import img_cases_docs_m_list from "@/assets/cases/docs/m/list.webp";
import img_brand_darlean from "@/assets/brand/darlean.png";
import img_brand_darlean_dark from "@/assets/brand/darlean-dark.png";

export const docsProject = {
  slug: "docs",
  type: { ru: "B2B · Web и мобайл", en: "B2B · Web & mobile" },
  year: "2025–2026",
  title: { ru: "Система документоборота", en: "Document management system" },
  text: {
    ru: "Отправить документ на подпись — меньше двух минут. Подписаний в неделю стало [[в 8 раз больше]]",
    en: "Sending a document for signature takes under two minutes. Weekly signatures [[grew 8×]]",
  },
  metric: { value: "×8", label: { ru: "больше подписаний в неделю", en: "more signatures per week" } },
  tags: {
    ru: ["Запуск раздела", "Электронная подпись", "Воронка и метрики"],
    en: ["Section launch", "E-signature", "Funnel & metrics"],
  },
  cover2: { web: img_shots_docflow, ph: img_cases_docs_m_list },
  style: "paper",
  grad: ["#CFE1FC", "#E4EEFD", "#F3F7FE"],
  page: {
    meta: [
      { k: { ru: "Роль", en: "Role" }, v: { ru: "Продуктовый дизайнер", en: "Product Designer" } },
      { k: { ru: "Продукт", en: "Product" }, v: { ru: "B2B SaaS", en: "B2B SaaS" } },
      { k: { ru: "Платформы", en: "Platforms" }, v: { ru: "Web, iOS, Android", en: "Web, iOS, Android" } },
      {
        k: { ru: "Подпись", en: "Signature" },
        v: { ru: "ЭЦП РК: NCALayer, eGov", en: "Kazakhstan e-signature: NCALayer, eGov" },
      },
    ],
    headline: { ru: "Документы на подпись *за две минуты*", en: "Documents signed *in two minutes*" },
    stand: {
      ru: "Подписание с ЭЦП для малого бизнеса и корпоративного клиента — и новый канал привлечения для продукта. Подписаний в неделю стало в 8 раз больше.",
      en: "E-signature for small businesses and enterprise clients — and a new acquisition channel for the product. Weekly signatures grew 8×.",
    },
    summary: [
      { value: "×8", label: { ru: "подписаний в неделю", en: "weekly signatures" } },
      {
        value: { ru: "<2 мин", en: "<2 min" },
        label: { ru: "до отправки на подпись", en: "to send for signature" },
      },
      { value: "27", label: { ru: "исследований по модулю", en: "studies on the module" } },
      { value: "3", label: { ru: "платформы: Web, iOS, Android", en: "platforms: Web, iOS, Android" } },
    ],
    paper: true,
    sections: [
      {
        nav: { ru: "Контекст", en: "Context" },
        title: { ru: "Подпись, которая приводит клиентов", en: "Signing that brings in clients" },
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
            name: { ru: "Документооборот", en: "Document flow" },
            t: {
              ru: "Компании отправляют договоры, акты и кадровые документы на подпись ЭЦП. Для бизнеса это ещё и канал роста: каждый отправленный документ — приглашение в продукт для нового контрагента.",
              en: "Companies send contracts, acts and HR documents for e-signature. For the business it is also a growth channel: every document sent invites a new counterparty into the product.",
            },
          },
        ],
        text: {
          ru: "Darlean — платформа для управления бизнесом в Казахстане: задачи, заявки, HR и документы. Документооборот — модуль, где компании отправляют договоры, акты и кадровые документы на подпись ЭЦП. Для бизнеса это ещё и канал роста: каждый отправленный документ — приглашение в продукт для нового контрагента[12].",
          en: "Darlean is a business management platform in Kazakhstan: tasks, requests, HR and documents. Document flow is the module where companies send contracts, acts and HR documents for e-signature. For the business it is also a growth channel: every document sent invites a new counterparty into the product[12].",
        },
      },
      {
        nav: { ru: "Задача", en: "Problem" },
        title: { ru: "Бумага |и юридические риски", en: "Paper |and legal risk" },
        duo: [
          {
            ru: "Документы подписывали на бумаге, а **порядок подписания никто не контролировал** — это юридический риск.",
            en: "Documents were signed on paper, and **nobody enforced the signing order** — a legal risk.",
          },
          {
            ru: "Нужен был **юридически значимый ЭДО и КЭДО** с ЭЦП Казахстана: контрагенты и сотрудники — в одном продукте.",
            en: "The goal: **legally binding e-docs for partners and HR** with Kazakhstan e-signatures: counterparties and employees in one product.",
          },
        ],
        text: {
          ru: "Компании подписывали документы на бумаге и в разрозненных каналах[4]. Нужен был **юридически значимый ЭДО и КЭДО** с ЭЦП Казахстана: документооборот с контрагентами и кадровый документооборот с сотрудниками в одном продукте. Он должен одинаково подходить малому бизнесу и корпоративному клиенту — с порядком подписания, массовыми операциями и контрагентами вне платформы[1][2][3].",
          en: "Companies signed documents on paper and across scattered channels[4]. The goal: [[legally binding e-document flow for counterparties and HR]] with Kazakhstan e-signatures — contracts with partners and HR documents with employees in one product. It had to work for small businesses and enterprise clients alike, with signing order, bulk operations and counterparties outside the platform[1][2][3].",
        },
      },
    ],
    users: {
      nav: { ru: "Для кого", en: "Users" },
      title: { ru: "Для кого мы это делали", en: "Who we built it for" },
      items: [
        {
          ill: "corp",
          t: { ru: "Корпоративный клиент", en: "Enterprise client" },
          d: {
            ru: "Акты, договоры ГПХ, закупочные договоры и акты сверок. Нужны порядок подписания, роли, нумерация и отчёты для бухгалтерии[10]",
            en: "Acts, contractor agreements, procurement contracts and reconciliations. Needs signing order, roles, numbering and reports for accounting[10]",
          },
        },
        {
          ill: "smb",
          t: { ru: "Малый и средний бизнес", en: "Small and mid-size business" },
          d: {
            ru: "436 тыс. действующих малых компаний в Казахстане. Нужен self-service: отправить документ за пару минут, без внедрения[8]",
            en: "436K active small companies in Kazakhstan. Needs self-service: send a document in minutes, no rollout project[8]",
          },
        },
        {
          ill: "hr",
          t: { ru: "HR", en: "HR" },
          d: {
            ru: "Оферы, трудовые договоры, приказы. Нужно отправить документ кандидату, которого ещё нет в системе[8]",
            en: "Offers, employment contracts, orders. Needs to send a document to a candidate who isn’t in the system yet[8]",
          },
        },
        {
          ill: "cp",
          t: { ru: "Контрагент", en: "Counterparty" },
          d: {
            ru: "Получает документ по email, ссылке или БИН/ИИН и подписывает без регистрации — например, исполнитель по ГПХ[3][12]",
            en: "Gets a document by email, link or BIN/IIN and signs without signing up — e.g. a freelance contractor[3][12]",
          },
        },
      ],
      note: {
        ru: "Роли внутри компании: инициатор, подписант, наблюдатель, получатель и сотрудник, который распределяет входящие[11].",
        en: "Roles inside a company: initiator, signer, observer, recipient and the person who routes incoming documents[11].",
      },
    },
    research: {
      nav: { ru: "Исследования", en: "Research" },
      title: {
        ru: "Исследования. |Рынок, конкуренты и живой клиент.",
        en: "Research. |Market, competitors and a real client.",
      },
      src: { ru: "Данные: реестр исследований команды, ноябрь 2026", en: "Data: team research registry, November 2026" },
      stats: [
        { value: "27", label: { ru: "исследований по модулю[5]", en: "studies on the module[5]" } },
        {
          value: "15",
          label: {
            ru: "конкурентов Казахстана в gap-анализе по 95 функциям[8]",
            en: "Kazakhstan competitors in a gap analysis across 95 features[8]",
          },
        },
        {
          value: "2",
          label: {
            ru: "года регулярных discovery-сессий с корпоративными клиентами — с пилота в декабре 2024[10]",
            en: "years of regular discovery sessions with enterprise clients, since the December 2024 pilot[10]",
          },
        },
        {
          value: "3",
          label: {
            ru: "рынка в разборе CJM: Казахстан, СНГ и глобальные сервисы[9]",
            en: "markets in the CJM review: Kazakhstan, CIS and global tools[9]",
          },
        },
      ],
      note: {
        ru: "Ещё — 7 разборов флоу конкурентов, юзабилити-тест, CJM и правовой разбор архивации по законам РК. Среди конкурентов — Documentolog, Doodocs, iDocs, TrustMe, DocuSign, PandaDoc, Диадок и СБИС.",
        en: "Plus 7 competitor flow teardowns, a usability test, a CJM and a legal review of archiving under Kazakhstan law. Competitors include Documentolog, Doodocs, iDocs, TrustMe, DocuSign, PandaDoc, Diadoc and SBIS.",
      },
    },
    timeline: {
      nav: { ru: "Путь", en: "Timeline" },
      title: { ru: "Путь продукта. |От пилота до запуска.", en: "Timeline. |From pilot to launch." },
      items: [
        {
          date: { ru: "Дек 2024", en: "Dec 2024" },
          text: {
            ru: "Пилот с корпоративным клиентом: подписание актов из 1С через заявки[10]",
            en: "Enterprise pilot: signing acts from 1C through requests[10]",
          },
        },
        {
          date: { ru: "Янв – мар 2026", en: "Jan – Mar 2026" },
          text: {
            ru: "Порядок подписания и системная нумерация документов[1][10]",
            en: "Signing order and system document numbering[1][10]",
          },
        },
        {
          date: { ru: "Авг 2026", en: "Aug 2026" },
          text: {
            ru: "Документы внутри заявок: шаблоны и подпись как шаг процесса[6]",
            en: "Documents inside requests: templates and signing as a process step[6]",
          },
        },
        {
          date: { ru: "Сен 2026", en: "Sep 2026" },
          text: {
            ru: "Ревью 37 сценариев на Web, iOS и Android перед релизом[11]",
            en: "Review of 37 scenarios on Web, iOS and Android before release[11]",
          },
        },
        {
          date: { ru: "22 окт 2026", en: "22 Oct 2026" },
          text: {
            ru: "Запуск обновлённого раздела и замер метрик[7]",
            en: "Launch of the updated section and metrics tracking[7]",
          },
        },
      ],
    },
    decisions: [
      {
        ill: "route",
        title: { ru: "Порядок подписания", en: "Signing order" },
        sub: { ru: "Правило вместо ручного контроля.", en: "A rule instead of manual control." },
        problem: { ru: "Могли подписать раньше контрагента", en: "A party could sign before the counterparty" },
        text: {
          ru: "Правило по типу документа: кто подписывает первым. Ранняя подпись блокируется",
          en: "A rule per document type decides who signs first. Early signing is blocked",
        },
      },
      {
        ill: "bulk",
        title: { ru: "Массовое подписание", en: "Bulk signing" },
        sub: { ru: "Одна ошибка больше не роняет пакет.", en: "One error no longer fails the batch." },
        problem: { ru: "Одна ошибка роняла весь пакет", en: "One error failed the whole batch" },
        text: {
          ru: "Сводка по статусам и повтор только для неподписанных",
          en: "A status summary and retry for failed ones only",
        },
      },
      {
        ill: "search",
        title: { ru: "Контрагенты вне платформы", en: "Counterparties outside the platform" },
        sub: { ru: "Подпись без регистрации.", en: "Signing without signing up." },
        problem: { ru: "Сначала нужно было оформить партнёрство", en: "A partnership had to be set up first" },
        text: {
          ru: "Поиск по БИН, ИИН или email прямо при отправке и подпись без регистрации",
          en: "Search by BIN, IIN or email while sending, and signing without signup",
        },
      },
      {
        ill: "inbox",
        title: { ru: "Входящие на компанию", en: "Incoming to the company" },
        sub: { ru: "Общий ящик вместо личной почты.", en: "A shared inbox instead of personal mail." },
        problem: { ru: "Документ приходил одному сотруднику", en: "Documents went to one employee" },
        text: {
          ru: "Общий ящик компании и распределение на подписанта",
          en: "A shared company inbox with routing to a signer",
        },
      },
      {
        ill: "bpm",
        title: { ru: "Документы внутри процессов", en: "Documents inside processes" },
        sub: { ru: "Подпись — шаг процесса.", en: "Signing as a process step." },
        problem: { ru: "Согласование и подпись жили отдельно", en: "Approval and signing lived apart" },
        text: {
          ru: "docx-шаблоны встроены в заявку, подпись контрагента — её шаг",
          en: "docx templates live in the request; the counterparty’s signature is a step",
        },
      },
    ],
    showcase: [
      {
        layout: "web",
        label: { ru: "Прототип", en: "Prototype" },
        title: { ru: "Отправка на подпись меньше чем за 2 минуты", en: "Sending for signature in under 2 minutes" },
        text: {
          ru: "Создать → загрузить файл → добавить подписантов → отправить. Медиана всего пути — меньше двух минут[7].",
          en: "Create → upload → add signers → send. The median for the whole path is under two minutes[7].",
        },
        items: [
          {
            kind: "film",
            type: "proto",
            src: "/media/cases/docs/docflow.mp4",
            poster: "/media/cases/docs/docflow-poster.jpg",
            hint: { ru: "флоу отправки документа на подпись", en: "the send-for-signature flow" },
          },
        ],
      },
    ],
    mobile: {
      nav: { ru: "Мобайл", en: "Mobile" },
      title: {
        ru: "Мобильное приложение. |Подписать документ с телефона.",
        en: "Mobile app. |Sign a document from the phone.",
      },
      lead: {
        ru: "Тот же Документооборот в приложении Darlean на iOS и Android: загрузить, отправить по маршруту и подписать — без компьютера.",
        en: "The same DocFlow in the Darlean app on iOS and Android: upload, send along a route and sign — no computer needed.",
      },
      steps: [
        {
          s: { ru: "Загрузить", en: "Upload" },
          h: { ru: "PDF в два касания", en: "A PDF in two taps" },
          d: {
            ru: "«+» → «Загрузить PDF на подпись»: из файлов, скана или iCloud, до 20 МБ.",
            en: "“+” → “Upload a PDF to sign”: from files, a scan or iCloud, up to 20 MB.",
          },
        },
        {
          s: { ru: "Darvis", en: "Darvis" },
          h: { ru: "Карточка заполняется сама", en: "The card fills itself in" },
          d: {
            ru: "Пока файл загружается, Darvis читает документ и сам заполняет тип, номер, название, контрагента и сумму.",
            en: "While the file uploads, Darvis reads it and fills in the type, number, title, counterparty and amount.",
          },
        },
        {
          s: { ru: "Маршрут", en: "Route" },
          h: { ru: "Кто согласует и кто подписывает", en: "Who approves and who signs" },
          d: {
            ru: "Быстрая отправка или по маршруту согласования: каждый участник на своём шаге, контрагент — по БИН. Перед отправкой — проверка шагов и срока.",
            en: "Quick send or along an approval route: each participant on their own step, the counterparty by BIN. Steps and the deadline are checked before sending.",
          },
        },
        {
          s: { ru: "eGov", en: "eGov" },
          h: { ru: "Юридически значимая подпись с телефона", en: "A legally binding signature from the phone" },
          d: {
            ru: "«Как физическое лицо» или «как юридическое лицо» — откроется eGov mobile, подтвердить по Face ID или коду. Без NCALayer и QR-кода.",
            en: "“As an individual” or “as a legal entity” — eGov mobile opens, confirm with Face ID or a code. No NCALayer, no QR code.",
          },
        },
        {
          s: { ru: "Готово", en: "Done" },
          h: { ru: "Подписано — копия у всех", en: "Signed — everyone gets a copy" },
          d: {
            ru: "Копия приходит всем участникам и ложится в папку «Подписанные», а документ уходит следующему на подпись.",
            en: "Every participant gets a copy in the “Signed” folder, and the document moves to the next signer.",
          },
        },
      ],
      ruleLabel: { ru: "Что происходит", en: "What happens" },
    },
    ai: {
      nav: { ru: "ИИ-агент", en: "AI agent" },
      title: { ru: "ИИ-агент. |Проверит до отправки.", en: "AI agent. |Checks before you send." },
      film: {
        src: "/media/cases/docs/ai-check.mp4",
        poster: "/media/cases/docs/ai-check-poster.jpg",
        alt: {
          ru: "Darvis в документе: проверка счёта до согласования",
          en: "Darvis in a document: checking an invoice before approval",
        },
      },
      why: {
        stats: [
          { v: "7,5%", l: { ru: "отправитель отзывал документ сам", en: "recalled by the sender" } },
          { v: "8,2%", l: { ru: "подписант отклонял", en: "declined by the signer" } },
          { v: "~16%", l: { ru: "итого возвратов от отправленных", en: "returned in total" } },
        ],
        sentence: {
          ru: [
            "Около ",
            " документов не доходили до подписи: ",
            " отзывал сам отправитель, ",
            " отклонял подписант.",
          ],
          en: [
            "About ",
            " of documents never got signed: ",
            " recalled by the sender, ",
            " declined by the signer.",
          ],
        },
        total: "16%",
        cols: [
          {
            t: { ru: "Что увидели", en: "What we saw" },
            d: {
              ru: "Ошибки замечали только после отправки. В 71% отказов выбирали «Другое», а к ноябрю опечатки стали второй причиной.",
              en: "Mistakes surfaced only after sending. 71% of declines chose “Other”; by November typos were the second reason.",
            },
          },
          {
            t: { ru: "Что сделали", en: "What we did" },
            d: {
              ru: "Предпросмотр перед «Отправить» и новый список причин отказа по комментариям к «Другому».",
              en: "A preview before “Send” and a new list of decline reasons based on “Other” comments.",
            },
          },
          {
            t: { ru: "Как измеряем", en: "How we measure" },
            d: {
              ru: "Цели: отзывы ниже 7,5%, «Другое» ниже 30%. На 17 ноября отзывы держатся на 6–8%.",
              en: "Targets: recalls below 7.5%, “Other” below 30%. As of 17 Nov recalls hold at 6–8%.",
            },
          },
        ],
        next: {
          ru: "Следующий шаг — проверять документ до отправки. Это и делает ИИ-агент:",
          en: "The next step is to check the document before sending. That is what the AI agent does:",
        },
      },
    },
    integrations: {
      nav: { ru: "Интеграции", en: "Integrations" },
      title: {
        ru: "Интеграции. |И ограничения, с которыми работали.",
        en: "Integrations. |And the constraints we designed for.",
      },
      items: [
        { t: "NCALayer", d: { ru: "подпись ЭЦП НУЦ РК на вебе[2]", en: "national e-signature on web[2]" } },
        {
          t: "eGov Mobile · eGov Business",
          d: { ru: "подпись по QR и верификация юрлица[11]", en: "QR signing and company verification[11]" },
        },
        {
          t: { ru: "1С", en: "1C" },
          d: {
            ru: "источник актов в пилоте с корпоративным клиентом[10]",
            en: "source of acts in the enterprise pilot[10]",
          },
        },
        {
          t: { ru: "Заявки (BPM)", en: "Requests (BPM)" },
          d: { ru: "docx-шаблоны и подпись как шаг процесса[6]", en: "docx templates and signing as a process step[6]" },
        },
        {
          t: { ru: "ИС ЭСФ", en: "IS ESF (e-invoicing)" },
          d: {
            ru: "импорт электронных счетов-фактур в Документооборот",
            en: "import of electronic invoices into DocFlow",
          },
        },
        {
          t: "Enbek.kz",
          d: { ru: "трудовые договоры и кадровые документы", en: "employment contracts and HR documents" },
        },
        {
          t: { ru: "HR / КЭДО", en: "HR e-docs" },
          d: { ru: "кадровые документы и оферы[8]", en: "HR documents and offers[8]" },
        },
        {
          t: { ru: "Отчёты Excel", en: "Excel reports" },
          d: {
            ru: "реестр документов для бухгалтерии клиента[10]",
            en: "document registry for the client’s accounting[10]",
          },
        },
      ],
      note: {
        ru: "Паритет Web, iOS и Android: перед релизом 37 сценариев проверили на трёх платформах[11].",
        en: "Web, iOS and Android parity: 37 scenarios were checked on all three platforms before release[11].",
      },
    },
    resultsSrc: {
      ru: "Данные: продуктовая аналитика Darlean, с 22.10.2026",
      en: "Data: Darlean product analytics, since 22 Oct 2026",
    },
    footnotes: [
      {
        ru: "Требования к управлению порядком подписания, Confluence",
        en: "Signing order requirements, Confluence",
      },
      { ru: "Массовое подписание через NCA Layer, Confluence", en: "Bulk signing via NCA Layer, Confluence" },
      { ru: "Подписание документов без партнёрства, Confluence", en: "Signing without a partnership, Confluence" },
      { ru: "Ожидания HR от ЭДО, Confluence", en: "HR expectations for e-docs, Confluence" },
      { ru: "Реестр исследований команды, ноябрь 2026", en: "Team research registry, November 2026" },
      { ru: "Интеграция BPM с документооборотом, Confluence", en: "BPM × DocFlow integration, Confluence" },
      {
        ru: "Продуктовая аналитика: документооборот с 22.10.2026",
        en: "Product analytics: document flow since 22 Oct 2026",
      },
      {
        ru: "Gap-анализ рынка ЭДО Казахстана, паспорт продукта КЭДО",
        en: "Kazakhstan e-doc market gap analysis, product passport",
      },
      {
        ru: "Развитие модуля Docflow: исследование рынка и CJM конкурентов",
        en: "Docflow module: market research and competitor CJMs",
      },
      {
        ru: "Пилот и требования корпоративного клиента, Confluence, 2024–2026",
        en: "Enterprise client pilot and requirements, Confluence, 2024–2026",
      },
      {
        ru: "Кросс-платформенное ревью документооборота, сентябрь 2026",
        en: "Cross-platform document flow review, September 2026",
      },
      {
        ru: "Документооборот как канал привлечения, Confluence",
        en: "Document flow as an acquisition channel, Confluence",
      },
      {
        ru: "Amplitude, Darlean KZ: воронка документооборота, 22.10–16.11.2026",
        en: "Amplitude, Darlean KZ: document flow funnel, 22 Oct – 16 Nov 2026",
      },
    ],
    results: [
      { value: "×8", label: { ru: "подписаний в неделю за 4 недели[7]", en: "weekly signatures in 4 weeks[7]" } },
      {
        value: "47%",
        label: {
          ru: "документов с внешними подписантами — было 27%",
          en: "of documents have external signers, up from 27%",
        },
      },
      { value: "×4,5", label: { ru: "подписывающих пользователей", en: "signing users" } },
      { value: "×2,4", label: { ru: "аудитория раздела — и удерживается", en: "section audience, and it holds" } },
      {
        value: { ru: "<2 мин", en: "<2 min" },
        label: {
          ru: "от «Создать» до «Отправлено на подпись» (медиана)",
          en: "from “Create” to “Sent for signature” (median)",
        },
      },
      {
        value: "~8%",
        label: { ru: "отказов от подписания — низкая доля", en: "of documents declined — a low share" },
      },
      {
        value: "85%",
        label: { ru: "вводят ИИН перед первой подписью", en: "enter their IIN before the first signature" },
      },
    ],
    outcomes: [
      {
        ru: "Один флоу для малого бизнеса и корпоративного клиента.",
        en: "One flow for small businesses and enterprise clients.",
      },
      {
        ru: "Одни правила подписания на Web, iOS и Android.",
        en: "The same signing rules on Web, iOS and Android.",
      },
      {
        ru: "Контрагент подписывает без регистрации — и может остаться в продукте.",
        en: "Counterparties sign without signing up — and can stay in the product.",
      },
      {
        ru: "Подпись встроена в заявки как шаг процесса.",
        en: "Signing is built into requests as a process step.",
      },
    ],
    learningsTitle: { ru: "Вывод", en: "Takeaway" },
    learnings: {
      ru: "Подписание переехало с бумаги в один продукт: юридически значимый ЭДО и КЭДО с ЭЦП Казахстана для контрагентов и сотрудников. Пять решений убрали главные барьеры — порядок подписания, падающие пакеты, регистрацию контрагента, личную почту и разрыв с заявками. За первые четыре недели подписаний в неделю стало в 8 раз больше, а каждый отправленный документ приглашает в продукт нового контрагента. Следующий рычаг — качество документа до отправки, и его берёт на себя ИИ-агент.",
      en: "Signing moved from paper into one product: legally binding e-docs and HR e-docs with Kazakhstan e-signatures, for counterparties and employees. Five decisions removed the main barriers — signing order, failing batches, counterparty signup, personal inboxes and the gap with requests. In the first four weeks weekly signings grew 8×, and every document sent invites a new counterparty into the product. The next lever is document quality before sending, and the AI agent takes it on.",
    },
  },
} satisfies CaseProject;

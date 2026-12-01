export interface NavItem {
  label: string;
  href: string;
  highlight?: boolean;
}

export interface HeroSlide {
  id: string;
  stackLabel: string;
  title: string;
  lead: string;
  primaryCta: string;
  image: string;
  imageAlt: string;
  visualTitle: string;
  visualBadge: string;
  note: string;
  caseLinkText: string;
  caseId: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  details: string[];
  outcome: string;
  visualKind: 'ka' | 'unf' | 'b24' | 'rpa' | 'mark' | 'dev';
}

export interface CaseItem {
  id: string;
  title: string;
  tag: string;
  category: '1С:КА' | 'Маркировка' | 'RPA';
  industry: string;
  budget: string;
  duration: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  architectureNodes: string[];
}

export interface YearStat {
  year: string;
  orders: number;
  amount: string;
  numericAmount: number;
  isRecord?: boolean;
}

export interface ProcessStep {
  num: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface ChaosNode {
  id: string;
  label: string;
  dotColor: string;
  chaosX: number;
  chaosY: number;
  chaosRotate: number;
  orderGroup: string;
}

export const BRAND = {
  name: 'Богатыри в IT',
  partnerLabel: 'Официальный партнёр 1С и Битрикс24',
  phoneDisplay: '+7 950 740-92-47',
  phoneHref: 'tel:+79507409247',
  email: 'ceo@avbotikov.ru',
  telegramHandle: '@BogatyryvIT',
  telegramUrl: 'https://t.me/BogatyryvIT',
  copyright: '© 2026 Богатыри в IT. Не является публичной офертой.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Главная', href: '/' },
  { label: 'Услуги', href: '/services/' },
  { label: 'Лицензии 1С', href: '/1c_licence/' },
  { label: 'Лицензии Битрикс24', href: '/bitrix_licenses/' },
  { label: 'Кейсы', href: '/portfolio/' },
  { label: 'Специалистам', href: '/cooperation/' },
  { label: 'Контакты', href: '/contacts/' },
];

export const STACK_CHAIN = [
  '1С:КА',
  '1С:УНФ',
  '1С:ERP',
  'Любые конфигурации 1С',
  'Битрикс24',
  'RPA',
  'Маркировка',
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ka',
    stackLabel: '1С:КА',
    title: 'Объединяем производство, склад и учёт нескольких юрлиц в одной базе 1С',
    lead: 'Работаем с любыми конфигурациями 1С. Ведём контуры до 20 юрлиц в одной базе: производство, давальческая схема, ответственное хранение, интеграции с Битрикс24, RPA и маркировка.',
    primaryCta: 'Получить диагностику',
    image: '/images/hero/hero-ka.png?v=4',
    imageAlt: 'Изометрическая 3D-схема контура 1С:КА для холдинга',
    visualTitle: 'Контур холдинга',
    visualBadge: '5 юрлиц',
    note: 'Склад, закупки, продажи, производство, ЗУП → КА и Битрикс24 в единой базе.',
    caseLinkText: 'Как запустили 5 организаций за 3 месяца',
    caseId: 'case-holding',
  },
  {
    id: 'unf',
    stackLabel: '1С:УНФ',
    title: 'Запуск и доработка 1С:УНФ для торговли, склада и производства',
    lead: 'Настраиваем «Управление нашей фирмой» под реальные процессы компании: точные остатки, кассы, маркировка, ТСД, ЭДО и печатные формы.',
    primaryCta: 'Обсудить 1С:УНФ',
    image: '/images/hero/hero-unf.png?v=4',
    imageAlt: 'Изометрическая 3D-схема автоматизации на базе 1С:УНФ',
    visualTitle: 'Контур 1С:УНФ',
    visualBadge: 'Кассы, ТСД, ЭДО',
    note: 'Управленческий учёт остатков, себестоимости и продаж без лишней сложности.',
    caseLinkText: 'Смотреть кейс единого контура',
    caseId: 'case-holding',
  },
  {
    id: 'erp',
    stackLabel: '1С:ERP',
    title: 'Архитектура, внедрение и сопровождение тяжёлых баз 1С:ERP',
    lead: 'Выстраиваем регламентированный и управленческий учёт для групп компаний на ОСНО: интеркампани, сквозные цепочки документов и стабильная работа при 100+ пользователях.',
    primaryCta: 'Обсудить 1С:ERP',
    image: '/images/hero/hero-erp.png?v=4',
    imageAlt: 'Изометрическая 3D-схема корпоративного контура 1С:ERP',
    visualTitle: 'Корпоративный контур',
    visualBadge: '100+ пользователей',
    note: 'Интеркампани, учётные политики ОСНО и закрытие периода без ручных правок.',
    caseLinkText: 'Кейс пяти организаций в одной базе (5,9 млн ₽)',
    caseId: 'case-five-orgs',
  },
  {
    id: 'custom',
    stackLabel: 'Любые конфигурации 1С',
    title: 'Доработки, расширения и наведение порядка в существующих базах 1С',
    lead: 'Переносим старые доработки в чистые расширения, ускоряем отчёты и запросы, настраиваем обмены и берём информационную систему на сопровождение.',
    primaryCta: 'Запросить аудит базы',
    image: '/images/hero/hero-custom.png?v=4',
    imageAlt: 'Изометрическая 3D-схема модульной архитектуры и расширений 1С',
    visualTitle: 'Расширения и аудит',
    visualBadge: 'Обновления без поломок',
    note: 'Печатные формы, отчёты, регистры, расширения и регулярные обновления.',
    caseLinkText: 'Смотреть кейс автоматизации документов',
    caseId: 'case-five-orgs',
  },
  {
    id: 'bitrix24',
    stackLabel: 'Битрикс24',
    title: 'Корпоративные порталы Битрикс24 и сквозной обмен с 1С',
    lead: 'Настраиваем CRM, роботов и бизнес-процессы, связываем сделки и счета Битрикс24 с остатками и отгрузками в 1С, подбираем лицензии.',
    primaryCta: 'Обсудить Битрикс24',
    image: '/images/hero/hero-bitrix24.png?v=4',
    imageAlt: 'Изометрическая 3D-схема CRM Битрикс24 и интеграции с 1С',
    visualTitle: 'CRM и портал',
    visualBadge: 'Битрикс24 и 1С',
    note: 'Менеджеры видят актуальные остатки, счета и статусы отгрузки в сделке.',
    caseLinkText: 'Кейс холдинга с интеграцией Битрикс24',
    caseId: 'case-holding',
  },
  {
    id: 'rpa',
    stackLabel: 'RPA',
    title: 'RPA-боты на Python, которые снимают рутину без правки базы 1С',
    lead: 'Разрабатываем программных роботов, которые читают интерфейс 1С в режиме «только чтение», контролируют сроки согласований и собирают сводки в Google Sheets.',
    primaryCta: 'Подобрать RPA-решение',
    image: '/images/hero/hero-rpa.png?v=4',
    imageAlt: 'Изометрическая 3D-схема Python RPA-бота для 1С',
    visualTitle: 'Python RPA',
    visualBadge: '8–10 недель',
    note: 'Работает поверх интерфейса 1С без вмешательства в основную конфигурацию.',
    caseLinkText: 'Кейс RPA-бота мониторинга согласований',
    caseId: 'case-rpa',
  },
  {
    id: 'marking',
    stackLabel: 'Маркировка',
    title: 'Прямая маркировка в 1С для производственных линий без промежуточного модуля',
    lead: 'Интегрируем 1С напрямую с ГИС МТ «Честный знак»: управление кодами, агрегация, паллетирование и выпуск 3 000–10 000 единиц продукции в день.',
    primaryCta: 'Обсудить маркировку',
    image: '/images/hero/hero-marking.png?v=4',
    imageAlt: 'Изометрическая 3D-схема производственной линии маркировки ГИС МТ',
    visualTitle: 'Контур маркировки',
    visualBadge: '4 линии, 20 SKU',
    note: 'Прямой обмен с ГИС МТ без покупки стороннего промежуточного модуля.',
    caseLinkText: 'Кейс производителя воды и соков (2,29 млн ₽)',
    caseId: 'case-marking',
  },
];

export const HERO_KPIS = [
  { value: '2 454 500 ₽', label: 'портфель 2026' },
  { value: '5 900 000 ₽', label: 'текущий проект' },
  { value: '20', label: 'юрлиц в одном контуре' },
  { value: '100+', label: 'пользователей в базах' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: '1c-ka',
    title: '1С:КА',
    shortTag: 'Комплексная автоматизация',
    description:
      'Собираем склад, закупки, продажи, производство и регламентированный учёт в один контур.',
    details: [
      'Единая база для холдингов до 20 юридических лиц и интеркампани',
      'Производство, давальческая схема и ответственное хранение',
      'Обмен ЗУП → КА и регламентированное закрытие периода',
    ],
    outcome: 'Один алгоритм масштабируется на все организации группы.',
    visualKind: 'ka',
  },
  {
    id: '1c-unf',
    title: '1С:УНФ',
    shortTag: 'Управление нашей фирмой',
    description:
      'Запуск и доработка «Управления нашей фирмой»: остатки, кассы, маркировка, ТСД, ЭДО, печатные формы.',
    details: [
      'Учёт остатков, себестоимости и движения денежных средств',
      'Подключение касс, ТСД, электронного документооборота и маркировки',
      'Печатные формы и отчёты под процессы компании',
    ],
    outcome: 'Управленческий учёт в одной базе без лишней сложности ERP.',
    visualKind: 'unf',
  },
  {
    id: 'bitrix24',
    title: 'Битрикс24',
    shortTag: 'CRM и порталы',
    description:
      'Корпоративные порталы, CRM, роботы, интеграции с 1С, сайтом и внешними сервисами.',
    details: [
      'Обмен лидов, сделок, счетов и статусов отгрузки с 1С',
      'Настройка воронок, роботов и бизнес-процессов',
      'Подбор лицензий Битрикс24 и перенос данных',
    ],
    outcome: 'Менеджеры видят остатки и оплаты в карточке сделки.',
    visualKind: 'b24',
  },
  {
    id: 'rpa',
    title: 'RPA',
    shortTag: 'Роботы на Python',
    description:
      'Python-боты, которые читают интерфейс 1С, собирают данные и снимают рутину с сотрудников.',
    details: [
      'Чтение интерфейса 1С в режиме «только чтение» без правки базы',
      'Контроль сроков согласований и сверка статусов документов',
      'Выгрузка сводок в Google Sheets, Telegram и Битрикс24',
    ],
    outcome: 'Автоматический сбор статусов за 8–10 недель.',
    visualKind: 'rpa',
  },
  {
    id: 'marking',
    title: 'Маркировка',
    shortTag: 'ГИС МТ «Честный знак»',
    description:
      'Прямая интеграция 1С с ГИС МТ «Честный знак», управление кодами, агрегация и паллетирование.',
    details: [
      'Прямая интеграция 1С с ГИС МТ без промежуточного модуля',
      'Работа на линиях с выпуском 3 000–10 000 единиц в день',
      'Агрегация коробов, паллетирование и сверка кодов через ТСД',
    ],
    outcome: 'Производственные линии работают без простоев и лишних прослоек.',
    visualKind: 'mark',
  },
  {
    id: 'custom-dev',
    title: 'Доработки',
    shortTag: 'Развитие баз 1С',
    description:
      'Печатные формы, отчёты, регистры, расширения и обмены. Приводим в порядок существующие доработки.',
    details: [
      'Перенос старых доработок в расширения для безопасных обновлений',
      'Оптимизация запросов и отчётов в базах на 100+ пользователей',
      'Сопровождение по SLA, обновления и исправление ошибок учёта',
    ],
    outcome: 'Документированная и обновляемая система 1С.',
    visualKind: 'dev',
  },
];

export const CASES: CaseItem[] = [
  {
    id: 'case-holding',
    title: 'Единый контур холдинга',
    tag: '1С:КА, 5 юрлиц',
    category: '1С:КА',
    industry: 'Производственно-торговый холдинг',
    budget: '2 454 500 ₽',
    duration: 'Запуск за 3 месяца',
    summary:
      '13 заказов-нарядов за 2026: склад, закупки, продажи, производство, ЗУП → КА, интеграция с Битрикс24. Запуск за 3 месяца.',
    highlights: [
      'Склад, закупки, продажи и производство 5 юрлиц собраны в одной базе 1С:КА',
      'Настроен регламентированный обмен ЗУП → 1С:КА',
      'Подключена интеграция с Битрикс24 для ведения сделок и отгрузок',
      'Выполнено 13 заказов-нарядов с поэтапной приёмкой за 2026 год',
    ],
    metrics: [
      { label: 'Бюджет', value: '2 454 500 ₽' },
      { label: 'Масштаб', value: '5 юрлиц' },
      { label: 'Срок запуска', value: '3 месяца' },
    ],
    architectureNodes: ['Склад', 'Закупки и продажи', 'Производство', 'ЗУП → КА', 'Битрикс24'],
  },
  {
    id: 'case-five-orgs',
    title: 'Пять организаций в одной базе',
    tag: '1С:КА, реглучёт',
    category: '1С:КА',
    industry: 'Группа компаний на ОСНО',
    budget: '5 900 000 ₽',
    duration: 'Текущий проект',
    summary:
      'Робот автоматического создания связанных документов, 4 цепочки, 8 тест-кейсов, учётные политики ОСНО, интеркампани, закрытие января.',
    highlights: [
      'Робот автоматического создания связанных межфирменных документов',
      '4 сквозные цепочки с проверкой на 8 тест-кейсах',
      'Учётные политики ОСНО и схема интеркампани в одной базе',
      'Контрольное закрытие января с выверкой себестоимости и НДС',
    ],
    metrics: [
      { label: 'Бюджет', value: '5 900 000 ₽' },
      { label: 'Цепочки', value: '4 цепочки, 8 тестов' },
      { label: 'Режим', value: 'ОСНО, интеркампани' },
    ],
    architectureNodes: ['Робот документов', '4 цепочки', 'Интеркампани', 'ОСНО', 'Закрытие периода'],
  },
  {
    id: 'case-marking',
    title: 'Производитель воды и соков',
    tag: 'Маркировка ГИС МТ',
    category: 'Маркировка',
    industry: 'Производство напитков',
    budget: '2 290 000 ₽',
    duration: 'В эксплуатации',
    summary:
      '4 автоматизированные линии, 20 SKU, 3 000–10 000 единиц в день. Прямая интеграция 1С с «Честным знаком» без промежуточного модуля.',
    highlights: [
      'Прямая интеграция 1С с ГИС МТ «Честный знак» без сторонней прослойки',
      'Подключены 4 автоматизированные линии розлива и 20 позиций SKU',
      'Выпуск 3 000–10 000 маркированных единиц продукции в сутки',
      'Агрегация коробов и паллетирование с контролем на отгрузке',
    ],
    metrics: [
      { label: 'Бюджет', value: '2 290 000 ₽' },
      { label: 'Линии и SKU', value: '4 линии, 20 SKU' },
      { label: 'Объём', value: 'до 10 000 ед/день' },
    ],
    architectureNodes: ['1С (прямой обмен)', 'ГИС МТ', '4 линии', 'Агрегация', 'Паллеты'],
  },
  {
    id: 'case-rpa',
    title: 'RPA-бот мониторинга согласований',
    tag: 'Python RPA',
    category: 'RPA',
    industry: 'Корпоративный документооборот',
    budget: '930 000 ₽',
    duration: '8–10 недель',
    summary:
      'Читает интерфейс 1С в режиме «только чтение», сравнивает состояния, считает сроки, собирает таблицу в Google Sheets. 8–10 недель.',
    highlights: [
      'Python-бот работает поверх интерфейса 1С в режиме «только чтение»',
      'Фиксирует изменения статусов документов и вычисляет сроки согласования',
      'Собирает сводную таблицу в Google Sheets',
      'Внедрён за 8–10 недель без доработки основной базы 1С',
    ],
    metrics: [
      { label: 'Бюджет', value: '930 000 ₽' },
      { label: 'Срок', value: '8–10 недель' },
      { label: 'Стек', value: 'Python' },
    ],
    architectureNodes: ['Интерфейс 1С', 'Python RPA', 'Сверка состояний', 'Расчёт сроков', 'Google Sheets'],
  },
];

export const SUMMARY_METRICS = [
  { value: '20,25 млн ₽', label: 'Выполнено работ' },
  { value: '788', label: 'Заказ-нарядов' },
  { value: '1 366', label: 'Строк работ' },
  { value: '95 %', label: 'Закрыто оплатой' },
  { value: '≈26 000 ₽', label: 'Средний проект' },
  { value: '5 лет', label: 'Подряд, без простоев' },
];

export const ANNUAL_STATS: YearStat[] = [
  { year: '2022', orders: 8, amount: '150 600 ₽', numericAmount: 150600 },
  { year: '2023', orders: 184, amount: '2 320 294 ₽', numericAmount: 2320294 },
  { year: '2024', orders: 273, amount: '5 795 100 ₽', numericAmount: 5795100 },
  { year: '2025', orders: 202, amount: '6 315 201 ₽', numericAmount: 6315201, isRecord: true },
  { year: '2026', orders: 119, amount: '5 669 300 ₽', numericAmount: 5669300 },
];

export const LICENSE_STREAM = {
  title: 'Поставки лицензий и сервисов 1С',
  metrics: [
    { value: '6,9 млн ₽', label: 'Отгружено лицензий и сервисов' },
    { value: '109', label: 'Зарегистрированных лицензий' },
    { value: '187', label: 'Заказов на поставки' },
  ],
  note: 'Внутренний отчёт об отгрузках за 2022–2026 годы. С работами не суммируем: 20,25 млн ₽ составили выполненные работы, 6,9 млн ₽ составили лицензии и подписки.',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Диагностика',
    duration: '60–90 минут',
    description: 'Разбираем, что не работает, где проявляется проблема и какой результат нужен бизнесу.',
    deliverables: ['Карта узких мест', 'Контур юрлиц', 'Бизнес-цель проекта'],
  },
  {
    num: '02',
    title: 'Архитектура и план',
    duration: '3–5 дней',
    description: 'Этапы, роли, бюджет, риски и критерии приёмки.',
    deliverables: ['Схема контура и обменов', 'Дорожная карта этапов', 'Оценка рисков и ролей'],
  },
  {
    num: '03',
    title: 'ТЗ и смета',
    duration: 'Фиксация объёма',
    description: 'Фиксируем объём, сроки и критерии готовности.',
    deliverables: ['Техническое задание', 'Смета по этапам', 'Тест-кейсы приёмки'],
  },
  {
    num: '04',
    title: 'Реализация',
    duration: 'Итерационно',
    description: 'Тестовая копия, итерации, обучение, перенос в рабочую базу.',
    deliverables: ['Тестовая копия', 'Демонстрация итераций', 'Обучение и перенос в прод'],
  },
  {
    num: '05',
    title: 'Запуск и сопровождение',
    duration: 'SLA и развитие',
    description: 'Стабилизация, SLA, развитие системы.',
    deliverables: ['Поддержка закрытия периода', 'Обновления базы', 'Развитие системы'],
  },
];

export const ABOUT_CARDS = [
  {
    value: '1С',
    title: 'Официальный партнёр',
    description: 'Статус подтверждён: 1С и Битрикс24.',
  },
  {
    value: '100+',
    title: 'Пользователей',
    description: 'Опыт работы с тяжёлыми базами и высокой нагрузкой.',
  },
  {
    value: '5',
    title: 'Юрлиц в контуре',
    description: 'Один алгоритм масштабируется на несколько организаций.',
  },
  {
    value: 'Кооператив',
    title: 'Модель работы',
    description: 'Каждый получает долю от результата проекта и отвечает за него.',
  },
];

export const CHAOS_NODES: ChaosNode[] = [
  { id: '1c', label: '1С', dotColor: '#FFD400', chaosX: 8, chaosY: 16, chaosRotate: -11, orderGroup: 'Ядро учёта' },
  { id: 'b24', label: 'Битрикс24', dotColor: '#2FC7F7', chaosX: 34, chaosY: 10, chaosRotate: 7, orderGroup: 'CRM и каналы' },
  { id: 'excel', label: 'Excel', dotColor: '#217346', chaosX: 62, chaosY: 15, chaosRotate: -8, orderGroup: 'Мессенджеры и сводки' },
  { id: 'whatsapp', label: 'WhatsApp', dotColor: '#25D366', chaosX: 82, chaosY: 24, chaosRotate: 12, orderGroup: 'Мессенджеры и сводки' },
  { id: 'telegram', label: 'Telegram', dotColor: '#26A5E4', chaosX: 18, chaosY: 50, chaosRotate: 9, orderGroup: 'Мессенджеры и сводки' },
  { id: 'mail', label: 'Почта', dotColor: '#EA4335', chaosX: 46, chaosY: 44, chaosRotate: -13, orderGroup: 'CRM и каналы' },
  { id: 'crm', label: 'CRM', dotColor: '#7C5CFF', chaosX: 74, chaosY: 54, chaosRotate: 6, orderGroup: 'CRM и каналы' },
  { id: 'warehouse', label: 'Склад', dotColor: '#F59E0B', chaosX: 10, chaosY: 78, chaosRotate: -6, orderGroup: 'Ядро учёта' },
  { id: 'accounting', label: 'Бухгалтерия', dotColor: '#EF4444', chaosX: 40, chaosY: 76, chaosRotate: 10, orderGroup: 'Ядро учёта' },
  { id: 'marking', label: 'Маркировка', dotColor: '#22D3EE', chaosX: 70, chaosY: 80, chaosRotate: -9, orderGroup: 'Ядро учёта' },
];

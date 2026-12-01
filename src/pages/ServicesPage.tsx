import { BRAND } from '../data/siteData';
import {
  DAILY_WORK_PILLARS,
  DAILY_WORK_STATS,
  SERVICES_CASES,
  SERVICES_DIRECTIONS,
  SERVICES_START_TASKS,
  SUBSCRIPTION_STATS,
} from '../data/pagesData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

export function ServicesPage({ onNavigate, onOpenCallback }: ServicesPageProps) {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <nav aria-label="Хлебные крошки" className="text-[13px] text-[#6C7584] mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#1D3557] cursor-pointer"
            >
              Главная
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#141923] font-medium">Услуги</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
                Автоматизация 1С, Битрикс24 и интеграции
              </h1>
              <p className="mt-5 text-[16px] text-[#424956] leading-[1.6] max-w-[600px]">
                Внедряем, дорабатываем и сопровождаем 1С:КА, 1С:УНФ, 1С:ERP, 1С-Битрикс и Битрикс24. Работаем с любыми конфигурациями 1С, строим интеграции, RPA-ботов и маркировку.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCallback('Обсуждение задачи по услугам 1С / Битрикс24')}
                  className="px-7 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                >
                  Обсудить задачу
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio/')}
                  className="px-6 py-3.5 rounded-full border border-[#D5DCE6] bg-white hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557] text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                >
                  Смотреть кейсы
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full max-w-[460px] aspect-[4/3] flex items-center justify-center">
                <img
                  src="/images/hero/hero-ka.png?v=12"
                  alt="Автоматизация 1С и Битрикс24"
                  className="w-full h-full object-contain select-none hero-3d-blend"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* С чего начать */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[680px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              С чего начать
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
              Три типовые задачи, с которых чаще всего приходят. Под каждой есть выполненный кейс.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_START_TASKS.map((task) => (
              <div
                key={task.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[20px] font-semibold text-[#141923] leading-snug">
                    {task.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] text-[#424956] leading-relaxed">
                    {task.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#EEF1F5]">
                  <button
                    type="button"
                    onClick={() => onNavigate(task.caseHref)}
                    className="text-[13.5px] font-medium text-[#1D3557] hover:text-[#D97706] underline underline-offset-4 cursor-pointer transition-colors duration-150 ease-out"
                  >
                    {task.caseLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Направления */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
            Направления работы
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICES_DIRECTIONS.map((dir) => (
              <article
                key={dir.id}
                className="bg-[#F7F8FA] rounded-2xl border border-[#DDE3EC] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-7">
                      <h3 className="text-[22px] font-semibold text-[#141923]">
                        {dir.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] text-[#424956] leading-relaxed">
                        {dir.description}
                      </p>
                    </div>
                    <div className="sm:col-span-5 h-[135px] flex items-center justify-center">
                      <img
                        src={dir.image}
                        alt={dir.title}
                        className="w-full h-full object-contain select-none hero-3d-blend"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#E2E7F0] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-[#141923]">
                    {dir.bullets.map((b) => (
                      <li key={b} className="font-medium">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenCallback(`Услуга: ${dir.title}`)}
                    className="px-5 py-2.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                  >
                    Обсудить направление
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Что уже сделали */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
                Что уже сделали
              </h2>
              <p className="mt-3 text-[15.5px] text-[#424956]">
                Производство, строительство, торговля и переходы с 1С 7.7 на 8.3.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio/')}
              className="text-[15px] font-medium text-[#1D3557] hover:text-[#D97706] border-b border-[#1D3557] hover:border-[#D97706] pb-0.5 self-start md:self-auto cursor-pointer"
            >
              Все кейсы
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_CASES.map((c) => (
              <div
                key={c.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                    <span className="px-3 py-1 rounded-full bg-[#EEF1F5] text-[#1D3557] font-medium">
                      {c.tag}
                    </span>
                    <span className="font-medium text-[#D97706]">{c.badge}</span>
                  </div>
                  <h3 className="mt-4 text-[21px] font-semibold text-[#141923]">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#424956] leading-relaxed">
                    {c.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Чем занимаемся каждый день */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[720px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              Чем занимаемся каждый день
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
              Подсчёт по 1 366 строкам работ в заказ-нарядах с 2022 года. Видно, что типовые задачи идут потоком, а не случаются раз в год.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {DAILY_WORK_STATS.map((st) => (
              <div
                key={st.label}
                className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#E6EBF2]"
              >
                <div className="text-[24px] font-semibold text-[#1D3557] tabular-nums-clean leading-none">
                  {st.count}
                </div>
                <div className="mt-2 text-[13px] text-[#424956]">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DAILY_WORK_PILLARS.map((pl) => (
              <div
                key={pl.title}
                className="p-6 rounded-2xl border border-[#DDE3EC] bg-white"
              >
                <h3 className="text-[19px] font-semibold text-[#141923]">{pl.title}</h3>
                <p className="mt-2.5 text-[14.5px] text-[#424956] leading-relaxed">
                  {pl.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Поставки и продление лицензий */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[700px]">
              <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
                Поставки и продление лицензий
              </h2>
              <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
                Каждая третья отгруженная позиция за 2022–2026 годы является регулярной подпиской. Считаем продления заранее и не даём контуру встать из-за просроченной лицензии.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/1c_licence/')}
              className="px-6 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14px] font-medium transition-colors duration-150 ease-out self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Цены на лицензии 1С
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUBSCRIPTION_STATS.map((sub) => (
              <div
                key={sub.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6"
              >
                <div className="text-[28px] font-semibold text-[#D97706] tabular-nums-clean leading-none">
                  {sub.count}
                </div>
                <h3 className="mt-3 text-[18px] font-semibold text-[#141923]">{sub.title}</h3>
                <p className="mt-2 text-[14px] text-[#424956] leading-relaxed">
                  {sub.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[13px] text-[#6C7584]">
            Данные внутреннего отчёта об отгрузках лицензий и сервисов за 2022–2026 годы: 245 позиций, из них 88 подписок и сервисов.
          </p>

          {/* CTA band */}
          <div className="mt-12 bg-[#131E30] text-white rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-[26px] font-semibold text-white">
                Расскажите о задаче
              </h2>
              <p className="mt-2 text-[15px] text-white/75 max-w-[540px]">
                60–90 минут диагностики: разберём, где корень проблемы, и предложим план работ.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenCallback('Диагностика 60–90 минут')}
                className="px-7 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
              >
                Получить диагностику
              </button>
              <a
                href={BRAND.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full border border-white/25 text-white hover:border-[#F59E0B] hover:text-[#F59E0B] text-[14.5px] font-medium transition-colors duration-150 ease-out"
              >
                Написать в Telegram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

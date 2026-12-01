import { useState } from 'react';
import { BRAND } from '../data/siteData';
import {
  PORTFOLIO_ALL_PROJECTS,
  PORTFOLIO_CONFIG_STATS,
  PORTFOLIO_DEEP_CASES,
  PORTFOLIO_WORK_ORDERS,
} from '../data/pagesData';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

const FILTERS = ['Все', '1С:КА', 'RPA', 'Отраслевые', 'Переход 7.7 → 8.3'] as const;

export function PortfolioPage({ onNavigate, onOpenCallback }: PortfolioPageProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Все');

  const visibleProjects =
    filter === 'Все'
      ? PORTFOLIO_ALL_PROJECTS
      : PORTFOLIO_ALL_PROJECTS.filter((p) => p.category === filter);

  const maxConfigCount = Math.max(...PORTFOLIO_CONFIG_STATS.map((c) => c.count));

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
            <span className="text-[#141923] font-medium">Кейсы</span>
          </nav>

          <div className="max-w-[780px]">
            <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
              Проекты, которые уже работают
            </h1>
            <p className="mt-5 text-[16px] text-[#424956] leading-[1.6]">
              Реальные внедрения с бюджетом, сроками и ответственностью перед бизнесом. Производство, строительство, торговля, маркировка, RPA и переходы с 1С 7.7 на 8.3.
            </p>
          </div>
        </div>
      </section>

      {/* Два проекта подробно */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[680px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Два проекта подробно
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956]">
              Что не работало → что изменили → что получил клиент. Без «успешных успехов».
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {PORTFOLIO_DEEP_CASES.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6 sm:p-8 scroll-mt-28"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E6EBF2]">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#EEF1F5] text-[#1D3557] text-[12.5px] font-medium">
                      {item.tag}
                    </span>
                    <h3 className="mt-3 text-[24px] sm:text-[28px] font-semibold text-[#141923]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-[26px] sm:text-[30px] font-semibold text-[#1D3557] tabular-nums-clean">
                    {item.budget}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div>
                    <div className="text-[13px] font-semibold text-[#6C7584] mb-2">
                      Что не работало
                    </div>
                    <p className="text-[14.5px] text-[#424956] leading-relaxed">
                      {item.problem}
                    </p>
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#1D3557] mb-2">
                      Что изменили
                    </div>
                    <p className="text-[14.5px] text-[#424956] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-[#F7F8FA] border border-[#E6EBF2]">
                    <div className="text-[13px] font-semibold text-[#D97706] mb-2">
                      Что получил клиент
                    </div>
                    <p className="text-[14.5px] font-medium text-[#141923] leading-relaxed">
                      {item.result}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Что уже сделали (фильтруемые 7 проектов) */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Что уже сделали
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                  filter === f
                    ? 'border-[#1D3557] bg-[#1D3557] text-white'
                    : 'border-[#D5DCE6] bg-[#F7F8FA] text-[#424956] hover:border-[#1D3557]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-8 divide-y divide-[#E6EBF2] border-t border-b border-[#E6EBF2]">
            {visibleProjects.map((p) => (
              <article
                key={p.id}
                id={p.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start scroll-mt-28"
              >
                <div className="lg:col-span-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EEF1F5] text-[#1D3557] text-[12.5px] font-medium">
                    {p.tag}
                  </span>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="text-[21px] font-semibold text-[#141923]">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] text-[#424956] leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                  <div className="text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
                    {p.budget}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCallback(`Похожий проект: ${p.title}`)}
                    className="text-[13.5px] font-medium text-[#1D3557] hover:text-[#D97706] underline underline-offset-4 cursor-pointer"
                  >
                    Обсудить похожий
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Пять проектов из работ 2024-2026 + Конфигурации */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[700px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Проекты из заказ-нарядов 2024–2026
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956]">
              Взяты из реальных заказ-нарядов: задача, состав работ и объём. Названия клиентов не раскрываем.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO_WORK_ORDERS.map((wo) => (
              <div
                key={wo.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12.5px] text-[#6C7584]">{wo.tag}</div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <h3 className="text-[18px] font-semibold text-[#141923]">{wo.title}</h3>
                  </div>
                  <div className="mt-2 text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
                    {wo.amount}
                  </div>
                  <p className="mt-3 text-[14px] text-[#424956] leading-relaxed">
                    {wo.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Конфигурации */}
          <div className="mt-16 bg-white rounded-2xl border border-[#DDE3EC] p-6 sm:p-8">
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#141923]">
              С какими конфигурациями работаем чаще всего
            </h2>
            <p className="mt-2 text-[14.5px] text-[#6C7584]">
              Количество строк работ в заказ-нарядах с 2022 года. Берём также УТ, УПП, ERP и переносы с платформы 7.7 на 8.x.
            </p>

            <div className="mt-6 space-y-4">
              {PORTFOLIO_CONFIG_STATS.map((cfg, idx) => {
                const pct = Math.max(6, Math.round((cfg.count / maxConfigCount) * 100));
                return (
                  <div key={cfg.name}>
                    <div className="flex items-center justify-between text-[14.5px] mb-1.5">
                      <span className="font-medium text-[#141923]">{cfg.name}</span>
                      <span className="font-semibold text-[#1D3557] tabular-nums-clean">
                        {cfg.count}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#EEF1F5] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${idx === 0 ? 'bg-[#D97706]' : 'bg-[#1D3557]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 bg-[#131E30] text-white rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-[26px] font-semibold text-white">Обсудим ваш проект</h2>
              <p className="mt-2 text-[15px] text-white/75">
                Расскажите о задаче. Предложим план, сроки и ориентир по бюджету.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenCallback('Диагностика проекта')}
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

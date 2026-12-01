import { ANNUAL_STATS, LICENSE_STREAM } from '../data/siteData';

interface NumbersSectionProps {
  onNavigate?: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

const SECONDARY_METRICS = [
  { value: '788', label: 'заказ-нарядов' },
  { value: '1 366', label: 'строк работ' },
  { value: '95 %', label: 'закрыто оплатой' },
  { value: '≈26 000 ₽', label: 'средний проект' },
  { value: '5 лет', label: 'подряд, без простоев' },
];

export function NumbersSection({ onNavigate, onOpenCallback }: NumbersSectionProps) {
  const maxAmount = Math.max(...ANNUAL_STATS.map((y) => y.numericAmount));

  return (
    <section id="numbers" className="section-rule bg-[#F7F8FA] py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Верхний блок: главная цифра + вертикальный график по годам */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              Пять лет работы в заказах и деньгах
            </h2>
            <p className="mt-4 text-[15.5px] text-[#424956] leading-relaxed">
              Сводка по всем заказ-нарядам с 2022 года, включая разовые доработки и крупные проекты.
            </p>

            {/* Главная акцентная цифра */}
            <div className="mt-8 pt-6 border-t border-[#DDE3EC]">
              <div className="text-[44px] sm:text-[52px] font-semibold text-[#1D3557] tracking-[-0.03em] leading-none tabular-nums-clean">
                20,25 млн ₽
              </div>
              <div className="mt-2 text-[15px] text-[#6C7584]">
                выполнено работ за 2022–2026 годы
              </div>
            </div>

            {/* Компактная сетка второстепенных показателей без лишних коробок */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
              {SECONDARY_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="text-[20px] font-semibold text-[#141923] tabular-nums-clean leading-tight">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[13px] text-[#6C7584]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Вертикальная столбчатая диаграмма по годам */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DDE3EC] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h3 className="text-[18px] font-semibold text-[#141923]">
                Выполненные работы по годам
              </h3>
              <span className="text-[13px] text-[#6C7584] tabular-nums-clean">
                2022–2026
              </span>
            </div>

            <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-[230px] pt-6 border-b border-[#E6EBF2]">
              {ANNUAL_STATS.map((row) => {
                const heightPct = Math.max(8, Math.round((row.numericAmount / maxAmount) * 100));
                return (
                  <div key={row.year} className="h-full flex flex-col justify-end items-center">
                    <div className="text-[11px] sm:text-[12.5px] font-semibold text-[#141923] tabular-nums-clean text-center mb-2 leading-tight">
                      {row.amount.replace(' ₽', '')}
                      <span className="hidden sm:inline"> ₽</span>
                    </div>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[68px] rounded-t-xl transition-colors duration-150 ease-out ${
                        row.isRecord ? 'bg-[#D97706]' : 'bg-[#1D3557]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-5 gap-3 sm:gap-5 mt-3 text-center">
              {ANNUAL_STATS.map((row) => (
                <div key={row.year}>
                  <div className="text-[14px] font-semibold text-[#141923] tabular-nums-clean">
                    {row.year}
                  </div>
                  <div className="text-[12px] text-[#6C7584] tabular-nums-clean mt-0.5">
                    {row.orders} зак.
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 pt-5 border-t border-[#EEF1F5] text-[13.5px] text-[#424956] leading-relaxed">
              2026 год ещё не завершён, темп выше прошлогоднего. В 2025-м заказов меньше, чем в 2024-м, а выручка выше (рекорд 6,31 млн ₽). Перешли с мелких правок на крупные проекты.
            </p>
          </div>
        </div>

        {/* Широкая горизонтальная полоса для отдельного потока поставок лицензий */}
        <div
          id="licenses"
          className="mt-8 bg-[#131E30] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="lg:max-w-[360px]">
            <h3 className="text-[22px] font-semibold text-white leading-snug">
              {LICENSE_STREAM.title}
            </h3>
            <p className="mt-2 text-[13.5px] text-white/70 leading-relaxed">
              Отгрузки за 2022–2026 годы. С работами не суммируем.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {LICENSE_STREAM.metrics.map((m, idx) => (
              <div key={m.label}>
                <div
                  className={`text-[24px] sm:text-[28px] font-semibold tabular-nums-clean leading-none ${
                    idx === 0 ? 'text-[#F59E0B]' : 'text-white'
                  }`}
                >
                  {m.value}
                </div>
                <div className="mt-2 text-[12.5px] text-white/70 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate
                ? onNavigate('/1c_licence/')
                : onOpenCallback('Подбор и поставка лицензий 1С и сервисов ИТС')
            }
            className="px-6 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            Подобрать лицензии 1С
          </button>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { BRAND } from '../data/siteData';
import {
  LICENSE_1C_BASE,
  LICENSE_1C_CLIENT,
  LICENSE_1C_CORP,
  LICENSE_1C_POPULAR,
  LICENSE_1C_SERVICES,
  LICENSE_1C_SHIPMENTS,
  LicenseProduct,
} from '../data/pagesData';

interface Licenses1CPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

function formatRub(num: number): string {
  return `${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
}

export function Licenses1CPage({ onNavigate, onOpenCallback }: Licenses1CPageProps) {
  // Интерактивный сборщик комплекта 1С
  const [selectedIds, setSelectedIds] = useState<string[]>(['bp-prof', 'cl-5']);

  const allPriced: LicenseProduct[] = [...LICENSE_1C_BASE, ...LICENSE_1C_CLIENT, ...LICENSE_1C_CORP];

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = allPriced.filter((item) => selectedIds.includes(item.id));
  const totalSum = selectedItems.reduce((acc, item) => acc + (item.priceNum ?? 0), 0);
  const hasOnRequest = selectedItems.some((item) => item.priceNum === null);

  const requestSelectedKit = () => {
    if (selectedItems.length === 0) {
      onOpenCallback('Подбор комплекта лицензий 1С');
      return;
    }
    const list = selectedItems.map((i) => `${i.title} (${i.priceText})`).join(', ');
    const sumPart = totalSum > 0 ? `. Ориентир: ${formatRub(totalSum)}${hasOnRequest ? ' + позиции по запросу' : ''}` : '';
    onOpenCallback(`Подбор 1С: ${list}${sumPart}`);
  };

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
            <span className="text-[#141923] font-medium">Лицензии 1С</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
                Купить лицензию 1С для малого и среднего бизнеса
              </h1>
              <p className="mt-5 text-[16px] text-[#424956] leading-[1.6] max-w-[620px]">
                Подберём лицензию под конфигурацию и число рабочих мест. Поможем с установкой, обновлением и переходом на актуальную версию. Цены на типовые поставки подтверждены отгрузками 2026 года; КОРП, Розницу и Документооборот считаем по запросу.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCallback('Подбор лицензии 1С')}
                  className="px-7 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                >
                  Подобрать лицензию
                </button>
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full border border-[#D5DCE6] bg-white hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557] text-[14.5px] font-medium transition-colors duration-150 ease-out"
                >
                  Спросить в Telegram
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full max-w-[460px] aspect-[4/3] flex items-center justify-center">
                <img
                  src="/images/hero/hero-unf.png?v=12"
                  alt="Лицензии 1С"
                  className="w-full h-full object-contain select-none hero-3d-blend"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Интерактивная плашка расчёта выбранного комплекта */}
      <section className="section-rule bg-[#F7F8FA] py-6 sticky top-20 z-20 border-b border-[#E6EBF2]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-[14px] font-semibold text-[#141923]">
              Соберите комплект кликом по карточкам ниже ({selectedItems.length} выбрано)
            </div>
            <div className="text-[13px] text-[#6C7584] mt-0.5 line-clamp-1">
              {selectedItems.length > 0
                ? selectedItems.map((i) => i.title).join(' + ')
                : 'Ничего не выбрано'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
              {totalSum > 0 ? formatRub(totalSum) : 'По запросу'}
              {totalSum > 0 && hasOnRequest && (
                <span className="text-[13px] text-[#6C7584] font-normal ml-1.5">+ по запросу</span>
              )}
            </div>
            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-[13px] text-[#6C7584] hover:text-[#D91920] cursor-pointer"
              >
                Очистить
              </button>
            )}
            <button
              type="button"
              onClick={requestSelectedKit}
              className="px-5 py-2.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
            >
              Запросить счёт
            </button>
          </div>
        </div>
      </section>

      {/* Основные поставки 1С */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Основные поставки 1С
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LICENSE_1C_BASE.map((item) => {
              const active = selectedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? 'border-[#1D3557] bg-[#F7F8FA]'
                      : 'border-[#DDE3EC] bg-white hover:border-[#1D3557]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[18px] font-semibold text-[#141923] leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-[17px] font-semibold text-[#1D3557] tabular-nums-clean whitespace-nowrap">
                        {item.priceText}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14px] text-[#424956] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EEF1F5]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem(item.id);
                      }}
                      className={`w-full py-2.5 px-4 rounded-full text-[13.5px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                        active
                          ? 'bg-[#D97706] border-[#D97706] text-white hover:bg-[#B45309]'
                          : 'bg-[#F7F8FA] border-[#D5DCE6] text-[#141923] hover:border-[#1D3557] hover:bg-[#1D3557] hover:text-white'
                      }`}
                    >
                      {active ? 'В комплекте ✓' : 'Добавить в комплект'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-[13px] text-[#6C7584]">
            Бухгалтерия ПРОФ 23 000 ₽ и базовая 4 900 ₽ соответствуют ценам фактических отгрузок 2026 года.
          </p>
        </div>
      </section>

      {/* Клиентские и серверные лицензии */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Клиентские и серверные лицензии 1С
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LICENSE_1C_CLIENT.map((item) => {
              const active = selectedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? 'border-[#1D3557] bg-[#EEF1F5]'
                      : 'border-[#DDE3EC] bg-white hover:border-[#1D3557]'
                  }`}
                >
                  <div>
                    <div className="text-[24px] font-semibold text-[#1D3557] tabular-nums-clean">
                      {item.priceText}
                    </div>
                    <h3 className="mt-2.5 text-[17px] font-semibold text-[#141923]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#424956] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E6EBF2]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem(item.id);
                      }}
                      className={`w-full py-2.5 px-4 rounded-full text-[13.5px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                        active
                          ? 'bg-[#D97706] border-[#D97706] text-white hover:bg-[#B45309]'
                          : 'bg-[#F7F8FA] border-[#D5DCE6] text-[#141923] hover:border-[#1D3557] hover:bg-[#1D3557] hover:text-white'
                      }`}
                    >
                      {active ? 'В комплекте ✓' : 'Добавить в комплект'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-[13px] text-[#6C7584]">
            Цены подтверждены отгрузками 2026 года: 1 р.м. 9 400 ₽, 5 р.м. 31 800 ₽, 10 р.м. 60 900 ₽, серверная x86-64 126 800 ₽.
          </p>
        </div>
      </section>

      {/* Что берут чаще всего */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[700px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Что берут чаще всего
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956]">
              Посчитано по 245 позициям отгрузок за 2022–2026 годы. То, чем реально закрывают задачи клиенты.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LICENSE_1C_POPULAR.map((pop) => (
              <div
                key={pop.title}
                className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#E6EBF2]"
              >
                <div className="text-[28px] font-semibold text-[#D97706] tabular-nums-clean leading-none">
                  {pop.count}
                </div>
                <h3 className="mt-3 text-[18px] font-semibold text-[#141923]">
                  {pop.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#424956] leading-relaxed">
                  {pop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Корпоративные решения и Сервисы */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Корпоративные решения КОРП и ERP
          </h2>
          <p className="mt-3 text-[15.5px] text-[#424956]">
            Основная поставка идёт по прайсу, дополнительные лицензии и внедрение считаем отдельно.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {LICENSE_1C_CORP.map((item) => {
              const active = selectedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? 'border-[#1D3557] bg-[#EEF1F5]'
                      : 'border-[#DDE3EC] bg-white hover:border-[#1D3557]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-[20px] font-semibold text-[#141923]">
                        {item.title}
                      </h3>
                      <span className="text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
                        {item.priceText}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14.5px] text-[#424956] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EEF1F5] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem(item.id);
                      }}
                      className={`px-5 py-2.5 rounded-full text-[13.5px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                        active
                          ? 'bg-[#D97706] border-[#D97706] text-white hover:bg-[#B45309]'
                          : 'bg-[#F7F8FA] border-[#D5DCE6] text-[#141923] hover:border-[#1D3557] hover:bg-[#1D3557] hover:text-white'
                      }`}
                    >
                      {active ? 'В комплекте ✓' : 'Добавить в расчёт'}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCallback(`Расчёт комплекта: ${item.title}`);
                      }}
                      className="text-[13.5px] text-[#1D3557] hover:text-[#D97706] font-medium underline underline-offset-4 cursor-pointer"
                    >
                      Рассчитать комплект
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Сервисы */}
          <h2 className="mt-16 text-[28px] sm:text-[34px] font-semibold text-[#141923] tracking-[-0.025em]">
            ИТС, отчётность и контрагент
          </h2>
          <p className="mt-3 text-[15px] text-[#424956]">
            Стоимость зависит от тарифа (Базовый, ПРОФ, Отраслевой) и срока подписки: 1, 3, 6, 12 или 24 месяца.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LICENSE_1C_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[18px] font-semibold text-[#141923]">{srv.title}</h3>
                  <p className="mt-2 text-[14px] text-[#424956] leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCallback(`Подключение сервиса: ${srv.title}`)}
                  className="mt-5 text-left text-[13.5px] font-medium text-[#1D3557] hover:text-[#D97706] cursor-pointer"
                >
                  Узнать стоимость
                </button>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[13px] text-[#6C7584] leading-relaxed">
            Цены на типовые поставки подтверждены фактическими отгрузками 2026 года и указаны без НДС. Для КОРП, Розницы, Документооборота и сервисных подписок точная стоимость определяется после подбора конфигурации, числа лицензий и тарифа поддержки.
          </p>
        </div>
      </section>

      {/* Поставки с 2022 года */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
                Лицензии — не витрина, а поток
              </h2>
              <p className="mt-3 text-[15px] text-[#424956] leading-relaxed">
                Посчитано по внутреннему отчёту об отгрузках лицензий и сервисов 1С. Период: 16.08.2022–19.11.2026.
              </p>

              <div className="mt-8 pt-6 border-t border-[#E6EBF2]">
                <div className="text-[42px] font-semibold text-[#1D3557] tabular-nums-clean leading-none">
                  6 914 270 ₽
                </div>
                <div className="mt-2 text-[14.5px] text-[#6C7584]">
                  отгружено лицензий и сервисов за четыре года
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-[22px] font-semibold text-[#141923] tabular-nums-clean">187</div>
                  <div className="text-[12.5px] text-[#6C7584] mt-1">заказов на поставки</div>
                </div>
                <div>
                  <div className="text-[22px] font-semibold text-[#141923] tabular-nums-clean">109</div>
                  <div className="text-[12.5px] text-[#6C7584] mt-1">регномеров</div>
                </div>
                <div>
                  <div className="text-[22px] font-semibold text-[#141923] tabular-nums-clean">205</div>
                  <div className="text-[12.5px] text-[#6C7584] mt-1">позиций отгружено</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F7F8FA] rounded-2xl border border-[#DDE3EC] p-6 sm:p-8">
              <h3 className="text-[18px] font-semibold text-[#141923] mb-4">
                Отгрузки по годам
              </h3>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[12.5px] text-[#6C7584] border-b border-[#DDE3EC]">
                    <th className="pb-3 font-medium">Год</th>
                    <th className="pb-3 font-medium">Заказов</th>
                    <th className="pb-3 text-right font-medium">Сумма отгрузок</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EBF2] text-[15px]">
                  {LICENSE_1C_SHIPMENTS.map((row) => (
                    <tr key={row.year}>
                      <td className="py-3.5 font-semibold text-[#141923] tabular-nums-clean">{row.year}</td>
                      <td className="py-3.5 text-[#424956] tabular-nums-clean">{row.orders}</td>
                      <td className="py-3.5 text-right font-semibold text-[#141923] tabular-nums-clean">{row.amount}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-[#1D3557]">
                    <td className="pt-4 font-semibold text-[#1D3557]">Итого</td>
                    <td className="pt-4 font-semibold text-[#1D3557] tabular-nums-clean">187</td>
                    <td className="pt-4 text-right font-semibold text-[#1D3557] tabular-nums-clean">6 914 270 ₽</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-4 text-[12.5px] text-[#6C7584]">
                Данные внутреннего отчёта по отгрузкам за 2022–2026 годы, суммы по строке «Сумма документа». 2026 год по 19 ноября.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-[#131E30] text-white rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-[26px] font-semibold text-white">
                Подберём лицензию под задачу
              </h2>
              <p className="mt-2 text-[15px] text-white/75 max-w-[540px]">
                Расскажите, какая конфигурация и сколько рабочих мест. Предложим вариант и посчитаем стоимость.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={requestSelectedKit}
                className="px-7 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
              >
                Оставить заявку
              </button>
              <a
                href={BRAND.phoneHref}
                className="text-[15.5px] font-semibold text-white hover:text-[#F59E0B] tabular-nums-clean"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { BRAND } from '../data/siteData';
import { BITRIX_INCLUDED, BITRIX_PLANS, BITRIX_SHIPMENTS } from '../data/pagesData';

interface LicensesBitrixPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

function formatPrice(n: number): string {
  return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
}

export function LicensesBitrixPage({ onNavigate, onOpenCallback }: LicensesBitrixPageProps) {
  const [billing, setBilling] = useState<'year' | 'month'>('year');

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
            <span className="text-[#141923] font-medium">Лицензии Битрикс24</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
                Тарифы Битрикс24 под размер команды
              </h1>
              <p className="mt-5 text-[16px] text-[#424956] leading-[1.6] max-w-[600px]">
                CRM, задачи, диск, календарь, автоматизация и аналитика. Подберём тариф, поможем с внедрением и продлением. Цены с официального сайта Битрикс24 на 23.11.2026.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCallback('Подбор тарифа Битрикс24')}
                  className="px-7 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                >
                  Подобрать тариф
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
                  src="/images/hero/hero-bitrix24.png?v=12"
                  alt="Тарифы Битрикс24"
                  className="w-full h-full object-contain select-none hero-3d-blend"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Тарифная сетка с переключателем периода */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Облачные тарифы
            </h2>

            <div className="inline-flex p-1 rounded-full bg-white border border-[#DDE3EC] self-start">
              <button
                type="button"
                onClick={() => setBilling('year')}
                className={`px-5 py-2 rounded-full text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer ${
                  billing === 'year'
                    ? 'bg-[#1D3557] text-white'
                    : 'text-[#424956] hover:text-[#141923]'
                }`}
              >
                Оплата за год (−20%)
              </button>
              <button
                type="button"
                onClick={() => setBilling('month')}
                className={`px-5 py-2 rounded-full text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer ${
                  billing === 'month'
                    ? 'bg-[#1D3557] text-white'
                    : 'text-[#424956] hover:text-[#141923]'
                }`}
              >
                Помесячно
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BITRIX_PLANS.map((plan) => {
              const price = billing === 'year' ? plan.yearlyMonthlyPrice : plan.monthlyPrice;
              const periodLabel = billing === 'year' ? 'за год' : 'помесячно';
              return (
                <article
                  key={plan.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between bg-white ${
                    plan.recommended ? 'border-[#1D3557]' : 'border-[#DDE3EC]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[20px] font-semibold text-[#141923]">{plan.name}</h3>
                      {plan.recommended && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#D97706] text-white text-[11.5px] font-medium">
                          Популярный
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[13px] text-[#6C7584]">{plan.subtitle}</div>

                    <div className="mt-5 pt-5 border-t border-[#EEF1F5]">
                      <div className="text-[28px] font-semibold text-[#1D3557] tabular-nums-clean leading-none">
                        {formatPrice(price)}
                        <span className="text-[14px] font-normal text-[#6C7584] ml-1">/мес</span>
                      </div>
                      <div className="mt-2 text-[12.5px] text-[#6C7584] tabular-nums-clean">
                        {billing === 'year'
                          ? `Помесячно: ${formatPrice(plan.monthlyPrice)}/мес`
                          : `При оплате за год: ${formatPrice(plan.yearlyMonthlyPrice)}/мес`}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-[14px] text-[#424956]">
                      <li className="font-semibold text-[#141923]">{plan.users}</li>
                      <li>{plan.disk}</li>
                      {plan.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenCallback(
                        `Битрикс24 «${plan.name}» (${periodLabel}, ${formatPrice(price)}/мес)`
                      )
                    }
                    className={`mt-6 w-full py-3 rounded-full text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#1D3557] hover:bg-[#152842] text-white'
                        : 'border border-[#D5DCE6] hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557]'
                    }`}
                  >
                    Выбрать тариф
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-[13px] text-[#6C7584]">
            Цены с официального сайта Битрикс24 на 23.11.2026. Точная стоимость и условия указаны в личном кабинете Битрикс24.
          </p>
        </div>
      </section>

      {/* Продление и BitrixGPT */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[740px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Продление тарифа и отдельные подписки
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
              Продление тарифа считается по действующему прайсу Битрикс24 на дату продления и зависит от тарифа и срока. Отдельно продлевается подписка BitrixGPT + Маркетплейс: это другой продукт и другой счёт.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC]">
              <h3 className="text-[21px] font-semibold text-[#141923]">Продление тарифа</h3>
              <p className="mt-3 text-[14.5px] text-[#424956] leading-relaxed">
                «Базовый», «Стандартный», «Профессиональный» и «Энтерпрайз» продлеваем на 1, 3, 6 или 12 месяцев. Стоимость идёт по прайсу Битрикс24 на дату продления, при оплате за год действует скидка. Точную сумму фиксируем в счёте до оплаты.
              </p>
              <button
                type="button"
                onClick={() => onOpenCallback('Продление тарифа Битрикс24')}
                className="mt-6 px-5 py-2.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[13.5px] font-medium cursor-pointer"
              >
                Запросить счёт на продление
              </button>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[21px] font-semibold text-[#141923]">
                    BitrixGPT + Маркетплейс
                  </h3>
                  <span className="text-[20px] font-semibold text-[#D97706] tabular-nums-clean">
                    1 000 ₽/мес
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] text-[#424956] leading-relaxed">
                  Отдельная подписка: AI-помощник BitrixGPT и доступ к приложениям Маркетплейса. В тариф CRM не входит и продлевается отдельно.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCallback('Подписка BitrixGPT + Маркетплейс')}
                className="mt-6 self-start px-5 py-2.5 rounded-full border border-[#D5DCE6] bg-white hover:border-[#1D3557] text-[#141923] text-[13.5px] font-medium cursor-pointer"
              >
                Подключить подписку
              </button>
            </div>
          </div>

          <p className="mt-5 text-[13px] text-[#6C7584]">
            Продление тарифа и подписка BitrixGPT + Маркетплейс являются разными продуктами и выставляются разными счетами. Не суммируем их в одну строку.
          </p>
        </div>
      </section>

      {/* Что по Битриксу уже отгружали */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[740px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
              Что по Битриксу уже отгружали
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
              16 позиций по линии «1С-Битрикс» во внутреннем отчёте об отгрузках за 2022–2026 годы: лицензии Битрикс24, «1С-Битрикс: Управление сайтом» и шаблоны сайтов.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {BITRIX_SHIPMENTS.map((sh) => (
              <div
                key={sh.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6"
              >
                <div className="text-[12.5px] text-[#6C7584]">{sh.date}</div>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-[19px] font-semibold text-[#141923]">{sh.title}</h3>
                  <span className="text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
                    {sh.amount}
                  </span>
                </div>
                <p className="mt-2.5 text-[14px] text-[#424956] leading-relaxed">{sh.note}</p>
              </div>
            ))}
          </div>

          {/* Не только лицензия */}
          <h2 className="mt-16 text-[28px] sm:text-[34px] font-semibold text-[#141923] tracking-[-0.025em]">
            Не только лицензия
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {BITRIX_INCLUDED.map((inc) => (
              <div
                key={inc.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6"
              >
                <h3 className="text-[19px] font-semibold text-[#141923]">{inc.title}</h3>
                <p className="mt-2 text-[14.5px] text-[#424956] leading-relaxed">
                  {inc.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#131E30] text-white rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-[26px] font-semibold text-white">
                Подберём тариф и внедрение
              </h2>
              <p className="mt-2 text-[15px] text-white/75 max-w-[540px]">
                Расскажите о команде и задачах. Предложим лицензию, продление и план запуска.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCallback('Подбор тарифа и внедрение Битрикс24')}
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

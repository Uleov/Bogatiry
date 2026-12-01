import { useState, FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND } from '../data/siteData';
import {
  COOP_COMPARISON,
  COOP_FAQ,
  COOP_PAINS,
  COOP_PILLARS,
  COOP_ROLES,
  COOP_ROUTE,
  COOP_SCALE,
  PORTFOLIO_ALL_PROJECTS,
  PORTFOLIO_DEEP_CASES,
} from '../data/pagesData';

interface CooperationPageProps {
  onNavigate: (path: string) => void;
  onOpenLegal: (type: 'privacy' | 'consent') => void;
}

export function CooperationPage({ onNavigate, onOpenLegal }: CooperationPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [role, setRole] = useState(COOP_ROLES[0].title);
  const [experience, setExperience] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const featuredProjects = [
    { tag: PORTFOLIO_DEEP_CASES[0].tag, title: PORTFOLIO_DEEP_CASES[0].title, budget: PORTFOLIO_DEEP_CASES[0].budget, description: '13 заказов-нарядов за 2026: склад, закупки, продажи, производство, ЗУП → КА, интеграция с Битрикс24. Запуск за 3 месяца.' },
    { tag: PORTFOLIO_ALL_PROJECTS[0].tag, title: PORTFOLIO_ALL_PROJECTS[0].title, budget: PORTFOLIO_ALL_PROJECTS[0].budget, description: PORTFOLIO_ALL_PROJECTS[0].description },
    { tag: PORTFOLIO_DEEP_CASES[1].tag, title: 'Производитель воды и соков', budget: PORTFOLIO_DEEP_CASES[1].budget, description: '4 автоматизированные линии, 20 SKU, 3 000–10 000 единиц в день. Прямая интеграция 1С с «Честным знаком» без промежуточного модуля.' },
    { tag: PORTFOLIO_ALL_PROJECTS[1].tag, title: PORTFOLIO_ALL_PROJECTS[1].title, budget: PORTFOLIO_ALL_PROJECTS[1].budget, description: PORTFOLIO_ALL_PROJECTS[1].description },
    { tag: PORTFOLIO_ALL_PROJECTS[2].tag, title: PORTFOLIO_ALL_PROJECTS[2].title, budget: PORTFOLIO_ALL_PROJECTS[2].budget, description: PORTFOLIO_ALL_PROJECTS[2].description },
    { tag: PORTFOLIO_ALL_PROJECTS[3].tag, title: PORTFOLIO_ALL_PROJECTS[3].title, budget: PORTFOLIO_ALL_PROJECTS[3].budget, description: PORTFOLIO_ALL_PROJECTS[3].description },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Укажите имя и телефон или Telegram для связи.');
      return;
    }
    if (!consent) {
      setError('Отметьте согласие на обработку персональных данных.');
      return;
    }
    setError('');
    setSent(true);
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
            <span className="text-[#141923] font-medium">Специалистам</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
                Работайте на себя. Без франшизы и потолка.
              </h1>
              <p className="mt-5 text-[16px] text-[#424956] leading-[1.6] max-w-[600px]">
                Кооператив для 1С-архитекторов, разработчиков и внедренцев. Вы получаете 60–80% от суммы проекта, видите финансы в реальном времени и влияете на решения: один голос на члена.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#join-form"
                  className="px-7 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out"
                >
                  Обсудить вступление
                </a>
                <a
                  href="#coop-model"
                  className="px-6 py-3.5 rounded-full border border-[#D5DCE6] bg-white hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557] text-[14.5px] font-medium transition-colors duration-150 ease-out"
                >
                  Как устроена модель
                </a>
              </div>
            </div>

            {/* Прозрачная карточка распределения сделки */}
            <div className="lg:col-span-5">
              <div className="bg-[#131E30] text-white rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="text-white/70">Сделка, 1С:КА</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D97706] text-white font-medium">
                    Оплачено
                  </span>
                </div>

                <div className="mt-4 text-[32px] font-semibold text-white tabular-nums-clean leading-none">
                  2 454 500 ₽
                </div>
                <div className="mt-1.5 text-[13.5px] text-[#F59E0B] font-medium">
                  60–80% исполнителю
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-white/[0.07] flex items-center justify-between text-[14px]">
                    <span className="text-white/85">Исполнитель</span>
                    <span className="font-semibold text-[#F59E0B] tabular-nums-clean">60–80%</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.04] flex items-center justify-between text-[14px]">
                    <span className="text-white/75">Фонды кооператива</span>
                    <span className="text-white/75">остаток</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.04] flex items-center justify-between text-[14px]">
                    <span className="text-white/75">Общее распределение</span>
                    <span className="text-white/75">остаток</span>
                  </div>
                </div>

                <p className="mt-5 text-[12.5px] text-white/65 leading-relaxed">
                  Начисление происходит автоматически при статусе «Оплачено» в Битрикс24.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Знакомая картина? */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
            Специалист делает проект. Прибыль забирает система.
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {COOP_PAINS.map((pain, idx) => (
              <div
                key={pain}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-5 flex flex-col justify-between"
              >
                <span className="text-[13px] font-semibold text-[#D97706] tabular-nums-clean">
                  0{idx + 1}
                </span>
                <p className="mt-4 text-[14px] text-[#424956] leading-relaxed">{pain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Модель и Сравнение */}
      <section id="coop-model" className="section-rule bg-white py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[700px]">
            <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              Специалист не ресурс, а собственник результата
            </h2>
            <p className="mt-3 text-[15.5px] text-[#424956]">
              Кооператив является формой совместной работы. Доход формируется только от реально выполненных проектов.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {COOP_PILLARS.map((pl) => (
              <div
                key={pl.title}
                className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC]"
              >
                <div className="text-[34px] font-semibold text-[#1D3557] tabular-nums-clean leading-none">
                  {pl.value}
                </div>
                <h3 className="mt-4 text-[19px] font-semibold text-[#141923]">{pl.title}</h3>
                <p className="mt-2.5 text-[14.5px] text-[#424956] leading-relaxed">
                  {pl.description}
                </p>
              </div>
            ))}
          </div>

          {/* Таблица сравнения */}
          <div className="mt-14">
            <h2 className="text-[26px] sm:text-[32px] font-semibold text-[#141923] tracking-[-0.025em]">
              Кооператив vs типовой франчайзи 1С
            </h2>

            <div className="mt-6 bg-white rounded-2xl border border-[#DDE3EC] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#F7F8FA] border-b border-[#DDE3EC] text-[13px] text-[#6C7584]">
                    <th className="py-4 px-6 font-medium">Критерий</th>
                    <th className="py-4 px-6 font-medium">Типовой франчайзи</th>
                    <th className="py-4 px-6 font-semibold text-[#1D3557]">Богатыри в IT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EBF2] text-[14.5px]">
                  {COOP_COMPARISON.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-4 px-6 font-medium text-[#141923]">{row.criterion}</td>
                      <td className="py-4 px-6 text-[#6C7584]">{row.franch}</td>
                      <td className="py-4 px-6 font-semibold text-[#1D3557]">{row.coop}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* От заявки до выплаты (6 шагов) */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            От заявки до выплаты
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COOP_ROUTE.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6"
              >
                <span className="inline-flex w-9 h-9 rounded-full bg-[#1D3557] text-white text-[13px] font-semibold items-center justify-center tabular-nums-clean">
                  {step.num}
                </span>
                <h3 className="mt-4 text-[18px] font-semibold text-[#141923]">{step.title}</h3>
                <p className="mt-2 text-[14px] text-[#424956] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Проекты и Масштаб */}
      <section className="section-rule bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Проекты, на которых вы будете работать
          </h2>
          <p className="mt-3 text-[15.5px] text-[#424956]">
            Реальные внедрения с бюджетом, сроками и ответственностью перед бизнесом.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((pr) => (
              <div
                key={pr.title}
                className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12.5px] text-[#6C7584]">{pr.tag}</div>
                  <h3 className="mt-2 text-[19px] font-semibold text-[#141923]">{pr.title}</h3>
                  <div className="mt-2 text-[20px] font-semibold text-[#1D3557] tabular-nums-clean">
                    {pr.budget}
                  </div>
                  <p className="mt-3 text-[14px] text-[#424956] leading-relaxed">
                    {pr.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Масштаб */}
          <div className="mt-14 pt-10 border-t border-[#E6EBF2]">
            <h2 className="text-[26px] sm:text-[32px] font-semibold text-[#141923]">
              Масштаб, который можно проверить
            </h2>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {COOP_SCALE.map((s) => (
                <div key={s.label}>
                  <div className="text-[22px] sm:text-[24px] font-semibold text-[#1D3557] tabular-nums-clean leading-tight">
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-[13px] text-[#6C7584] leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Роли + FAQ + Форма вступления */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] tracking-[-0.025em]">
            Кому подойдёт кооператив
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COOP_ROLES.map((r) => (
              <div
                key={r.title}
                className="bg-white rounded-2xl border border-[#DDE3EC] p-6"
              >
                <h3 className="text-[19px] font-semibold text-[#141923]">{r.title}</h3>
                <p className="mt-2 text-[14.5px] text-[#424956] leading-relaxed">
                  {r.description}
                </p>
              </div>
            ))}
          </div>

          {/* FAQ Аккордеон */}
          <div className="mt-16 max-w-[820px]">
            <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#141923] tracking-[-0.025em]">
              Честные ответы на прямые вопросы
            </h2>

            <div className="mt-6 divide-y divide-[#DDE3EC] border-t border-b border-[#DDE3EC]">
              {COOP_FAQ.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[17px] font-semibold text-[#141923]">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1D3557] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-[15px] text-[#424956] leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Форма вступления */}
          <div id="join-form" className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-24">
            <div className="lg:col-span-5">
              <h2 className="text-[30px] sm:text-[38px] font-semibold text-[#141923] leading-[1.12]">
                Обсудить вступление
              </h2>
              <p className="mt-4 text-[15.5px] text-[#424956] leading-relaxed">
                Оставьте контакты. Расскажем про модель, роли, паевой взнос и условия. 30 минут знакомства, без обязательств.
              </p>

              <div className="mt-6 space-y-2 text-[14.5px] text-[#424956]">
                <div className="font-semibold text-[#141923]">Алексей Ботиков</div>
                <div>Функциональный архитектор 1С</div>
                <div className="pt-2 flex flex-wrap gap-4">
                  <a href={BRAND.phoneHref} className="font-semibold text-[#1D3557] hover:underline tabular-nums-clean">
                    {BRAND.phoneDisplay}
                  </a>
                  <a href={BRAND.telegramUrl} target="_blank" rel="noreferrer" className="font-semibold text-[#D97706] hover:underline">
                    Telegram {BRAND.telegramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-[#1D3557] p-6 sm:p-8">
                {sent ? (
                  <div className="py-8 text-center">
                    <h3 className="text-[22px] font-semibold text-[#141923]">
                      Заявка отправлена
                    </h3>
                    <p className="mt-3 text-[15px] text-[#424956]">
                      Спасибо, {name}. Свяжемся по контакту {contact} и договоримся о 30-минутном знакомстве.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setContact('');
                        setExperience('');
                      }}
                      className="mt-6 px-6 py-3 rounded-full border border-[#1D3557] text-[#1D3557] text-[14px] font-medium cursor-pointer"
                    >
                      Отправить ещё раз
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="coop-name" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                          Имя *
                        </label>
                        <input
                          id="coop-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px]"
                        />
                      </div>
                      <div>
                        <label htmlFor="coop-contact" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                          Телефон или Telegram *
                        </label>
                        <input
                          id="coop-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+7 950 000-00-00 или @username"
                          className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] placeholder:text-[#98A2B3]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="coop-role" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                        Основная роль
                      </label>
                      <select
                        id="coop-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] bg-white"
                      >
                        {COOP_ROLES.map((r) => (
                          <option key={r.title} value={r.title}>
                            {r.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="coop-exp" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                        Опыт и конфигурации
                      </label>
                      <textarea
                        id="coop-exp"
                        rows={3}
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="Какие конфигурации знаете, какие проекты вели"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] placeholder:text-[#98A2B3] resize-none"
                      />
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#1D3557] cursor-pointer shrink-0"
                      />
                      <span className="text-[12.5px] text-[#6C7584] leading-relaxed">
                        Я даю{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('consent')}
                          className="text-[#1D3557] underline cursor-pointer"
                        >
                          согласие на обработку персональных данных
                        </button>{' '}
                        в соответствии с{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('privacy')}
                          className="text-[#1D3557] underline cursor-pointer"
                        >
                          политикой конфиденциальности
                        </button>
                        .
                      </span>
                    </label>

                    {error && (
                      <div role="alert" className="p-3 rounded-xl bg-[#FFF2F2] text-[#B42318] text-[13px] font-medium">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                    >
                      Обсудить вступление
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

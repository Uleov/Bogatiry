import { useState, FormEvent } from 'react';
import { CONTACTS_INFO } from '../data/pagesData';

interface ContactsPageProps {
  onNavigate: (path: string) => void;
  onOpenLegal: (type: 'privacy' | 'consent') => void;
}

export function ContactsPage({ onNavigate, onOpenLegal }: ContactsPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedRequisites, setCopiedRequisites] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Укажите имя и телефон для связи.');
      return;
    }
    if (!consent) {
      setError('Отметьте согласие на обработку персональных данных.');
      return;
    }
    setError('');
    setSent(true);
  };

  const copyRequisites = () => {
    const text = [
      CONTACTS_INFO.legal.operator,
      `ИНН: ${CONTACTS_INFO.legal.inn}`,
      `ОГРНИП: ${CONTACTS_INFO.legal.ogrnip}`,
      `Адрес: ${CONTACTS_INFO.legal.address}`,
      `Реквизиты: ${CONTACTS_INFO.legal.bank}`,
    ].join('\n');
    navigator.clipboard?.writeText(text);
    setCopiedRequisites(true);
    setTimeout(() => setCopiedRequisites(false), 2500);
  };

  const channels = [
    {
      label: 'Челябинск',
      value: CONTACTS_INFO.chelyabinskPhone,
      href: CONTACTS_INFO.chelyabinskHref,
      note: 'Алексей Ботиков, функциональный архитектор 1С',
      external: false,
    },
    {
      label: 'Краснодар',
      value: CONTACTS_INFO.krasnodarPhone,
      href: CONTACTS_INFO.krasnodarHref,
      note: 'Работаем с компаниями по всей России',
      external: false,
    },
    {
      label: 'E-mail',
      value: CONTACTS_INFO.email,
      href: `mailto:${CONTACTS_INFO.email}`,
      note: 'Для запросов, КП и документов',
      external: false,
    },
    {
      label: 'Telegram',
      value: CONTACTS_INFO.telegramPersonal,
      href: CONTACTS_INFO.telegramPersonalUrl,
      note: 'Быстрый канал для вопросов и заявок',
      external: true,
    },
    {
      label: 'Telegram-канал',
      value: CONTACTS_INFO.telegramChannel,
      href: CONTACTS_INFO.telegramChannelUrl,
      note: 'Новости, кейсы и разборы задач',
      external: true,
    },
    {
      label: 'Telegram-бот',
      value: CONTACTS_INFO.telegramBot,
      href: CONTACTS_INFO.telegramBotUrl,
      note: 'Быстрая заявка и вопросы',
      external: true,
    },
    {
      label: 'Линия поддержки 1С',
      value: 'Подключиться в 1С-Коннект',
      href: CONTACTS_INFO.connect1CUrl,
      note: 'Вопросы по 1С и сопровождению',
      external: true,
    },
    {
      label: 'Линия поддержки Битрикс24',
      value: 'Подключиться в 1С-Коннект',
      href: CONTACTS_INFO.connectBitrixUrl,
      note: 'Вопросы по Битрикс24 и порталу',
      external: true,
    },
  ];

  return (
    <div className="bg-white">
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
            <span className="text-[#141923] font-medium">Контакты</span>
          </nav>

          <div className="max-w-[780px]">
            <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em]">
              Поможем с решением задачи любой сложности
            </h1>
            <p className="mt-5 text-[16px] text-[#424956] leading-[1.6]">
              Работаем по всей России. Офисы в Челябинске и Краснодаре. Оставьте заявку, напишите в Telegram или подключитесь к линии поддержки в 1С-Коннект.
            </p>
          </div>

          {/* 8 каналов связи */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noreferrer' : undefined}
                className="group p-6 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12.5px] font-medium text-[#6C7584]">{ch.label}</div>
                  <div className="mt-2 text-[17px] font-semibold text-[#141923] group-hover:text-[#1D3557] tabular-nums-clean leading-snug">
                    {ch.value}
                  </div>
                </div>
                <div className="mt-4 text-[13px] text-[#6C7584] leading-snug">
                  {ch.note}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Форма + Реквизиты */}
      <section className="section-rule bg-[#F7F8FA] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#141923] leading-[1.12]">
                Оставьте контакты
              </h2>
              <p className="mt-3 text-[15.5px] text-[#424956] leading-relaxed">
                Опишите задачу. Вернёмся с вопросами и предложим время диагностики. Работаем по договору, с тестовой копией базы и соглашением о конфиденциальности.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#DDE3EC] p-6 space-y-2.5 text-[13.5px] text-[#424956]">
              <div className="text-[15px] font-semibold text-[#141923] mb-2">
                Реквизиты
              </div>
              <div>{CONTACTS_INFO.legal.operator}</div>
              <div className="tabular-nums-clean">ИНН: {CONTACTS_INFO.legal.inn}</div>
              <div className="tabular-nums-clean">ОГРНИП: {CONTACTS_INFO.legal.ogrnip}</div>
              <div>Адрес: {CONTACTS_INFO.legal.address}</div>
              <div className="tabular-nums-clean">{CONTACTS_INFO.legal.bank}</div>

              <button
                type="button"
                onClick={copyRequisites}
                className="mt-3 px-4 py-2 rounded-full border border-[#D5DCE6] hover:border-[#1D3557] text-[#141923] text-[13px] font-medium transition-colors duration-150 ease-out cursor-pointer"
              >
                {copiedRequisites ? 'Реквизиты скопированы' : 'Скопировать реквизиты'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#1D3557] p-6 sm:p-8">
              {sent ? (
                <div className="py-8 text-center">
                  <h3 className="text-[22px] font-semibold text-[#141923]">Заявка принята</h3>
                  <p className="mt-3 text-[15px] text-[#424956]">
                    Спасибо, {name}. Свяжемся по номеру {phone} и предложим время диагностики.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setComment('');
                    }}
                    className="mt-6 px-6 py-3 rounded-full border border-[#1D3557] text-[#1D3557] text-[14px] font-medium cursor-pointer"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <h3 className="text-[22px] font-semibold text-[#141923]">
                    Написать команде
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                        Имя *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                        Телефон *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+7 950 000-00-00"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] placeholder:text-[#98A2B3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                      E-mail
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.ru"
                      className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] placeholder:text-[#98A2B3]"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-comment" className="block text-[13px] font-medium text-[#424956] mb-1.5">
                      Задача или промокод
                    </label>
                    <textarea
                      id="c-comment"
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Конфигурация 1С, число юрлиц, что нужно сделать"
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
                      в соответствии с 152-ФЗ и{' '}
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
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

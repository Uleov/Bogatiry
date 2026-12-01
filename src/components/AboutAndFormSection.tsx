import { useState, FormEvent } from 'react';
import { ABOUT_CARDS, BRAND } from '../data/siteData';

interface AboutAndFormSectionProps {
  onOpenLegal: (type: 'privacy' | 'consent') => void;
  onOpenChat: () => void;
}

export function AboutAndFormSection({
  onOpenLegal,
  onOpenChat,
}: AboutAndFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Укажите имя и телефон для связи.');
      return;
    }
    if (!consent) {
      setError('Отметьте согласие на обработку персональных данных (152-ФЗ).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <section id="about" className="section-rule bg-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="max-w-[740px]">
            <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              Богатыри в IT
            </h2>
            <p className="mt-4 text-[16px] text-[#424956] leading-relaxed">
              Функциональный архитектор 1С, команда разработки, RPA и Битрикс24. Официальный партнёр 1С и Битрикс24.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CARDS.map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex flex-col justify-between"
              >
                <div>
                  <div className="text-[30px] sm:text-[32px] font-semibold text-[#141923] tracking-[-0.02em] leading-none tabular-nums-clean">
                    {card.value}
                  </div>
                  <div className="mt-3 text-[16px] font-semibold text-[#1D3557]">
                    {card.title}
                  </div>
                </div>
                <p className="mt-3 text-[14px] text-[#424956] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="zayavka" className="section-rule bg-[#F7F8FA] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
                Обсудим вашу задачу
              </h2>
              <p className="mt-4 text-[15.5px] text-[#424956] leading-relaxed">
                Оставьте контакты. Вернёмся с вопросами и предложим время диагностики. Или напишите Алексею в Telegram:{' '}
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#1D3557] hover:underline"
                >
                  {BRAND.telegramHandle}
                </a>
                .
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={BRAND.phoneHref}
                  className="block p-4 rounded-2xl bg-white border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out"
                >
                  <div className="text-[12.5px] text-[#6C7584]">Телефон</div>
                  <div className="mt-0.5 text-[16px] font-semibold text-[#141923] tabular-nums-clean">
                    {BRAND.phoneDisplay}
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="block p-4 rounded-2xl bg-white border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out"
                >
                  <div className="text-[12.5px] text-[#6C7584]">Электронная почта</div>
                  <div className="mt-0.5 text-[16px] font-semibold text-[#141923]">
                    {BRAND.email}
                  </div>
                </a>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14px] font-medium transition-colors duration-150 ease-out"
                  >
                    Написать в Telegram
                  </a>

                  <button
                    type="button"
                    onClick={onOpenChat}
                    className="px-6 py-3 rounded-full bg-white border border-[#D5DCE6] hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557] text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                  >
                    Открыть чат
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#1D3557] rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
                {submitted ? (
                  <div className="py-8 text-center">
                    <h3 className="text-[22px] font-semibold text-[#141923]">
                      Заявка принята
                    </h3>
                    <p className="mt-3 text-[15px] text-[#424956] max-w-[420px] mx-auto leading-relaxed">
                      Мы получили запрос от {name} и свяжемся по номеру{' '}
                      <span className="font-semibold text-[#141923] tabular-nums-clean">{phone}</span>, чтобы согласовать время диагностики.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setComment('');
                      }}
                      className="mt-6 px-6 py-3 rounded-full border border-[#1D3557] text-[#1D3557] hover:bg-[#1D3557] hover:text-white text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                    >
                      Отправить ещё одну заявку
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <h3 className="text-[22px] font-semibold text-[#141923] mb-2">
                      Запросить диагностику 1С
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="block text-[13px] font-medium text-[#424956] mb-1.5"
                        >
                          Имя *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] text-[#141923] transition-colors duration-150 ease-out"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="block text-[13px] font-medium text-[#424956] mb-1.5"
                        >
                          Телефон *
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+7 950 000-00-00"
                          className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] text-[#141923] placeholder:text-[#98A2B3] transition-colors duration-150 ease-out"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-[13px] font-medium text-[#424956] mb-1.5"
                      >
                        E-mail
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.ru"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] text-[#141923] placeholder:text-[#98A2B3] transition-colors duration-150 ease-out"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-comment"
                        className="block text-[13px] font-medium text-[#424956] mb-1.5"
                      >
                        Комментарий
                      </label>
                      <textarea
                        id="lead-comment"
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Конфигурация 1С, число юрлиц и текущая задача"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14.5px] text-[#141923] placeholder:text-[#98A2B3] transition-colors duration-150 ease-out resize-none"
                      />
                    </div>

                    <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#1D3557] rounded cursor-pointer shrink-0"
                      />
                      <span className="text-[12.5px] text-[#6C7584] leading-relaxed">
                        Я даю{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('consent')}
                          className="text-[#1D3557] underline underline-offset-2 hover:text-[#152842] cursor-pointer"
                        >
                          согласие на обработку персональных данных
                        </button>{' '}
                        в соответствии с 152-ФЗ и{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('privacy')}
                          className="text-[#1D3557] underline underline-offset-2 hover:text-[#152842] cursor-pointer"
                        >
                          политикой конфиденциальности
                        </button>
                        .
                      </span>
                    </label>

                    {error && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-[#FFF2F2] border border-[#F5C2C2] text-[13px] font-medium text-[#B42318]"
                      >
                        {error}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
                      >
                        Отправить заявку
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

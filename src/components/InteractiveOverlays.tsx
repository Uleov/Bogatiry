import { useState, useEffect, FormEvent } from 'react';
import { X, Send, Search } from 'lucide-react';
import {
  BRAND,
  CASES,
  CaseItem,
  NAV_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  ServiceItem,
} from '../data/siteData';
import { BITRIX_PLANS, LICENSE_1C_BASE, LICENSE_1C_CLIENT } from '../data/pagesData';

/* 1. Callback Modal */
interface CallbackModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
  onOpenLegal: (type: 'privacy' | 'consent') => void;
}

export function CallbackModal({
  open,
  initialSubject,
  onClose,
  onOpenLegal,
}: CallbackModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setComment(initialSubject ? initialSubject : '');
      setError('');
      setSent(false);
    }
  }, [open, initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Укажите имя и телефон для обратной связи.');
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
    <div
      className="fixed inset-0 z-50 bg-[#131E30]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Оставить заявку"
    >
      <div
        className="relative w-full max-w-[480px] bg-white rounded-2xl border border-[#1D3557] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#EEF1F5] flex items-center justify-center text-[#6C7584] hover:text-[#141923] transition-colors duration-150 ease-out cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <h3 className="text-[22px] font-semibold text-[#141923]">
              Заявка отправлена
            </h3>
            <p className="mt-3 text-[14.5px] text-[#424956] leading-relaxed">
              Вернёмся с вопросами и предложим удобное время диагностики (60–90 минут).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-8 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer"
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            <h3 className="text-[22px] font-semibold text-[#141923] leading-tight pr-8">
              Оставьте номер, и мы перезвоним
            </h3>

            <div>
              <label htmlFor="modal-name" className="block text-[12.5px] font-medium text-[#424956] mb-1">
                ФИО *
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14px]"
              />
            </div>

            <div>
              <label htmlFor="modal-company" className="block text-[12.5px] font-medium text-[#424956] mb-1">
                Компания
              </label>
              <input
                id="modal-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14px]"
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-[12.5px] font-medium text-[#424956] mb-1">
                Телефон *
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 950 000-00-00"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14px] placeholder:text-[#98A2B3]"
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-[12.5px] font-medium text-[#424956] mb-1">
                E-mail
              </label>
              <input
                id="modal-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.ru"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14px] placeholder:text-[#98A2B3]"
              />
            </div>

            <div>
              <label htmlFor="modal-comment" className="block text-[12.5px] font-medium text-[#424956] mb-1">
                Задача
              </label>
              <textarea
                id="modal-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5DCE6] focus:border-[#1D3557] focus:outline-none text-[14px] resize-none"
              />
            </div>

            <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#1D3557] shrink-0 cursor-pointer"
              />
              <span className="text-[12px] text-[#6C7584] leading-relaxed">
                Я даю{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal('consent')}
                  className="text-[#1D3557] underline cursor-pointer"
                >
                  согласие
                </button>{' '}
                на обработку персональных данных в соответствии с{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-[#1D3557] underline cursor-pointer"
                >
                  политикой конфиденциальности
                </button>
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className="p-2.5 rounded-xl bg-[#FFF2F2] text-[#B42318] text-[12.5px] font-medium"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
            >
              Перезвоните мне
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* 2. Case Detail Modal */
interface CaseModalProps {
  item: CaseItem | null;
  onClose: () => void;
  onDiscuss: (subject: string) => void;
}

export function CaseModal({ item, onClose, onDiscuss }: CaseModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#131E30]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[640px] bg-white rounded-2xl border border-[#1D3557] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#EEF1F5] border-b border-[#DDE3EC] flex items-start justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#D5DCE6] text-[12px] font-medium text-[#1D3557]">
              {item.tag}
            </span>
            <h3 className="mt-3 text-[24px] font-semibold text-[#141923]">
              {item.title}
            </h3>
            <p className="mt-1 text-[13.5px] text-[#6C7584]">{item.industry}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-9 h-9 rounded-full bg-white border border-[#D5DCE6] hover:border-[#1D3557] flex items-center justify-center text-[#6C7584] hover:text-[#141923] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {item.metrics.map((m) => (
              <div
                key={m.label}
                className="p-4 rounded-xl bg-[#F7F8FA] border border-[#E6EBF2]"
              >
                <div className="text-[12px] text-[#6C7584]">{m.label}</div>
                <div className="mt-1 text-[17px] font-semibold text-[#141923] tabular-nums-clean">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          <ul className="space-y-2.5 list-disc pl-5 text-[14.5px] text-[#424956] leading-relaxed">
            {item.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            {item.architectureNodes.map((n, i) => (
              <span key={n} className="inline-flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-[#F7F8FA] border border-[#DDE3EC] font-medium text-[#141923]">
                  {n}
                </span>
                {i < item.architectureNodes.length - 1 && (
                  <span className="text-[#8B97A8]" aria-hidden="true">→</span>
                )}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EEF1F5] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscuss(`Похожий проект: ${item.title}`);
              }}
              className="px-6 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer"
            >
              Обсудить похожую задачу
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-[13.5px] font-medium text-[#6C7584] hover:text-[#141923] cursor-pointer"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Service Detail Modal */
interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onDiscuss: (subject: string) => void;
}

export function ServiceModal({ service, onClose, onDiscuss }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#131E30]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[560px] bg-white rounded-2xl border border-[#1D3557] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[26px] font-semibold text-[#141923]">
              {service.title}
            </h3>
            <div className="mt-1 text-[13.5px] text-[#6C7584]">
              {service.shortTag}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-9 h-9 rounded-full hover:bg-[#EEF1F5] flex items-center justify-center text-[#6C7584] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-[15px] text-[#424956] leading-relaxed">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2.5 list-disc pl-5 text-[14px] text-[#424956] leading-relaxed">
          {service.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className="mt-6 p-4 rounded-xl bg-[#EEF1F5] border border-[#D5DCE6] text-[13.5px] text-[#141923]">
          {service.outcome}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDiscuss(`Услуга: ${service.title}`);
            }}
            className="px-6 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14px] font-medium transition-colors duration-150 ease-out cursor-pointer"
          >
            Получить диагностику
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[13.5px] font-medium text-[#6C7584] hover:text-[#141923] cursor-pointer"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}

/* 4. Live Search Modal */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onSelectService: (s: ServiceItem) => void;
  onSelectCase: (c: CaseItem) => void;
}

export function SearchModal({
  open,
  onClose,
  onNavigate,
  onSelectService,
  onSelectCase,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedPages = NAV_ITEMS.filter((p) => !q || p.label.toLowerCase().includes(q));
  const matchedServices = SERVICES.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.shortTag.toLowerCase().includes(q)
  );
  const matchedCases = CASES.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.tag.toLowerCase().includes(q)
  );
  const matchedLicenses = [...LICENSE_1C_BASE, ...LICENSE_1C_CLIENT].filter(
    (l) =>
      q &&
      (l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.priceText.toLowerCase().includes(q))
  );
  const matchedBitrix = BITRIX_PLANS.filter(
    (b) => q && (b.name.toLowerCase().includes(q) || b.subtitle.toLowerCase().includes(q) || 'битрикс24'.includes(q))
  );
  const matchedSteps = PROCESS_STEPS.filter(
    (p) => q && (p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#131E30]/45 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Поиск по сайту"
    >
      <div
        className="w-full max-w-[620px] bg-white rounded-2xl border border-[#1D3557] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E6EBF2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1D3557] shrink-0" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            aria-label="Поиск по услугам, лицензиям и кейсам"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="1С:КА, Бухгалтерия, лицензии, Битрикс24, кооператив..."
            className="w-full text-[15px] text-[#141923] placeholder:text-[#98A2B3] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            className="w-8 h-8 rounded-full hover:bg-[#EEF1F5] flex items-center justify-center text-[#6C7584] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-5">
          {matchedPages.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Разделы</div>
              <div className="flex flex-wrap gap-2">
                {matchedPages.map((p) => (
                  <button
                    key={p.href}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(p.href);
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-[#F7F8FA] border border-[#DDE3EC] hover:border-[#1D3557] text-[13px] font-medium text-[#141923] cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedLicenses.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Лицензии 1С</div>
              <div className="space-y-1">
                {matchedLicenses.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('/1c_licence/');
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EEF1F5] flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-[14px] font-semibold text-[#141923]">{l.title}</span>
                    <span className="text-[13.5px] font-semibold text-[#1D3557] tabular-nums-clean">{l.priceText}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedBitrix.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Тарифы Битрикс24</div>
              <div className="space-y-1">
                {matchedBitrix.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('/bitrix_licenses/');
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EEF1F5] flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-[14px] font-semibold text-[#141923]">Битрикс24 «{b.name}»</span>
                    <span className="text-[13.5px] text-[#6C7584]">{b.users}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedServices.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Услуги</div>
              <div className="space-y-1">
                {matchedServices.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectService(s);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EEF1F5] transition-colors duration-150 ease-out cursor-pointer"
                  >
                    <div className="text-[14px] font-semibold text-[#141923]">{s.title}</div>
                    <div className="text-[12.5px] text-[#6C7584] line-clamp-1">{s.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedCases.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Кейсы</div>
              <div className="space-y-1">
                {matchedCases.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectCase(c);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EEF1F5] transition-colors duration-150 ease-out cursor-pointer"
                  >
                    <div className="text-[14px] font-semibold text-[#141923]">
                      {c.title}{' '}
                      <span className="text-[#1D3557] ml-1.5 tabular-nums-clean">{c.budget}</span>
                    </div>
                    <div className="text-[12.5px] text-[#6C7584] line-clamp-1">{c.summary}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedSteps.length > 0 && (
            <div>
              <div className="text-[12px] font-semibold text-[#6C7584] mb-2">Этапы проекта</div>
              <div className="space-y-1">
                {matchedSteps.map((st) => (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('/#process');
                    }}
                    className="w-full text-left block px-3.5 py-2.5 rounded-xl hover:bg-[#EEF1F5] cursor-pointer"
                  >
                    <div className="text-[14px] font-semibold text-[#141923]">
                      {st.num} {st.title}
                    </div>
                    <div className="text-[12.5px] text-[#6C7584]">{st.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedPages.length === 0 &&
            matchedServices.length === 0 &&
            matchedCases.length === 0 &&
            matchedLicenses.length === 0 &&
            matchedBitrix.length === 0 &&
            matchedSteps.length === 0 && (
              <div className="py-8 text-center text-[14px] text-[#6C7584]">
                По запросу «{query}» ничего не найдено. Попробуйте «1С:КА», «лицензии», «Битрикс24» или «RPA».
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

/* 5. Legal Info Modal */
interface LegalModalProps {
  type: 'privacy' | 'consent' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';
  return (
    <div
      className="fixed inset-0 z-50 bg-[#131E30]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[540px] bg-white rounded-2xl border border-[#1D3557] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[20px] font-semibold text-[#141923]">
            {isPrivacy
              ? 'Политика конфиденциальности'
              : 'Согласие на обработку персональных данных'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-8 h-8 rounded-full hover:bg-[#EEF1F5] flex items-center justify-center text-[#6C7584] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-[13.5px] text-[#424956] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Кооператив «Богатыри в IT» соблюдает требования Федерального закона № 152-ФЗ «О персональных данных».
              </p>
              <p>
                Контактные данные (имя, телефон, электронная почта и описание задачи) используются для подготовки к диагностике и связи по вашему обращению.
              </p>
              <p>
                По вопросам обработки данных пишите на{' '}
                <a href={`mailto:${BRAND.email}`} className="text-[#1D3557] font-medium underline">
                  {BRAND.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Отправляя заявку на сайте, вы даёте согласие на обработку указанных контактных данных (ФИО, телефон, e-mail, комментарий) для обратной связи, диагностики и подготовки предложения по услугам 1С и Битрикс24.
              </p>
              <p>
                Согласие можно отозвать в любой момент письмом на{' '}
                <a href={`mailto:${BRAND.email}`} className="text-[#1D3557] font-medium underline">
                  {BRAND.email}
                </a>
                .
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 px-6 py-2.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
        >
          Закрыть
        </button>
      </div>
    </div>
  );
}

/* 6. Floating Controls: Cookie Bar, Scroll-to-Top, Open Line Chat */
interface FloatingControlsProps {
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
  onOpenLegal: (type: 'privacy' | 'consent') => void;
}

interface ChatMessage {
  id: number;
  sender: 'team' | 'user';
  text: string;
}

export function FloatingControls({
  chatOpen,
  setChatOpen,
  onOpenLegal,
}: FloatingControlsProps) {
  const [showTop, setShowTop] = useState(false);
  const [showCookie, setShowCookie] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'team',
      text: 'Здравствуйте. На связи Алексей и Анна. Напишите, какая у вас конфигурация 1С и сколько юрлиц, и мы подскажем вариант решения.',
    },
  ]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
      if (window.scrollY > 180) {
        setShowCookie(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const sendMessage = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean) return;
    const nextId = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: nextId, sender: 'user', text: clean },
      {
        id: nextId + 1,
        sender: 'team',
        text: `Сообщение получено. Оставьте телефон в форме заявки на странице или напишите Алексею в Telegram (${BRAND.telegramHandle}).`,
      },
    ]);
    setInput('');
  };

  return (
    <>
      {showCookie && !cookieDismissed && (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto z-30 max-w-[440px] bg-[#EEF1F5] border border-[#D5DCE6] rounded-2xl px-4 py-3 shadow-[0_1px_2px_rgb(0_0_0/0.05)] flex items-center justify-between gap-3">
          <div className="text-[12.5px] text-[#424956] leading-snug">
            Мы используем cookie.{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-[#1D3557] underline cursor-pointer"
            >
              Политика конфиденциальности
            </button>
          </div>
          <button
            type="button"
            onClick={() => setCookieDismissed(true)}
            className="px-4 py-1.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[12px] font-medium transition-colors duration-150 ease-out cursor-pointer shrink-0"
          >
            Принять
          </button>
        </div>
      )}

      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-5 py-2.5 rounded-full bg-white border border-[#1D3557] text-[#1D3557] hover:bg-[#1D3557] hover:text-white text-[13px] font-medium shadow-[0_1px_2px_rgb(0_0_0/0.05)] transition-colors duration-150 ease-out cursor-pointer"
          >
            Наверх
          </button>
        )}

        {!chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="px-5 py-3 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[13.5px] font-medium shadow-[0_1px_2px_rgb(0_0_0/0.05)] transition-colors duration-150 ease-out cursor-pointer"
          >
            Чат с командой
          </button>
        )}
      </div>

      {chatOpen && (
        <div className="fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] sm:w-[360px] bg-white rounded-2xl border border-[#1D3557] shadow-[0_1px_2px_rgb(0_0_0/0.05)] overflow-hidden flex flex-col">
          <div className="px-5 py-4 bg-[#131E30] text-white flex items-center justify-between gap-3">
            <div>
              <div className="text-[14px] font-semibold">
                Открытая линия
              </div>
              <div className="text-[12px] text-white/70 mt-0.5">
                Алексей и Анна
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Свернуть чат"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 h-[240px] overflow-y-auto space-y-3 bg-[#F7F8FA]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                  msg.sender === 'team'
                    ? 'bg-white border border-[#DDE3EC] text-[#141923]'
                    : 'ml-auto bg-[#1D3557] text-white'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="px-4 py-2.5 bg-white border-t border-[#E8ECF2] flex flex-wrap gap-1.5">
            {['Нужна диагностика 1С', 'Объединить юрлица', 'Лицензии 1С'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => sendMessage(quick)}
                className="px-3 py-1 rounded-full bg-[#EEF1F5] hover:bg-[#1D3557] text-[12px] font-medium text-[#1D3557] hover:text-white transition-colors duration-150 ease-out cursor-pointer"
              >
                {quick}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-[#E6EBF2] flex items-center gap-2"
          >
            <input
              type="text"
              aria-label="Сообщение в чат"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Напишите сообщение"
              className="flex-1 px-3.5 py-2 text-[13.5px] bg-[#F7F8FA] border border-[#E2E7F0] rounded-full focus:outline-none focus:border-[#1D3557]"
            />
            <button
              type="submit"
              aria-label="Отправить сообщение"
              className="w-9 h-9 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors duration-150 ease-out"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

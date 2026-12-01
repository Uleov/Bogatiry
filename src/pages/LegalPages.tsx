import { useState } from 'react';
import { CONTACTS_INFO } from '../data/pagesData';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: LegalPageProps) {
  const [revoked, setRevoked] = useState(false);

  const handleRevokeCookie = () => {
    localStorage.removeItem('cookie_accepted');
    setRevoked(true);
  };

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-[880px] mx-auto px-6 sm:px-8">
        <nav aria-label="Хлебные крошки" className="text-[13px] text-[#6C7584] mb-6 flex items-center gap-2">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#1D3557] cursor-pointer">
            Главная
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#141923] font-medium">Политика конфиденциальности</span>
        </nav>

        <h1 className="text-[32px] sm:text-[40px] font-semibold text-[#1D3557] leading-tight">
          Политика конфиденциальности
        </h1>
        <p className="mt-4 text-[15px] text-[#424956] leading-relaxed">
          Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта bogatyrvit.ru (далее — Сайт).
        </p>

        <div className="mt-8 space-y-6 text-[14.5px] text-[#424956] leading-relaxed">
          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">1. Оператор персональных данных</h2>
            <p>Оператор: {CONTACTS_INFO.legal.operator}.</p>
            <p>ИНН: {CONTACTS_INFO.legal.inn}; ОГРНИП: {CONTACTS_INFO.legal.ogrnip}.</p>
            <p>Адрес: {CONTACTS_INFO.legal.address}.</p>
            <p>Телефон: {CONTACTS_INFO.chelyabinskPhone}; e-mail: {CONTACTS_INFO.email}.</p>
            <p>Банковские реквизиты: {CONTACTS_INFO.legal.bank}.</p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">2. Какие данные мы собираем</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>имя;</li>
              <li>телефон;</li>
              <li>адрес электронной почты;</li>
              <li>комментарий к заявке;</li>
              <li>технические данные: IP-адрес, cookie, сведения о браузере и устройстве.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">3. Цели обработки</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>обработка заявок и обратная связь;</li>
              <li>консультации и подготовка коммерческих предложений;</li>
              <li>улучшение работы Сайта и аналитика.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">4. Правовые основания</h2>
            <p>
              Обработка осуществляется на основании согласия субъекта персональных данных в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».
            </p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">5. Сроки обработки</h2>
            <p>Данные хранятся до достижения целей обработки или до отзыва согласия.</p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">6. Передача данных</h2>
            <p>
              Данные не передаются третьим лицам, за исключением случаев, предусмотренных законодательством, и сервисов, обеспечивающих работу Сайта (хостинг, аналитика).
            </p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">7. Cookie</h2>
            <p>
              Сайт использует технические и аналитические cookie. Аналитические cookie загружаются только после согласия в баннере cookie-файлов. Срок хранения аналитических cookie до 1 года.
            </p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">8. Права пользователя</h2>
            <p>
              Вы вправе запросить доступ к своим данным, их исправление или удаление, а также отозвать согласие, направив обращение на{' '}
              <a href={`mailto:${CONTACTS_INFO.email}`} className="text-[#1D3557] underline">
                {CONTACTS_INFO.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={handleRevokeCookie}
              className="mt-4 px-5 py-2.5 rounded-full border border-[#D5DCE6] hover:border-[#1D3557] text-[#141923] text-[13.5px] font-medium cursor-pointer"
            >
              {revoked ? 'Согласие на cookie отозвано' : 'Отозвать согласие на cookie'}
            </button>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">9. Изменения политики</h2>
            <p>Актуальная версия Политики всегда доступна на этой странице. Дата последнего обновления: 30.11.2026.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConsentPage({ onNavigate }: LegalPageProps) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-[880px] mx-auto px-6 sm:px-8">
        <nav aria-label="Хлебные крошки" className="text-[13px] text-[#6C7584] mb-6 flex items-center gap-2">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#1D3557] cursor-pointer">
            Главная
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#141923] font-medium">Согласие на обработку ПД</span>
        </nav>

        <h1 className="text-[32px] sm:text-[40px] font-semibold text-[#1D3557] leading-tight">
          Согласие на обработку персональных данных
        </h1>
        <p className="mt-4 text-[15px] text-[#424956] leading-relaxed">
          Настоящим я, субъект персональных данных, свободно, своей волей и в своём интересе даю согласие {CONTACTS_INFO.legal.operator} (ИНН {CONTACTS_INFO.legal.inn}, ОГРНИП {CONTACTS_INFO.legal.ogrnip}, адрес: {CONTACTS_INFO.legal.address}; банковские реквизиты: {CONTACTS_INFO.legal.bank}; далее — Оператор) на обработку моих персональных данных на условиях, изложенных ниже.
        </p>

        <div className="mt-8 space-y-6 text-[14.5px] text-[#424956] leading-relaxed">
          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">1. Перечень данных</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>фамилия, имя;</li>
              <li>номер телефона;</li>
              <li>адрес электронной почты;</li>
              <li>комментарий к заявке;</li>
              <li>технические данные (IP-адрес, cookie, сведения о браузере).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">2. Цели обработки</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>обработка заявки и обратная связь;</li>
              <li>консультации и подготовка коммерческих предложений;</li>
              <li>улучшение работы Сайта.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">3. Действия с данными</h2>
            <p>
              Сбор, запись, систематизация, накопление, хранение, уточнение, извлечение, использование, передача (в случаях, предусмотренных законом), обезличивание, блокирование, удаление, уничтожение.
            </p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">4. Срок действия согласия</h2>
            <p>Согласие действует до достижения целей обработки или до его отзыва.</p>
          </div>

          <div>
            <h2 className="text-[19px] font-semibold text-[#141923] mb-2">5. Отзыв согласия</h2>
            <p>
              Согласие может быть отозвано путём направления обращения на{' '}
              <a href={`mailto:${CONTACTS_INFO.email}`} className="text-[#1D3557] underline">
                {CONTACTS_INFO.email}
              </a>
              . Дата: 30.11.2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

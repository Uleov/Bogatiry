import { useState, useEffect } from 'react';
import { Search, X, Moon, Sun } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/siteData';
import { PageRoute } from '../lib/router';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
  onOpenSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({
  currentRoute,
  onNavigate,
  onOpenCallback,
  onOpenSearch,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const desktopLinks = [
    { label: 'Услуги', href: '/services/' },
    { label: 'Лицензии 1С', href: '/1c_licence/' },
    { label: 'Битрикс24', href: '/bitrix_licenses/' },
    { label: 'Кейсы', href: '/portfolio/' },
    { label: 'Специалистам', href: '/cooperation/' },
    { label: 'Контакты', href: '/contacts/' },
  ];

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b transition-colors duration-150 ease-out ${
        scrolled ? 'border-[#D5DCE6] shadow-[0_1px_2px_rgb(0_0_0/0.05)]' : 'border-[#E6EBF2]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-6">
        {/* Слева: 3 полоски меню (всегда видны, идеально круглые shrink-0) + логотип */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-[#F7F8FA] border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5 text-[#1D3557]" strokeWidth={2} />
            ) : (
              <span className="flex flex-col gap-1.5 w-5">
                <span className={`block h-[2px] w-full rounded-full ${isDark ? 'bg-[#E2E8F0]' : 'bg-[#1D3557]'}`} />
                <span className={`block h-[2px] w-full rounded-full ${isDark ? 'bg-[#E2E8F0]' : 'bg-[#1D3557]'}`} />
                <span className="block h-[2px] w-3.5 bg-[#D97706] rounded-full" />
              </span>
            )}
          </button>

          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="shrink-0"
          >
            <BrandMark inverted={isDark} />
          </a>
        </div>

        {/* По центру: просторная навигация на десктопе */}
        <nav aria-label="Основная навигация" className="hidden xl:flex items-center gap-1.5">
          {desktopLinks.map((item) => {
            const active = currentRoute === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-3.5 py-2 rounded-full text-[13.5px] font-medium transition-colors duration-150 ease-out whitespace-nowrap ${
                  active
                    ? 'bg-[#EEF1F5] text-[#1D3557] font-semibold'
                    : 'text-[#424956] hover:text-[#1D3557] hover:bg-[#F7F8FA]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Справа: идеально круглые поиск + тема (shrink-0) + телефон на 2xl + CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Поиск по сайту"
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-[#F7F8FA] border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#1D3557]" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={isDark ? 'Светлая тема' : 'Тёмная тема'}
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full bg-[#F7F8FA] border border-[#DDE3EC] hover:border-[#1D3557] transition-colors duration-150 ease-out cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#F59E0B]" strokeWidth={2} />
            ) : (
              <Moon className="w-4 h-4 text-[#1D3557]" strokeWidth={2} />
            )}
          </button>

          <a
            href={BRAND.phoneHref}
            className="hidden 2xl:inline-flex items-center pl-2 text-[14px] font-semibold text-[#141923] hover:text-[#D97706] tabular-nums-clean transition-colors duration-150 ease-out whitespace-nowrap"
          >
            {BRAND.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={() => onOpenCallback()}
            className="ml-1 px-5 py-2.5 shrink-0 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[13.5px] font-medium transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap"
          >
            Обсудить задачу
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#DDE3EC] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <nav aria-label="Все разделы сайта" className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`px-4 py-3 rounded-xl border text-[14.5px] font-medium transition-colors duration-150 ease-out ${
                      active
                        ? 'bg-[#1D3557] border-[#1D3557] text-white'
                        : 'bg-[#F7F8FA] border-[#E6EBF2] text-[#141923] hover:border-[#1D3557] hover:text-[#1D3557]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="lg:col-span-4 bg-[#F7F8FA] rounded-2xl p-6 border border-[#DDE3EC] space-y-4">
              <div className="text-[17px] font-semibold text-[#141923]">
                Диагностика контура за 60–90 минут
              </div>
              <p className="text-[13.5px] text-[#424956] leading-relaxed">
                Разберём, что тормозит учёт и производство, и предложим план объединения юрлиц в одной базе 1С.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={BRAND.phoneHref}
                  className="text-[14.5px] font-semibold text-[#1D3557] hover:underline tabular-nums-clean"
                >
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-[13px] font-medium transition-colors duration-150 ease-out"
                >
                  Telegram {BRAND.telegramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

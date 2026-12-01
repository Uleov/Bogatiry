import { BRAND, NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#131E30] text-white pt-12 pb-10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="hidden md:block text-[13px] text-white/65">
            {BRAND.partnerLabel}
          </div>

          <a href="/" onClick={(e) => handleNav(e, '/')} className="shrink-0">
            <BrandMark inverted />
          </a>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a
              href={BRAND.phoneHref}
              className="text-[15px] font-semibold text-white hover:text-[#F59E0B] transition-colors duration-150 ease-out tabular-nums-clean"
            >
              {BRAND.phoneDisplay}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[14px] text-white/75 hover:text-[#F59E0B] transition-colors duration-150 ease-out"
            >
              {BRAND.email}
            </a>
          </div>
        </div>

        <nav
          aria-label="Навигация в подвале"
          className="py-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="text-[14px] font-medium text-white/85 hover:text-[#F59E0B] transition-colors duration-150 ease-out"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-center pb-8">
          <a
            href={BRAND.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full border border-[#F59E0B]/70 text-[#F59E0B] hover:bg-[#D97706] hover:border-[#D97706] hover:text-white text-[13px] font-semibold transition-colors duration-150 ease-out"
          >
            Telegram {BRAND.telegramHandle}
          </a>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-white/60">
          <div>{BRAND.copyright}</div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/privacy/"
              onClick={(e) => handleNav(e, '/privacy/')}
              className="hover:text-[#F59E0B] transition-colors duration-150 ease-out"
            >
              Политика конфиденциальности
            </a>
            <a
              href="/consent/"
              onClick={(e) => handleNav(e, '/consent/')}
              className="hover:text-[#F59E0B] transition-colors duration-150 ease-out"
            >
              Согласие на обработку ПД
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

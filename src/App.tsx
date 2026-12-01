import { useState, useEffect, useCallback } from 'react';
import { CaseItem, ServiceItem } from './data/siteData';
import { normalizePath, PAGE_TITLES, PageRoute } from './lib/router';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CasesSection } from './components/CasesSection';
import { NumbersSection } from './components/NumbersSection';
import { ProcessAndChaosSection } from './components/ProcessAndChaosSection';
import { AboutAndFormSection } from './components/AboutAndFormSection';
import { Footer } from './components/Footer';
import {
  CallbackModal,
  CaseModal,
  FloatingControls,
  LegalModal,
  SearchModal,
  ServiceModal,
} from './components/InteractiveOverlays';
import { ServicesPage } from './pages/ServicesPage';
import { Licenses1CPage } from './pages/Licenses1CPage';
import { LicensesBitrixPage } from './pages/LicensesBitrixPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CooperationPage } from './pages/CooperationPage';
import { ContactsPage } from './pages/ContactsPage';
import { ConsentPage, PrivacyPage } from './pages/LegalPages';

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackSubject, setCallbackSubject] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [legalType, setLegalType] = useState<'privacy' | 'consent' | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [pathPart, hashPart] = target.split('#');
    const nextRoute = normalizePath(pathPart || '/');
    const fullUrl = hashPart ? `${nextRoute}#${hashPart}` : nextRoute;

    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }
    setRoute(nextRoute);

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openCallback = (subject?: string) => {
    setCallbackSubject(subject);
    setCallbackOpen(true);
  };

  const renderPage = () => {
    switch (route) {
      case '/services/':
        return <ServicesPage onNavigate={navigate} onOpenCallback={openCallback} />;
      case '/1c_licence/':
        return <Licenses1CPage onNavigate={navigate} onOpenCallback={openCallback} />;
      case '/bitrix_licenses/':
        return <LicensesBitrixPage onNavigate={navigate} onOpenCallback={openCallback} />;
      case '/portfolio/':
        return <PortfolioPage onNavigate={navigate} onOpenCallback={openCallback} />;
      case '/cooperation/':
        return <CooperationPage onNavigate={navigate} onOpenLegal={setLegalType} />;
      case '/contacts/':
        return <ContactsPage onNavigate={navigate} onOpenLegal={setLegalType} />;
      case '/privacy/':
        return <PrivacyPage onNavigate={navigate} />;
      case '/consent/':
        return <ConsentPage onNavigate={navigate} />;
      case '/':
      default:
        return (
          <>
            <HeroSection isDark={isDark} onOpenCallback={openCallback} />
            <ServicesSection
              isDark={isDark}
              onSelectService={setSelectedService}
              onNavigate={navigate}
              onOpenCallback={openCallback}
            />
            <CasesSection
              onSelectCase={setSelectedCase}
              onNavigate={navigate}
              onOpenCallback={openCallback}
            />
            <NumbersSection
              onNavigate={navigate}
              onOpenCallback={openCallback}
            />
            <ProcessAndChaosSection />
            <AboutAndFormSection
              onOpenLegal={setLegalType}
              onOpenChat={() => setChatOpen(true)}
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141923]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenCallback={openCallback}
        onOpenSearch={() => setSearchOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <CallbackModal
        open={callbackOpen}
        initialSubject={callbackSubject}
        onClose={() => setCallbackOpen(false)}
        onOpenLegal={setLegalType}
      />

      <CaseModal
        item={selectedCase}
        onClose={() => setSelectedCase(null)}
        onDiscuss={openCallback}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onDiscuss={openCallback}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onSelectService={setSelectedService}
        onSelectCase={setSelectedCase}
      />

      <LegalModal
        type={legalType}
        onClose={() => setLegalType(null)}
      />

      <FloatingControls
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        onOpenLegal={setLegalType}
      />
    </div>
  );
}

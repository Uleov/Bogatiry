import { SERVICES, ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  isDark?: boolean;
  onSelectService: (service: ServiceItem) => void;
  onNavigate?: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

const SERVICE_IMAGES: Record<ServiceItem['visualKind'], string> = {
  ka: 'hero-ka.png',
  unf: 'hero-unf.png',
  b24: 'hero-bitrix24.png',
  rpa: 'hero-rpa.png',
  mark: 'hero-marking.png',
  dev: 'hero-custom.png',
};

export function ServicesSection({ onSelectService, onNavigate, onOpenCallback }: ServicesSectionProps) {
  return (
    <section id="services" className="section-rule bg-[#F7F8FA] py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
              Что мы делаем
            </h2>
            <p className="mt-4 text-[15.5px] text-[#424956] max-w-[640px] leading-relaxed">
              От архитектуры и ТЗ до запуска и сопровождения. Работаем с тяжёлыми базами, несколькими юрлицами и производством.
            </p>
          </div>

          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('/services/') : onOpenCallback('Консультация по услугам 1С и Битрикс24'))}
            className="text-[15px] font-medium text-[#1D3557] hover:text-[#D97706] border-b border-[#1D3557] hover:border-[#D97706] pb-0.5 self-start md:self-auto whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer"
          >
            Все услуги
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => onSelectService(service)}
              className="group bg-white rounded-2xl border border-[#DDE3EC] hover:border-[#1D3557] p-6 flex flex-col justify-between transition-colors duration-150 ease-out cursor-pointer"
            >
              <div>
                <div className="mb-5 h-[170px] flex items-center justify-center p-1 overflow-hidden hero-3d-stage">
                  <img
                    src={`/images/hero/${SERVICE_IMAGES[service.visualKind]}?v=12`}
                    alt={service.title}
                    className="w-full h-full object-contain select-none hero-3d-blend"
                    loading="lazy"
                  />
                </div>

                <div className="text-[12.5px] font-medium text-[#6C7584]">
                  {service.shortTag}
                </div>

                <h3 className="mt-1 text-[22px] font-semibold text-[#141923] group-hover:text-[#1D3557] transition-colors duration-150 ease-out">
                  {service.title}
                </h3>

                <p className="mt-3 text-[14.5px] text-[#424956] leading-[1.6]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EEF1F5]">
                <span className="text-[13.5px] font-medium text-[#1D3557] group-hover:text-[#D97706] transition-colors duration-150 ease-out">
                  Состав работ
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

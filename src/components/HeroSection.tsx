import { useState, useEffect } from 'react';
import { BRAND, HERO_KPIS, HERO_SLIDES } from '../data/siteData';

interface HeroSectionProps {
  isDark?: boolean;
  onOpenCallback: (subject?: string) => void;
}

function AnimatedKpiValue({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^([\d\s]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/\s+/g, ''), 10) : 0;
  const suffix = match ? match[2] : '';

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!target) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Плавное замедление к концу (easeOutExpo / easeOutCubic)
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  if (!match) return <>{value}</>;

  const formatted = current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

export function HeroSection({ onOpenCallback }: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const slide = HERO_SLIDES[activeSlideIndex];
  const imgSrc = slide.image.replace(/\?v=\d+/, '?v=12');

  return (
    <section id="top" className="bg-white pt-10 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        {/* Связанная цепочка из 7 направлений */}
        <div className="mb-8 flex flex-wrap items-center gap-y-2">
          {HERO_SLIDES.map((item, idx) => {
            const isSelected = idx === activeSlideIndex;
            return (
              <div key={item.id} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                    isSelected
                      ? 'border-[#1D3557] bg-[#1D3557] text-white'
                      : 'border-[#D5DCE6] bg-[#F7F8FA] text-[#424956] hover:border-[#1D3557] hover:text-[#1D3557]'
                  }`}
                >
                  {item.stackLabel}
                </button>
                {idx < HERO_SLIDES.length - 1 && (
                  <span
                    className="hidden sm:inline-block w-4 h-[1px] bg-[#D5DCE6]"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* 2-колоночный Hero: слева оффер, справа 3D-изометрия */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-[34px] sm:text-[42px] xl:text-[46px] font-semibold text-[#1D3557] leading-[1.12] tracking-[-0.025em] max-w-[620px]">
              {slide.title}
            </h1>

            <p className="mt-5 text-[16px] text-[#424956] leading-[1.6] max-w-[560px]">
              {slide.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenCallback(slide.primaryCta)}
                className="px-7 py-3.5 rounded-full bg-[#1D3557] hover:bg-[#152842] text-white text-[14.5px] font-medium transition-colors duration-150 ease-out cursor-pointer"
              >
                {slide.primaryCta}
              </button>

              <a
                href={BRAND.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full border border-[#D5DCE6] bg-white hover:border-[#1D3557] text-[#141923] hover:text-[#1D3557] text-[14.5px] font-medium transition-colors duration-150 ease-out"
              >
                Написать Алексею в Telegram
              </a>
            </div>

            <div className="mt-7 inline-flex items-center gap-3">
              <span className="text-[19px] font-bold text-[#D91920] leading-none tracking-[-0.02em]">
                1С
              </span>
              <span className="w-[1px] h-4 bg-[#D5DCE6]" aria-hidden="true" />
              <span className="text-[15.5px] font-medium text-[#141923]">
                {BRAND.partnerLabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-[620px] aspect-[4/3] flex items-center justify-center hero-3d-stage">
              <img
                src={imgSrc}
                alt={slide.imageAlt}
                className="w-full h-full object-contain select-none hero-3d-blend"
              />
            </div>
          </div>
        </div>

        {/* KPI-полоса с плавным набором цифр при загрузке */}
        <div className="mt-12 pt-8 border-t border-[#E6EBF2] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E6EBF2]">
          {HERO_KPIS.map((kpi, idx) => (
            <div key={kpi.label} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="text-[28px] sm:text-[32px] font-semibold text-[#141923] tracking-[-0.025em] leading-none tabular-nums-clean">
                <AnimatedKpiValue value={kpi.value} duration={1200 + idx * 180} />
              </div>
              <div className="mt-2 text-[13.5px] text-[#6C7584]">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

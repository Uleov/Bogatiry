import { useState } from 'react';
import { X } from 'lucide-react';
import { CASES, CaseItem } from '../data/siteData';

interface CasesSectionProps {
  onSelectCase: (item: CaseItem) => void;
  onNavigate?: (path: string) => void;
  onOpenCallback: (subject?: string) => void;
}

const CATEGORIES = ['Все направления', '1С:КА', 'Маркировка', 'RPA'] as const;

export function CasesSection({ onSelectCase, onNavigate, onOpenCallback }: CasesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('Все направления');

  const filteredCases =
    selectedCategory === 'Все направления'
      ? CASES
      : CASES.filter((c) => c.category === selectedCategory);

  return (
    <section id="cases" className="section-rule bg-white py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
            Проекты, которые уже работают
          </h2>

          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('/portfolio/') : onOpenCallback('Запрос релевантных кейсов'))}
            className="text-[15px] font-medium text-[#1D3557] hover:text-[#D97706] border-b border-[#1D3557] hover:border-[#D97706] pb-0.5 self-start md:self-auto whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer"
          >
            Все кейсы
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-[13.5px] font-medium rounded-full border transition-colors duration-150 ease-out cursor-pointer ${
                  active
                    ? 'border-[#1D3557] bg-[#1D3557] text-white'
                    : 'border-[#D5DCE6] bg-[#F7F8FA] text-[#424956] hover:border-[#1D3557] hover:text-[#1D3557]'
                }`}
              >
                {category}
              </button>
            );
          })}

          {selectedCategory !== 'Все направления' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('Все направления')}
              className="inline-flex items-center gap-1 px-3 py-2 text-[13px] font-medium text-[#6C7584] hover:text-[#D91920] transition-colors duration-150 ease-out cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-[#D91920]" />
              Сбросить
            </button>
          )}
        </div>

        <div className="mt-10 divide-y divide-[#E6EBF2] border-t border-b border-[#E6EBF2]">
          {filteredCases.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectCase(item)}
              className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#F7F8FA]/80 -mx-4 px-4 rounded-2xl transition-colors duration-150 ease-out cursor-pointer"
            >
              {/* Левая колонка: категория и отрасль */}
              <div className="lg:col-span-3 space-y-1.5">
                <div className="inline-block px-3 py-1 rounded-full bg-[#EEF1F5] text-[12.5px] font-medium text-[#1D3557]">
                  {item.tag}
                </div>
                <div className="text-[13.5px] text-[#6C7584] pt-1">
                  {item.industry}
                </div>
                <div className="text-[13px] text-[#6C7584]">
                  {item.duration}
                </div>
              </div>

              {/* Центральная колонка: заголовок и суть */}
              <div className="lg:col-span-6">
                <h3 className="text-[22px] sm:text-[24px] font-semibold text-[#141923] group-hover:text-[#1D3557] transition-colors duration-150 ease-out leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#424956] leading-[1.6]">
                  {item.summary}
                </p>
              </div>

              {/* Правая колонка: бюджет и действие */}
              <div className="lg:col-span-3 lg:text-right flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                <div className="text-[24px] sm:text-[26px] font-semibold text-[#1D3557] tabular-nums-clean leading-none">
                  {item.budget}
                </div>
                <span className="px-4 py-2 rounded-full border border-[#D5DCE6] bg-white group-hover:border-[#1D3557] group-hover:bg-[#1D3557] text-[#1D3557] group-hover:text-white text-[13.5px] font-medium transition-colors duration-150 ease-out whitespace-nowrap">
                  Разбор проекта
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

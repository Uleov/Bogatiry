import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export function ProcessAndChaosSection() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = PROCESS_STEPS[activeStep];

  return (
    <section id="process" className="section-rule bg-white py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#141923] tracking-[-0.025em] leading-[1.12]">
          От диагностики до запуска
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className={`text-left p-5 rounded-2xl border transition-colors duration-150 ease-out cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'bg-[#EEF1F5] border-[#1D3557]'
                    : 'bg-white border-[#DDE3EC] hover:border-[#1D3557]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-10 h-10 rounded-full text-[14px] font-semibold tabular-nums-clean flex items-center justify-center transition-colors duration-150 ease-out ${
                        active
                          ? 'bg-[#1D3557] text-white'
                          : 'bg-[#F7F8FA] text-[#141923] border border-[#E2E7F0]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="text-[12px] text-[#6C7584]">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-semibold text-[#141923] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#424956] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 p-6 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#1D3557] text-white text-[12px] font-medium tabular-nums-clean">
              Этап {currentStep.num}
            </span>
            <span className="text-[15px] font-semibold text-[#141923]">
              Результат этапа «{currentStep.title}»
            </span>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#424956]">
            {currentStep.deliverables.map((item) => (
              <li key={item} className="font-medium">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

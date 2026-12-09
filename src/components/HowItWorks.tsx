import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useLanguage();
  const steps = t.howItWorks.steps;
  const current = steps[activeIndex] ?? steps[0];

  return (
    <section className="py-16 sm:py-20 border-t border-zinc-200 dark:border-[#222222]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {t.howItWorks.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white text-balance">
            {t.howItWorks.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {steps.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-violet-600 bg-violet-50/70 dark:border-violet-500 dark:bg-[#161616]'
                      : 'border-zinc-200 bg-white hover:bg-zinc-50 dark:border-[#222222] dark:bg-[#0E0E0E] dark:hover:bg-[#161616]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${
                      isSelected
                        ? 'text-violet-600 dark:text-violet-400'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {item.title}
                      </span>
                      {isSelected && (
                        <ArrowRight className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.headline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#222222] dark:bg-[#0E0E0E]">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                  {t.howItWorks.stagePrefix} {current.step} {t.howItWorks.stageMiddle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.howItWorks.stageTag}</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-zinc-950 sm:text-2xl dark:text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                {current.description}
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-zinc-200 pt-6 dark:border-[#222222]">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.howItWorks.mechanismLabel}
                  </div>
                  <div className="mt-1 font-mono text-xs leading-relaxed text-zinc-900 dark:text-zinc-100">
                    {current.mechanism}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.howItWorks.storageLabel}
                  </div>
                  <div className="mt-1 font-mono text-xs leading-relaxed text-zinc-900 dark:text-zinc-100">
                    {current.storageLocation}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{current.permissionNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

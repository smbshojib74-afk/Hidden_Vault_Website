import React, { useState } from 'react';
import { AppRoute, ModuleSpec } from '../data/appData';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FeaturesPageProps {
  onNavigate: (route: AppRoute) => void;
}

type CategoryFilter = 'all' | ModuleSpec['category'];

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const { t } = useLanguage();

  const visibleModules =
    filter === 'all'
      ? t.featuresPage.modules
      : t.featuresPage.modules.filter((m) => m.category === filter);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {t.featuresPage.kicker}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white text-balance">
            {t.featuresPage.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t.featuresPage.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5 dark:border-[#222222] dark:bg-[#0E0E0E]">
          {t.featuresPage.filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-[#161616] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-6">
          {visibleModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-[#222222] dark:bg-[#0E0E0E]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                      {t.featuresPage.modulePrefix} {mod.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.subtitle}</span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-semibold text-zinc-950 sm:text-2xl dark:text-white">
                    {mod.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {mod.summary}
                  </p>

                  <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-[#222222]">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {t.featuresPage.apisLabel}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                      {mod.androidApis.map((api, i) => (
                        <React.Fragment key={api}>
                          <span>{api}</span>
                          {i < mod.androidApis.length - 1 && (
                            <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-zinc-200 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#222222]">
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {t.featuresPage.detailsLabel}
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {mod.technicalDetails.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            mod.accentType === 'emerald'
                              ? 'text-emerald-500'
                              : mod.accentType === 'sky'
                              ? 'text-sky-400'
                              : 'text-violet-500'
                          }`}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center dark:border-[#222222] dark:bg-[#0E0E0E]">
          <div>
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              {t.featuresPage.ctaTitle}
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {t.featuresPage.ctaDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/architecture')}
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.featuresPage.ctaBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

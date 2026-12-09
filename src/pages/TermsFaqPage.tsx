import React, { useState } from 'react';
import { APP_IDENTITY, AppRoute, FaqItem } from '../data/appData';
import { ChevronDown, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TermsFaqPageProps {
  onNavigate: (route: AppRoute) => void;
}

type FaqFilter = 'All' | FaqItem['category'];

export const TermsFaqPage: React.FC<TermsFaqPageProps> = ({ onNavigate }) => {
  const [faqCategory, setFaqCategory] = useState<FaqFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const { t } = useLanguage();
  const tp = t.termsPage;

  const filteredFaqs = tp.faqs.filter((item) => {
    const matchesCat = faqCategory === 'All' || item.category === faqCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {tp.kicker}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white text-balance">
            {tp.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {tp.subtitle}
          </p>
        </div>

        <section className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-[#222222] dark:bg-[#0E0E0E]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-[#222222]">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {tp.termsTitle}
            </h2>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {APP_IDENTITY.packageId} · {tp.effectivePrefix} {APP_IDENTITY.policyEffectiveDate}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {tp.terms.map((term) => (
              <div key={term.title}>
                <h3 className="font-semibold text-zinc-950 dark:text-white">
                  {term.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {term.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-zinc-950 dark:text-white">
                {tp.faqTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {tp.faqSubtitle}
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tp.searchPlaceholder}
                aria-label={tp.searchPlaceholder}
                className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            {tp.faqFilters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFaqCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  faqCategory === cat
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-400 dark:hover:bg-[#161616]'
                }`}
              >
                {tp.faqFilterLabels[cat]}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-400">
                {tp.emptyMsg}{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="font-medium text-violet-600 underline dark:text-violet-400 cursor-pointer"
                >
                  {tp.emptyBtn}
                </button>.
              </div>
            ) : (
              filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-200 bg-white dark:border-[#222222] dark:bg-[#0E0E0E]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
                          {tp.faqFilterLabels[item.category]}
                        </span>
                        <div className="mt-0.5 text-sm font-semibold text-zinc-950 dark:text-white">
                          {item.question}
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-zinc-200 px-5 py-4 text-sm leading-relaxed text-zinc-600 dark:border-[#222222] dark:text-zinc-400">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

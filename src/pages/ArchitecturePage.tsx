import React, { useState } from 'react';
import { APP_IDENTITY, AppRoute, PermissionEntry } from '../data/appData';
import { DataFlowDiagram } from '../components/DataFlowDiagram';
import { ArrowRight, CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ArchitecturePageProps {
  onNavigate: (route: AppRoute) => void;
}

type PermFilter = 'all' | PermissionEntry['status'];

export const ArchitecturePage: React.FC<ArchitecturePageProps> = ({ onNavigate }) => {
  const [permFilter, setPermFilter] = useState<PermFilter>('all');
  const { t } = useLanguage();

  const filteredPermissions =
    permFilter === 'all'
      ? t.architecturePage.permissions
      : t.architecturePage.permissions.filter((p) => p.status === permFilter);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {t.architecturePage.kicker}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white text-balance">
            {t.architecturePage.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t.architecturePage.subtitlePre}
            <code className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
              {APP_IDENTITY.packageId}
            </code>
            {t.architecturePage.subtitlePost}
          </p>
        </div>

        <div className="mt-10">
          <DataFlowDiagram />
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-zinc-950 dark:text-white">
            {t.architecturePage.storageTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.architecturePage.cards.map((card, idx) => (
              <div
                key={card.tag}
                className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]"
              >
                <div
                  className={`font-mono text-xs ${
                    idx === 2
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-violet-600 dark:text-violet-400'
                  }`}
                >
                  {card.tag}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-zinc-950 dark:text-white">
                {t.architecturePage.permTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                {t.architecturePage.permSubtitle}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-[#222222] dark:bg-[#0E0E0E]">
              {t.architecturePage.permFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPermFilter(item.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    permFilter === item.id
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-[#222222] dark:bg-[#0E0E0E]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700 dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-300">
                    <th className="px-5 py-3.5">{t.architecturePage.colApi}</th>
                    <th className="px-5 py-3.5">{t.architecturePage.colPurpose}</th>
                    <th className="px-5 py-3.5">{t.architecturePage.colTrigger}</th>
                    <th className="px-5 py-3.5">{t.architecturePage.colStatus}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-[#222222]">
                  {filteredPermissions.map((row) => (
                    <tr key={row.permission} className="align-top">
                      <td className="px-5 py-4 font-mono text-xs font-medium text-zinc-950 dark:text-zinc-100">
                        {row.permission}
                      </td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {row.purpose}
                      </td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {row.scopeOrTrigger}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        {row.status === 'Used' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{t.architecturePage.statusUsed}</span>
                          </span>
                        )}
                        {row.status === 'Optional' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            <span>{t.architecturePage.statusOptional}</span>
                          </span>
                        )}
                        {row.status === 'Explicitly Excluded' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                            <XCircle className="h-3.5 w-3.5 text-violet-500" />
                            <span>{t.architecturePage.statusExcluded}</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-[#222222] dark:bg-[#0E0E0E]">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end dark:border-[#222222]">
            <div>
              <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                {t.architecturePage.oauthKicker}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-zinc-950 dark:text-white">
                {t.architecturePage.oauthTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.architecturePage.oauthPolicyLink}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.architecturePage.scopes.map((item) => (
              <div
                key={item.scope}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-[#222222] dark:bg-[#161616]"
              >
                <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                  {item.label}
                </div>
                <div className="mt-1.5 break-all font-mono text-[11px] text-sky-600 dark:text-sky-400">
                  {item.scope}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-6 md:grid-cols-2 dark:border-[#222222]">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {t.architecturePage.backupTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.architecturePage.backupDesc}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {t.architecturePage.restoreTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.architecturePage.restoreDesc}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { APP_IDENTITY } from '../data/appData';
import { Check, Copy, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PrivacyPolicyPage: React.FC = () => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const { t } = useLanguage();
  const p = t.privacyPage;

  const handleCopyUrl = async () => {
    try {
      const url = `${window.location.origin}/privacy-policy`;
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b border-zinc-200 pb-8 dark:border-[#222222]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-violet-600 dark:text-violet-400">
                {p.legalTag}
              </span>
              <span aria-hidden="true">·</span>
              <span>{p.effectiveLabel} {APP_IDENTITY.policyEffectiveDate}</span>
              <span aria-hidden="true">·</span>
              <span>{p.updatedLabel} {APP_IDENTITY.policyUpdatedDate}</span>
            </div>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-300 dark:hover:bg-[#161616] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{p.copiedUrl}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{p.copyUrl}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-300 dark:hover:bg-[#161616] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{p.printPdf}</span>
              </button>
            </div>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {p.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {p.introPre}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{p.introMid}</strong>
            {p.introMid2}
            <code className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
              {APP_IDENTITY.packageId}
            </code>
            {p.introPost}
          </p>
        </div>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <section id="overview">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s1Title}
            </h2>
            <p className="mt-3">{p.s1P1}</p>
            <p className="mt-3">{p.s1P2}</p>
          </section>

          <section id="data-safety">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s2Title}
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 font-semibold text-zinc-800 dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-200">
                      <th className="px-4 py-3">{p.s2Col1}</th>
                      <th className="px-4 py-3">{p.s2Col2}</th>
                      <th className="px-4 py-3">{p.s2Col3}</th>
                      <th className="px-4 py-3">{p.s2Col4}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-[#222222]">
                    {p.s2Rows.map((row) => (
                      <tr key={row.cat}>
                        <td className="px-4 py-3 font-medium text-zinc-950 dark:text-zinc-100">
                          {row.cat}
                        </td>
                        <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">
                          {row.col}
                        </td>
                        <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">
                          {row.share}
                        </td>
                        <td className="px-4 py-3">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section id="local-storage">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s3Title}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {p.s3Items.map((item) => (
                <li key={item.bold}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section id="permissions">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s4Title}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {p.s4Items.map((item) => (
                <li key={item.bold}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="google-drive-oauth"
            className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]"
          >
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s5Title}
            </h2>
            <p className="mt-3">{p.s5Intro}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
              {p.s5Scopes.map((sc) => (
                <li key={sc.scope}>
                  {sc.scope}{' '}
                  <span className="font-sans text-zinc-600 dark:text-zinc-400">
                    {sc.note}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4">{p.s5Transfer}</p>

            <div className="mt-4 rounded-lg border border-sky-500/30 bg-sky-500/5 p-4 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
              <strong>{p.s5LimitedTitle}</strong> {p.s5LimitedPre}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-600 underline underline-offset-2 dark:text-sky-400"
              >
                {p.s5LimitedLink}
              </a>
              {p.s5LimitedPost}
              <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
                {p.s5LimitedBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </section>

          <section id="deletion">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s6Title}
            </h2>
            <p className="mt-3">{p.s6Intro}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {p.s6Items.map((item) => (
                <li key={item.bold}>
                  <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section id="children-updates">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s7Title}
            </h2>
            <p className="mt-3">{p.s7Body}</p>
          </section>

          <section id="contact" className="border-t border-zinc-200 pt-8 dark:border-[#222222]">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {p.s8Title}
            </h2>
            <p className="mt-3">{p.s8Body}</p>
            <div className="mt-4 rounded-xl border border-zinc-200 bg-white p-5 font-mono text-xs dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div>{p.s8App}: {APP_IDENTITY.name}</div>
              <div className="mt-1">{p.s8Pkg}: {APP_IDENTITY.packageId}</div>
              <div className="mt-1">
                {p.s8Email}:{' '}
                <a
                  href={`mailto:${APP_IDENTITY.supportEmail}`}
                  className="text-violet-600 underline dark:text-violet-400"
                >
                  {APP_IDENTITY.supportEmail}
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

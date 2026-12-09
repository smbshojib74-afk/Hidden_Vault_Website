import React, { useEffect, useState } from 'react';
import { ChevronsRight, Download } from 'lucide-react';
import { APP_IDENTITY } from '../data/appData';
import { useLanguage } from '../context/LanguageContext';

export const FloatingDownloadButton: React.FC = () => {
  const { lang } = useLanguage();
  const [noticeVisible, setNoticeVisible] = useState(false);

  useEffect(() => {
    if (!noticeVisible) return;
    const timer = window.setTimeout(() => setNoticeVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [noticeVisible]);

  const ariaLabel =
    lang === 'bn' ? 'Hidden Vault অ্যাপ ডাউনলোড করুন' : 'Download Hidden Vault App';
  const buttonText = lang === 'bn' ? 'ডাউনলোড করুন' : 'Download Now';
  const hasDownloadUrl = APP_IDENTITY.downloadUrl.trim().length > 0;

  const buttonClasses =
    'relative inline-flex h-11 items-center gap-3 overflow-hidden rounded-full border border-violet-300/50 bg-gradient-to-r from-[#9333EA] via-[#7C3AED] to-[#6D28D9] px-5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-violet-600/35 transition-transform duration-150 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black whitespace-nowrap shrink-0 cursor-pointer';

  const buttonInner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
      />
      <Download className="relative h-4 w-4 shrink-0 stroke-[2.25]" />
      <span aria-hidden="true" className="relative h-4 w-px shrink-0 bg-white/40" />
      <span className="relative">{buttonText}</span>
      <ChevronsRight className="relative h-4 w-4 shrink-0 stroke-[2.5]" />
    </>
  );

  return (
    <div className="no-print fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
      {noticeVisible && (
        <div
          role="status"
          className="max-w-[260px] rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-center text-xs font-medium text-zinc-800 shadow-lg dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100"
        >
          {lang === 'bn'
            ? 'ডাউনলোড লিংক শীঘ্রই যুক্ত করা হবে।'
            : 'Download link will be added shortly.'}
        </div>
      )}

      {hasDownloadUrl ? (
        <a
          href={APP_IDENTITY.downloadUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          title={ariaLabel}
          className={buttonClasses}
        >
          {buttonInner}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setNoticeVisible((prev) => !prev)}
          aria-label={ariaLabel}
          title={ariaLabel}
          className={buttonClasses}
        >
          {buttonInner}
        </button>
      )}
    </div>
  );
};

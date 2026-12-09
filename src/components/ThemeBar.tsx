import React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { APP_IDENTITY } from '../data/appData';
import { useLanguage } from '../context/LanguageContext';

interface ThemeBarProps {
  theme: 'dark' | 'light';
  onToggleTheme: (next: 'dark' | 'light') => void;
}

const BanglaScriptIcon: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect
      x="1.5"
      y="1.5"
      width="17"
      height="17"
      rx="4"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <text
      x="10"
      y="13.8"
      textAnchor="middle"
      fill="currentColor"
      fontSize="11.5"
      fontWeight="700"
      fontFamily="'Noto Sans Bengali', sans-serif"
    >
      অ
    </text>
  </svg>
);

export const ThemeBar: React.FC<ThemeBarProps> = ({ theme, onToggleTheme }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="border-b border-zinc-200 bg-zinc-100/70 dark:border-[#222222] dark:bg-[#0E0E0E]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="font-mono text-zinc-800 dark:text-zinc-200">
            {APP_IDENTITY.packageId}
          </span>
          <span aria-hidden="true">·</span>
          <span>{t.themeBar.platform}</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span className="hidden md:inline">{t.themeBar.tagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* English / বাংলা Language Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-[#222222] dark:bg-[#161616]"
            role="group"
            aria-label={t.themeBar.languageLabel}
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
              aria-pressed={lang === 'en'}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{t.themeBar.english}</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
              aria-pressed={lang === 'bn'}
            >
              <BanglaScriptIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{t.themeBar.bangla}</span>
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-[#222222] dark:bg-[#161616]"
            role="group"
            aria-label={t.themeBar.colorThemeLabel}
          >
            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
              aria-pressed={theme === 'dark'}
            >
              <Moon className="h-3.5 w-3.5 shrink-0" />
              <span>{t.themeBar.dark}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
              aria-pressed={theme === 'light'}
            >
              <Sun className="h-3.5 w-3.5 shrink-0" />
              <span>{t.themeBar.light}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

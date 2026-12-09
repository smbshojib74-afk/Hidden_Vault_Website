import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { APP_IDENTITY, AppRoute } from '../data/appData';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  theme: 'dark' | 'light';
  onToggleTheme: (next: 'dark' | 'light') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, theme, onToggleTheme }) => {
  const { t } = useLanguage();

  const handleNav = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-[#222222] dark:bg-black">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Hidden Vault
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-zinc-950 dark:text-white">
              {t.footer.col1Title}
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkHome}
                </a>
              </li>
              <li>
                <a href="/features" onClick={(e) => handleNav(e, '/features')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkFeatures}
                </a>
              </li>
              <li>
                <a href="/architecture" onClick={(e) => handleNav(e, '/architecture')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkArchitecture}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-zinc-950 dark:text-white">
              {t.footer.col2Title}
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a href="/privacy-policy" onClick={(e) => handleNav(e, '/privacy-policy')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkPrivacy}
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkTerms}
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.linkContact}
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-1 border-t border-zinc-200/80 pt-3 font-mono text-xs text-zinc-500 dark:border-[#222222] dark:text-zinc-400">
              <div className="break-all">{t.footer.packageLabel}: {APP_IDENTITY.packageId}</div>
              <div>
                {t.footer.supportLabel}:{' '}
                <a
                  href={`mailto:${APP_IDENTITY.supportEmail}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {APP_IDENTITY.supportEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center dark:border-[#222222]">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {t.footer.copyrightSuffix}
          </div>

          <button
            type="button"
            onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-300 dark:hover:bg-[#161616] cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span>{t.footer.switchToLight}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>{t.footer.switchToDark}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};

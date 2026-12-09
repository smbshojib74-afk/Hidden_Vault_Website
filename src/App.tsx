import React, { useEffect, useState } from 'react';
import { AppRoute } from './data/appData';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { ThemeBar } from './components/ThemeBar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsFaqPage } from './pages/TermsFaqPage';
import { ContactPage } from './pages/ContactPage';
import { FloatingDownloadButton } from './components/FloatingDownloadButton';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/features',
  '/architecture',
  '/privacy-policy',
  '/terms',
  '/contact',
];

function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(normalized as AppRoute)) {
    return normalized as AppRoute;
  }
  return '/';
}

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('hv-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('hv-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.title = t.routeTitles[route];
    const currentUrl = `${window.location.origin}${route === '/' ? '/' : route}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', currentUrl);
    }
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.setAttribute('content', currentUrl);
    }
  }, [route, t]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-100">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <ThemeBar theme={theme} onToggleTheme={setTheme} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/features' && <FeaturesPage onNavigate={navigate} />}
        {route === '/architecture' && <ArchitecturePage onNavigate={navigate} />}
        {route === '/privacy-policy' && <PrivacyPolicyPage />}
        {route === '/terms' && <TermsFaqPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} theme={theme} onToggleTheme={setTheme} />
      <FloatingDownloadButton />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

import React from 'react';
import {
  ArrowRight,
  Cloud,
  FileText,
  FolderLock,
  Image,
  KeyRound,
} from 'lucide-react';
import { AppRoute } from '../data/appData';
import { HowItWorks } from '../components/HowItWorks';
import { CalculatorDemo } from '../components/CalculatorDemo';
import { DataFlowDiagram } from '../components/DataFlowDiagram';
import { AppPreviewCarousel, SlideItem } from '../components/AppPreviewCarousel';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const LOCK_SLIDES: SlideItem[] = [
  {
    id: 'locks-dark',
    src: '/assets/aistudio/received_1096526606734108_9825d0d9.jpeg',
    labelEn: 'Dark Mode',
    labelBn: 'ডার্ক মোড',
    altEn: 'Hidden Vault multi-layer locks screen showing PIN, Calculator Disguise, Notes, PDF, and App Lock in Dark Mode',
    altBn: 'ডার্ক মোডে Hidden Vault মাল্টি-লেয়ার লক স্ক্রিন (পিন, ক্যালকুলেটর ডিসগাইজ, নোটস, পিডিএফ ও অ্যাপ লক)',
  },
  {
    id: 'locks-light',
    src: '/assets/aistudio/orca-image-626056415.jpeg_0d6aabd2.jpeg',
    labelEn: 'Light Mode',
    labelBn: 'লাইট মোড',
    altEn: 'Hidden Vault multi-layer locks screen showing PIN, Calculator Disguise, Notes, PDF, and App Lock in Light Mode',
    altBn: 'লাইট মোডে Hidden Vault মাল্টি-লেয়ার লক স্ক্রিন (পিন, ক্যালকুলেটর ডিসগাইজ, নোটস, পিডিএফ ও অ্যাপ লক)',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <span className="text-violet-600 dark:text-violet-400">{t.home.kicker1}</span>
                <span aria-hidden="true">·</span>
                <span>{t.home.kicker2}</span>
                <span aria-hidden="true">·</span>
                <span>{t.home.kicker3}</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-zinc-950 dark:text-white text-balance">
                {t.home.heroTitle}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.home.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/architecture')}
                  className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.home.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy-policy');
                  }}
                  className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#161616] whitespace-nowrap shrink-0"
                >
                  {t.home.ctaSecondary}
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-3 dark:border-[#222222]">
                <div>
                  <div className="font-mono text-sm font-semibold text-zinc-950 dark:text-white tabular-nums">
                    AES-256-GCM
                  </div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.stat1Desc}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {t.home.stat2Title}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.stat2Desc}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-mono text-sm font-semibold text-sky-600 dark:text-sky-400 tabular-nums">
                    drive.file
                  </div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.stat3Desc}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AppPreviewCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* Core Highlights Asymmetric Bento Grid */}
      <section className="border-t border-zinc-200 py-16 sm:py-20 dark:border-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                {t.home.highlightsKicker}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white text-balance">
                {t.home.highlightsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/features')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400 dark:hover:text-violet-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.home.viewAllSpecs}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Highlight 1: Wide Card */}
            <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.bento1Tag}
                  </span>
                  <Image className="h-5 w-5 text-violet-500" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-zinc-950 dark:text-white">
                  {t.home.bento1Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.home.bento1DescPre}
                  <code className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    {t.home.bento1DescMid}
                  </code>
                  {t.home.bento1DescPost}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2 dark:border-[#222222]">
                <div>
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {t.home.bento1Sub1Title}
                  </div>
                  <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {t.home.bento1Sub1Desc}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {t.home.bento1Sub2Title}
                  </div>
                  <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {t.home.bento1Sub2Desc}
                  </div>
                </div>
              </div>
            </div>

            {/* Highlight 2: Multi-Layer Locks Visual Card */}
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white lg:col-span-5 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <AppPreviewCarousel
                embedded
                slides={LOCK_SLIDES}
                captionEn="Vault, Notes, PDF & App Lock"
                captionBn="ভল্ট, নোটস, পিডিএফ ও অ্যাপ লক"
              />
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.bento2Tag}
                  </span>
                  <KeyRound className="h-4 w-4 text-violet-500" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {t.home.bento2Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.home.bento2Desc}
                </p>
              </div>
            </div>

            {/* Highlight 3: Remaining Capabilities Row */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-12">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.bento4Tag}
                  </span>
                  <FolderLock className="h-5 w-5 text-emerald-500" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {t.home.bento4Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.home.bento4Desc}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.bento5Tag}
                  </span>
                  <FileText className="h-4 w-4 text-sky-400" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {t.home.bento5Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.home.bento5Desc}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {t.home.bento6Tag}
                  </span>
                  <Cloud className="h-4 w-4 text-sky-400" />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {t.home.bento6Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.home.bento6Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* Interactive Calculator Disguise Demo Section */}
      <section className="border-t border-zinc-200 py-16 sm:py-20 dark:border-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                {t.home.disguiseKicker}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white text-balance">
                {t.home.disguiseTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {t.home.disguiseDesc}
              </p>

              <div className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm dark:border-[#222222]">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{t.home.spec1Label}</span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">{t.home.spec1Val}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{t.home.spec2Label}</span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">{t.home.spec2Val}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{t.home.spec3Label}</span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">{t.home.spec3Val}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CalculatorDemo />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 py-16 sm:py-20 dark:border-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <DataFlowDiagram />
        </div>
      </section>
    </div>
  );
};

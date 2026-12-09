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

const NOTES_SLIDES: SlideItem[] = [
  {
    id: 'notes-dark',
    src: '/assets/aistudio/Screenshot_20261209-182826_2_d9294e7e.jpg',
    labelEn: 'Dark Mode',
    labelBn: 'ডার্ক মোড',
    altEn: 'Hidden Vault Notes Vault screen in Dark Mode showing encrypted notes, search, Edit Lock, Add Note button, and top-right Calculator Disguise switch',
    altBn: 'ডার্ক মোডে Hidden Vault নোটস ভল্ট স্ক্রিন (এনক্রিপ্টেড নোটস, সার্চ, এডিট লক, অ্যাড নোট বাটন ও কর্নার ক্যালকুলেটর বাটন)',
  },
  {
    id: 'notes-light',
    src: '/assets/aistudio/Screenshot_20261209-182816_2_c25e25cc.jpg',
    labelEn: 'Light Mode',
    labelBn: 'লাইট মোড',
    altEn: 'Hidden Vault Notes Vault screen in Light Mode showing encrypted notes, search, Edit Lock, Add Note button, and top-right Calculator Disguise switch',
    altBn: 'লাইট মোডে Hidden Vault নোটস ভল্ট স্ক্রিন (এনক্রিপ্টেড নোটস, সার্চ, এডিট লক, অ্যাড নোট বাটন ও কর্নার ক্যালকুলেটর বাটন)',
  },
];

const SETTINGS_SLIDES: SlideItem[] = [
  {
    id: 'settings-dark-1',
    src: '/assets/aistudio/Screenshot_20261209-191134_2_1aa7e685.jpg',
    labelEn: '1. Locks · Dark',
    labelBn: '১. লক · ডার্ক',
    altEn: 'Hidden Vault Settings top view in Dark Mode showing Vault Lock, Calculator Disguise PIN, Notes Lock, PDF Lock, App Lock, and Dark Mode toggle',
    altBn: 'ডার্ক মোডে Hidden Vault সেটিংস উপরের অংশ (ভল্ট লক, ক্যালকুলেটর পিন, নোটস লক, পিডিএফ লক, অ্যাপ লক ও ডার্ক মোড)',
  },
  {
    id: 'settings-dark-2',
    src: '/assets/aistudio/Screenshot_20261209-191147_2_ca336a5a.jpg',
    labelEn: '2. Backup · Dark',
    labelBn: '২. ব্যাকআপ · ডার্ক',
    altEn: 'Hidden Vault Settings bottom view in Dark Mode showing Calculator Disguise, Auto-Save Notes, PDF Manager, Google Drive Cloud Backup, Storage Cache, Help & Privacy Policy',
    altBn: 'ডার্ক মোডে Hidden Vault সেটিংস নিচের অংশ (ক্যালকুলেটর ডিসগাইজ, অটো-সেভ নোটস, পিডিএফ ম্যানেজার, Google Drive ব্যাকআপ, ক্যাশ ও প্রাইভেসি পলিসি)',
  },
  {
    id: 'settings-light-1',
    src: '/assets/aistudio/Screenshot_20261209-191159_2_3142fb46.jpg',
    labelEn: '3. Locks · Light',
    labelBn: '৩. লক · লাইট',
    altEn: 'Hidden Vault Settings top view in Light Mode showing Vault Lock, Calculator Disguise PIN, Notes Lock, PDF Lock, App Lock, and Light Mode active toggle',
    altBn: 'লাইট মোডে Hidden Vault সেটিংস উপরের অংশ (ভল্ট লক, ক্যালকুলেটর পিন, নোটস লক, পিডিএফ লক, অ্যাপ লক ও লাইট মোড)',
  },
  {
    id: 'settings-light-2',
    src: '/assets/aistudio/Screenshot_20261209-191208_2_3cb242d0.jpg',
    labelEn: '4. Backup · Light',
    labelBn: '৪. ব্যাকআপ · লাইট',
    altEn: 'Hidden Vault Settings bottom view in Light Mode showing Calculator Disguise, Auto-Save Notes, PDF Manager, Google Drive Cloud Backup, Storage Cache, Help & Privacy Policy',
    altBn: 'লাইট মোডে Hidden Vault সেটিংস নিচের অংশ (ক্যালকুলেটর ডিসগাইজ, অটো-সেভ নোটস, পিডিএফ ম্যানেজার, Google Drive ব্যাকআপ, ক্যাশ ও প্রাইভেসি পলিসি)',
  },
];

const APP_LOCK_SLIDES: SlideItem[] = [
  {
    id: 'app-lock-dark',
    src: '/assets/aistudio/Screenshot_20261209-191606_2_c9a0c4fe.jpg',
    labelEn: 'Dark Mode',
    labelBn: 'ডার্ক মোড',
    altEn: 'Hidden Vault App Lock screen showing Protection Active status, Locked Apps, Permissions, Change PIN, Add Pattern, and Fingerprint / Face toggle',
    altBn: 'Hidden Vault অ্যাপ লক স্ক্রিন (Protection Active, Locked Apps, Permissions, পিন, প্যাটার্ন এবং ফিঙ্গারপ্রিন্ট/ফেস লক)',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t, lang } = useLanguage();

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

      {/* Quick Privacy Switch & Notes Vault Preview Section */}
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

            <div className="lg:col-span-6 space-y-4">
              <AppPreviewCarousel
                slides={NOTES_SLIDES}
                titleEn="Notes Vault View"
                titleBn="নোটস ভল্ট ভিউ"
                subtitleEn="Encrypted notes, PDF export, Edit Lock & corner Calculator button"
                subtitleBn="এনক্রিপ্টেড নোটস, পিডিএফ সেভ, এডিট লক ও কর্নার ক্যালকুলেটর বাটন"
                captionEn="Notes Vault · Dark & Light Mode"
                captionBn="নোটস ভল্ট · ডার্ক ও লাইট মোড"
              />
              <p className="px-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {lang === 'bn'
                  ? 'নোটস ভল্টে অফলাইনে এনক্রিপ্টেড নোটস ও চেকলিস্ট লিখুন, সরাসরি পিডিএফ হিসেবে ভল্টে সেভ করুন, আলাদা Edit Lock ব্যবহার করুন এবং উপরের ডান কর্নারের ক্যালকুলেটর বাটনে চাপ দিয়ে যেকোনো মুহূর্তে নিরাপদ থাকুন।'
                  : 'Write encrypted notes and checklists offline in Notes Vault, save any note directly as a PDF into your Vault, protect notes with Edit Lock, and tap the top-right Calculator button anytime for instant privacy.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Settings, Security & Cloud Backup Controls Section */}
      <section className="border-t border-zinc-200 py-16 sm:py-20 dark:border-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <AppPreviewCarousel
                slides={SETTINGS_SLIDES}
                titleEn="Settings: Security, Disguise & Backup"
                titleBn="সেটিংস: নিরাপত্তা, ডিসগাইজ ও ব্যাকআপ"
                subtitleEn="Swipe through Dark & Light screens (top & bottom sections)"
                subtitleBn="ডার্ক ও লাইট মোডের পুরো সেটিংস দেখতে সোয়াইপ বা ক্লিক করুন"
                captionEn="Settings Overview · Security & Google Drive"
                captionBn="সেটিংস ওভারভিউ · নিরাপত্তা ও Google Drive"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                {lang === 'bn' ? 'এক জায়গায় সব নিয়ন্ত্রণ' : 'Complete On-Device Control'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white text-balance">
                {lang === 'bn'
                  ? 'লক, থিম, পিডিএফ ও Google Drive ব্যাকআপ সেটিংস।'
                  : 'Every lock, theme, PDF, and Google Drive option in one clean panel.'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {lang === 'bn'
                  ? 'Hidden Vault-এর সেটিংস পেজ থেকে আপনি ভল্ট লক, ক্যালকুলেটর ডিসগাইজ পিন, নোটস ও পিডিএফ লক এবং অ্যাপ লক পরিচালনা করতে পারবেন—সাথে রয়েছে ডার্ক/লাইট মোড, অটো-সেভ নোটস, লোকাল পিডিএফ ম্যানেজার, ক্যাশ ক্লিন ও আপনার ব্যক্তিগত Google Drive ব্যাকআপ।'
                  : 'From the Settings screen, manage Vault Lock, Calculator Disguise PIN, optional Notes & PDF Locks, and App Lock—plus Dark/Light Mode, Auto-Save Notes, local PDF Manager, Storage Cache cleanup, and optional personal Google Drive backup.'}
              </p>

              <div className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm dark:border-[#222222]">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'নিরাপত্তা ও লক' : 'Locks & App Protection'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    Vault · Calculator · Notes · PDF · App Lock
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'ডকুমেন্ট ও স্টোরেজ' : 'Notes, PDF & Storage'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    Auto-Save · PDF Manager · Clear Cache
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'ব্যাকআপ ও পলিসি' : 'Backup & Policies'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    Google Drive Sync · Help & FAQ · Privacy Policy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Play-Compliant App Lock Section */}
      <section className="border-t border-zinc-200 py-16 sm:py-20 dark:border-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {lang === 'bn' ? 'গুগল প্লে-কমপ্লায়েন্ট অ্যাপ লক' : 'Play-Compliant App Lock'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white text-balance">
                {lang === 'bn'
                  ? 'Accessibility ছাড়াই নিরাপদ অন-ডিভাইস অ্যাপ লক।'
                  : 'Lock selected apps on-device—without Accessibility Service.'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {lang === 'bn'
                  ? 'Locked Apps থেকে আপনার দরকারি যেকোনো অ্যাপ বেছে নিয়ে সুরক্ষিত রাখুন, Permissions অংশে অনুমোদনের অবস্থা দেখুন এবং আনলকের জন্য PIN, ঐচ্ছিক প্যাটার্ন অথবা Fingerprint / Face লক চালু রাখুন। এটি UsageStatsManager, Display Over Other Apps ও দৃশ্যমান Foreground Service দিয়ে চলে—কখনোই AccessibilityService বা QUERY_ALL_PACKAGES ব্যবহার করে না এবং ক্লাউড ব্যাকআপে যুক্ত হয় না।'
                  : 'Choose which installed apps to protect under Locked Apps, inspect granted permissions cleanly, and unlock with PIN, optional swipe Pattern, or Fingerprint / Face. Built on UsageStatsManager, SYSTEM_ALERT_WINDOW, and a visible Foreground Service notification—never AccessibilityService or QUERY_ALL_PACKAGES, and always excluded from cloud backups.'}
              </p>

              <div className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm dark:border-[#222222]">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'অ্যাপ ও পারমিশন' : 'Apps & Permissions'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    UsageStatsManager · SYSTEM_ALERT_WINDOW
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'আনলক পদ্ধতি' : 'Unlock Methods'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    PIN · Optional Pattern · BiometricPrompt
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === 'bn' ? 'নিরাপত্তা ও স্টোরেজ' : 'Privacy & Storage'}
                  </span>
                  <span className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    100% On-Device · No Cloud Backup
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AppPreviewCarousel
                slides={APP_LOCK_SLIDES}
                titleEn="App Lock Protection View"
                titleBn="অ্যাপ লক প্রোটেকশন ভিউ"
                subtitleEn="Active protection, Locked Apps, Permissions & Unlock Methods"
                subtitleBn="প্রোটেকশন স্ট্যাটাস, লকড অ্যাপস, পারমিশন ও আনলক অপশন"
                captionEn="App Lock · Protection Active"
                captionBn="অ্যাপ লক · প্রোটেকশন চালু"
              />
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

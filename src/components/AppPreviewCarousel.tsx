import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface SlideItem {
  id: string;
  src: string;
  labelEn: string;
  labelBn: string;
  altEn: string;
  altBn: string;
}

const DEFAULT_HERO_SLIDES: SlideItem[] = [
  {
    id: 'dark-ui',
    src: '/assets/aistudio/Screenshot_20261209-112600_2_5d77dc7a.jpg',
    labelEn: 'Dark Mode',
    labelBn: 'ডার্ক মোড',
    altEn: 'Hidden Vault Android Private Vault screen in Dark Mode',
    altBn: 'ডার্ক মোডে Hidden Vault অ্যান্ড্রয়েড প্রাইভেট ভল্ট স্ক্রিন',
  },
  {
    id: 'light-ui',
    src: '/assets/aistudio/Screenshot_20261209-113444_2_803bef13.jpg',
    labelEn: 'Light Mode',
    labelBn: 'লাইট মোড',
    altEn: 'Hidden Vault Android Private Vault screen in Light Mode',
    altBn: 'লাইট মোডে Hidden Vault অ্যান্ড্রয়েড প্রাইভেট ভল্ট স্ক্রিন',
  },
];

interface AppPreviewCarouselProps {
  slides?: SlideItem[];
  embedded?: boolean;
  titleEn?: string;
  titleBn?: string;
  subtitleEn?: string;
  subtitleBn?: string;
  captionEn?: string;
  captionBn?: string;
}

export const AppPreviewCarousel: React.FC<AppPreviewCarouselProps> = ({
  slides = DEFAULT_HERO_SLIDES,
  embedded = false,
  titleEn = 'App Interface Preview',
  titleBn = 'অ্যাপ ইন্টারফেস প্রিভিউ',
  subtitleEn = 'Swipe horizontally or tap to switch view',
  subtitleBn = 'অন্য থিম দেখতে সোয়াইপ বা ক্লিক করুন',
  captionEn = 'Hidden Vault Private Vault',
  captionBn = 'Hidden Vault প্রাইভেট ভল্ট',
}) => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    setActiveIndex(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startXRef.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startXRef.current === null) return;
    const delta = e.clientX - startXRef.current;
    setDragOffset(delta);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const threshold = 45;
    if (dragOffset <= -threshold && activeIndex < slides.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (dragOffset >= threshold && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
    setIsDragging(false);
    setDragOffset(0);
    startXRef.current = null;
  };

  const hasMultiple = slides.length > 1;
  const activeSlide = slides[activeIndex] ?? slides[0];

  const innerContent = (
    <>
      {!embedded && (
        <div className="mb-4 flex w-full items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-zinc-950 dark:text-white">
              {lang === 'bn' ? titleBn : titleEn}
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {lang === 'bn' ? subtitleBn : subtitleEn}
            </div>
          </div>
          {hasMultiple && (
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
              {activeIndex + 1} / {slides.length}
            </span>
          )}
        </div>
      )}

      {/* Swipeable Single-Screen Frame */}
      <div className="flex w-full items-center justify-center gap-2 sm:gap-3">
        {hasMultiple && (
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={lang === 'bn' ? 'আগের ছবি' : 'Previous screenshot'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-200 dark:hover:bg-[#222222] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div
          onPointerDown={hasMultiple ? handlePointerDown : undefined}
          onPointerMove={hasMultiple ? handlePointerMove : undefined}
          onPointerUp={hasMultiple ? finishDrag : undefined}
          onPointerCancel={hasMultiple ? finishDrag : undefined}
          className={`relative w-full overflow-hidden rounded-[20px] border border-zinc-300 bg-black select-none touch-pan-y dark:border-[#2a2a2a] ${
            hasMultiple ? 'cursor-grab active:cursor-grabbing' : ''
          } ${
            embedded ? 'max-w-[205px]' : 'max-w-[260px] sm:max-w-[275px]'
          }`}
          aria-roledescription={hasMultiple ? 'carousel' : undefined}
          aria-label={lang === 'bn' ? 'অ্যাপ স্ক্রিনশট সোয়াইপার' : 'App screenshot carousel'}
        >
          <div
            className="flex will-change-transform"
            style={{
              transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
              transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {slides.map((slide) => (
              <div key={slide.id} className="w-full shrink-0">
                <img
                  src={slide.src}
                  alt={lang === 'bn' ? slide.altBn : slide.altEn}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full object-contain pointer-events-none select-none"
                />
              </div>
            ))}
          </div>
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === slides.length - 1}
            aria-label={lang === 'bn' ? 'পরের ছবি' : 'Next screenshot'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-200 dark:hover:bg-[#222222] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Mode Switcher Controls */}
      {hasMultiple && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-[#222222] dark:bg-[#161616]">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
                aria-pressed={isActive}
              >
                {lang === 'bn' ? slide.labelBn : slide.labelEn}
              </button>
            );
          })}
        </div>
      )}

      <div className={`${hasMultiple ? 'mt-2' : 'mt-4'} text-center text-[11px] text-zinc-500 dark:text-zinc-400`}>
        {lang === 'bn' ? activeSlide.labelBn : activeSlide.labelEn} ·{' '}
        {lang === 'bn' ? captionBn : captionEn}
      </div>
    </>
  );

  if (embedded) {
    return (
      <div className="flex flex-col items-center border-b border-zinc-200 bg-zinc-100 px-4 py-5 dark:border-[#222222] dark:bg-black">
        {innerContent}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-[#222222] dark:bg-[#0E0E0E]">
      {innerContent}
    </div>
  );
};

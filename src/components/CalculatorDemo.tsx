import React, { useState } from 'react';
import { Delete, FileText, FolderLock, Image, Lock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const CalculatorDemo: React.FC = () => {
  const [expression, setExpression] = useState<string>('0');
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [justEvaluated, setJustEvaluated] = useState<boolean>(false);
  const { t } = useLanguage();

  const handleDigit = (digit: string) => {
    if (justEvaluated) {
      setExpression(digit === '.' ? '0.' : digit);
      setJustEvaluated(false);
      return;
    }
    if (expression === '0' && digit !== '.') {
      setExpression(digit);
      return;
    }
    if (digit === '.') {
      const parts = expression.split(/[+\-×÷]/);
      if (parts[parts.length - 1]?.includes('.')) return;
    }
    if (expression.length < 14) {
      setExpression((prev) => prev + digit);
    }
  };

  const handleOperator = (op: string) => {
    setJustEvaluated(false);
    if (/[+\-×÷]$/.test(expression)) {
      setExpression((prev) => prev.slice(0, -1) + op);
    } else {
      setExpression((prev) => prev + op);
    }
  };

  const handleClear = () => {
    setExpression('0');
    setJustEvaluated(false);
  };

  const handleBackspace = () => {
    if (justEvaluated || expression.length <= 1) {
      setExpression('0');
      setJustEvaluated(false);
      return;
    }
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleEquals = () => {
    if (!justEvaluated && /^\d{4,12}$/.test(expression)) {
      setUnlocked(true);
      setExpression('0');
      setJustEvaluated(false);
      return;
    }

    try {
      const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');
      if (!/^[0-9.+\-*/\s]+$/.test(sanitized)) return;
      const result = Function(`"use strict"; return (${sanitized})`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        const formatted = Number.isInteger(result)
          ? String(result)
          : String(Number(result.toFixed(6)));
        setExpression(formatted);
        setJustEvaluated(true);
      }
    } catch {
      setExpression('Error');
      setJustEvaluated(true);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-[#222222] dark:bg-[#0E0E0E]">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-zinc-200 pb-3 dark:border-[#222222]">
        <div>
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">
            {t.calculatorDemo.title}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {t.calculatorDemo.subtitlePre}{' '}
            <span className="font-mono font-semibold text-violet-600 dark:text-violet-400">
              {t.calculatorDemo.subtitleMid}
            </span>{' '}
            {t.calculatorDemo.subtitlePost}
          </p>
        </div>
        {unlocked && (
          <button
            type="button"
            onClick={() => {
              setUnlocked(false);
              setExpression('0');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-200 dark:hover:bg-[#222222] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{t.calculatorDemo.lockBtn}</span>
          </button>
        )}
      </div>

      {!unlocked ? (
        <div className="mx-auto max-w-[300px] rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-[#222222] dark:bg-[#161616]">
          <div className="mb-4 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-right dark:border-[#222222] dark:bg-black">
            <div className="text-[11px] text-zinc-500 dark:text-zinc-500">
              {t.calculatorDemo.modeTag}
            </div>
            <div className="mt-1 truncate font-mono text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
              {expression}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-sm font-semibold text-zinc-800 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-200 dark:hover:bg-[#222222] cursor-pointer"
            >
              AC
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Backspace"
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-sm font-semibold text-zinc-800 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-200 dark:hover:bg-[#222222] cursor-pointer"
            >
              <Delete className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleOperator('÷')}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-base font-semibold text-violet-600 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-violet-400 dark:hover:bg-[#222222] cursor-pointer"
            >
              ÷
            </button>
            <button
              type="button"
              onClick={() => handleOperator('×')}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-base font-semibold text-violet-600 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-violet-400 dark:hover:bg-[#222222] cursor-pointer"
            >
              ×
            </button>

            {['7', '8', '9'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleDigit(n)}
                className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#222222] cursor-pointer"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOperator('-')}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-base font-semibold text-violet-600 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-violet-400 dark:hover:bg-[#222222] cursor-pointer"
            >
              -
            </button>

            {['4', '5', '6'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleDigit(n)}
                className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#222222] cursor-pointer"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOperator('+')}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-base font-semibold text-violet-600 hover:bg-zinc-200 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-violet-400 dark:hover:bg-[#222222] cursor-pointer"
            >
              +
            </button>

            {['1', '2', '3'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleDigit(n)}
                className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#222222] cursor-pointer"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={handleEquals}
              className="row-span-2 flex items-center justify-center rounded-lg bg-violet-600 font-mono text-lg font-semibold text-white hover:bg-violet-500 cursor-pointer"
              aria-label="Equals"
            >
              =
            </button>

            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="col-span-2 flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#222222] cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => handleDigit('.')}
              className="flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-100 dark:hover:bg-[#222222] cursor-pointer"
            >
              .
            </button>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[300px] rounded-xl border border-emerald-500/30 bg-zinc-50 p-4 dark:bg-[#161616]">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{t.calculatorDemo.unlockedStatus}</span>
          </div>
          <p className="mb-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.calculatorDemo.unlockedDesc}
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-2.5">
                <Image className="h-4 w-4 text-violet-500" />
                <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{t.calculatorDemo.item1}</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{t.calculatorDemo.item1Tag}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-sky-400" />
                <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{t.calculatorDemo.item2}</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{t.calculatorDemo.item2Tag}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-2.5">
                <FolderLock className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{t.calculatorDemo.item3}</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{t.calculatorDemo.item3Tag}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

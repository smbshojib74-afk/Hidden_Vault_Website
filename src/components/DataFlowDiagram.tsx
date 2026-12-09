import React, { useState } from 'react';
import { Cloud, HardDrive, ServerOff, Smartphone, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

type DataZone = 'device' | 'drive' | 'servers' | 'control';

export const DataFlowDiagram: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<DataZone>('device');
  const { t } = useLanguage();
  const zones = t.dataFlow.zones;
  const active = zones.find((z) => z.id === selectedZone) ?? zones[0];

  const getIcon = (id: DataZone) => {
    switch (id) {
      case 'device':
        return <Smartphone className="h-5 w-5 text-emerald-500" />;
      case 'drive':
        return <Cloud className="h-5 w-5 text-sky-400" />;
      case 'servers':
        return <ServerOff className="h-5 w-5 text-violet-500" />;
      case 'control':
        return <Trash2 className="h-5 w-5 text-emerald-500" />;
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-[#222222] dark:bg-[#0E0E0E]">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end dark:border-[#222222]">
        <div>
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {t.dataFlow.kicker}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-950 sm:text-2xl dark:text-white">
            {t.dataFlow.title}
          </h3>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.dataFlow.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {zones.map((zone) => {
          const isSelected = zone.id === selectedZone;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedZone(zone.id)}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                isSelected
                  ? 'border-violet-600 bg-violet-50/70 dark:border-violet-500 dark:bg-[#161616]'
                  : 'border-zinc-200 bg-zinc-50/60 hover:bg-zinc-100 dark:border-[#222222] dark:bg-black dark:hover:bg-[#161616]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                {getIcon(zone.id)}
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {zone.badge}
                </span>
              </div>
              <div className="mt-4">
                <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                  {zone.title}
                </div>
                <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {zone.tag}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="my-6 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs dark:border-[#222222] dark:bg-black">
        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
          <HardDrive className="h-3.5 w-3.5 text-emerald-500" />
          {t.dataFlow.pathLeft}
        </span>
        <span className="font-mono text-zinc-400" aria-hidden="true">
          {t.dataFlow.pathArrow}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
          <Cloud className="h-3.5 w-3.5 text-sky-400" />
          {t.dataFlow.pathMid}
        </span>
        <span className="font-mono text-zinc-400" aria-hidden="true">│</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-violet-600 dark:text-violet-400">
          <ServerOff className="h-3.5 w-3.5" />
          {t.dataFlow.pathRight}
        </span>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-[#222222] dark:bg-[#161616]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
            {active.title}
          </h4>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {active.tag}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {active.summary}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-5 md:grid-cols-3 dark:border-[#222222]">
          {active.items.map((row) => (
            <div key={row.label}>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {row.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {row.destination}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

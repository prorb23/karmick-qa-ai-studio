import { useEffect, useMemo, useState } from 'react';
import { Terminal } from 'lucide-react';
import { KarmickHeader } from './components/KarmickHeader';
import { KarmickKpiStrip } from './components/KarmickKpiStrip';
import { ModernizationPanel } from './components/ModernizationPanel';
import { SprintQualitySvg } from './components/SprintQualitySvg';
import { KARMICK_STACK_TRACKS } from './data/karmickStacks';
import { evaluateKarmickQa } from './engine/karmickQaEngine';
import type { KarmickStackId, ModernizationLevers } from './engine/types';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTrackId, setActiveTrackId] = useState<KarmickStackId>(KARMICK_STACK_TRACKS[0].id);
  const [leversByTrack, setLeversByTrack] = useState<Record<KarmickStackId, ModernizationLevers>>(() => ({
    'dotnet-core-api': KARMICK_STACK_TRACKS[0].defaultLevers,
    'php-laravel-commerce': KARMICK_STACK_TRACKS[1].defaultLevers,
    'e2e-playwright-qa': KARMICK_STACK_TRACKS[2].defaultLevers,
  }));

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const activeTrack = useMemo(
    () => KARMICK_STACK_TRACKS.find((t) => t.id === activeTrackId) ?? KARMICK_STACK_TRACKS[0],
    [activeTrackId],
  );

  const activeLevers = leversByTrack[activeTrack.id];
  const summary = useMemo(
    () => evaluateKarmickQa(activeTrack, activeLevers),
    [activeTrack, activeLevers],
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#000000] text-[#171717] dark:text-[#EDEDED] transition-colors duration-200">
      <KarmickHeader
        tracks={KARMICK_STACK_TRACKS}
        activeTrackId={activeTrack.id}
        onSelectTrack={setActiveTrackId}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <section className="flex flex-col gap-2 rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Terminal className="h-4 w-4 text-[#0070F3]" />
              <h1 className="text-base font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                {activeTrack.name}
              </h1>
              <span className="rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#111111] px-2 py-0.5 font-mono text-[11px] text-[#666666] dark:text-[#888888]">
                {activeTrack.stackBadge}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {activeTrack.description}
            </p>
          </div>
          <div className="shrink-0 font-mono text-xs tabular-nums text-[#666666] dark:text-[#888888]">
            {activeTrack.monthlySuitesRun} suites/mo
          </div>
        </section>

        <KarmickKpiStrip summary={summary} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ModernizationPanel
              levers={activeLevers}
              onChange={(next) =>
                setLeversByTrack((prev) => ({ ...prev, [activeTrack.id]: next }))
              }
              onReset={() =>
                setLeversByTrack((prev) => ({
                  ...prev,
                  [activeTrack.id]: activeTrack.defaultLevers,
                }))
              }
            />
          </div>
          <div className="lg:col-span-8">
            <SprintQualitySvg trajectory={summary.trajectory} />
          </div>
        </div>
      </main>

      <footer className="border-t border-[#EAEAEA] dark:border-[#222222] py-5 text-center text-xs text-[#666666] dark:text-[#888888]">
        Built by <span className="font-medium text-[#171717] dark:text-[#EDEDED]">Ranit Bhattacharya</span> for{' '}
        <span className="font-medium text-[#171717] dark:text-[#EDEDED]">Karmick Solutions</span> · .NET / PHP / QA Engineering Demo
      </footer>
    </div>
  );
}

export default App;

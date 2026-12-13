import { RotateCcw, Sliders } from 'lucide-react';
import type { ModernizationLevers } from '../engine/types';

interface ModernizationPanelProps {
  levers: ModernizationLevers;
  onChange: (next: ModernizationLevers) => void;
  onReset: () => void;
}

export function ModernizationPanel({ levers, onChange, onReset }: ModernizationPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            AI Refactor &amp; QA Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="ai-cov" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              AI Test Synthesis Coverage
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.aiTestGenCoveragePct}%
            </span>
          </div>
          <input
            id="ai-cov"
            type="range"
            min={40}
            max={98}
            step={1}
            value={levers.aiTestGenCoveragePct}
            onChange={(e) =>
              onChange({ ...levers, aiTestGenCoveragePct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="ast-depth" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              AST Static &amp; Security Depth
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              Level {levers.staticAnalysisDepth}/10
            </span>
          </div>
          <input
            id="ast-depth"
            type="range"
            min={1}
            max={10}
            step={1}
            value={levers.staticAnalysisDepth}
            onChange={(e) =>
              onChange({ ...levers, staticAnalysisDepth: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="batch-size" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              PR Refactor Batch Size
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.refactorBatchSize} files/PR
            </span>
          </div>
          <input
            id="batch-size"
            type="range"
            min={5}
            max={40}
            step={1}
            value={levers.refactorBatchSize}
            onChange={(e) =>
              onChange({ ...levers, refactorBatchSize: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Self-Healing DOM Selectors
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Auto-repairs Playwright &amp; UI locators on layout shifts
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.autoHealSelectorsEnabled}
              onChange={(e) =>
                onChange({ ...levers, autoHealSelectorsEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Zero-Downtime Canary Rollout
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Progressive 10% traffic shift with auto-rollback
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.zeroDowntimeCanaryEnabled}
              onChange={(e) =>
                onChange({ ...levers, zeroDowntimeCanaryEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

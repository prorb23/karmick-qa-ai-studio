import { CheckCircle2, Clock, ShieldAlert, Sparkles } from 'lucide-react';
import type { KarmickQaSummary } from '../engine/types';

interface KarmickKpiStripProps {
  summary: KarmickQaSummary;
}

export function KarmickKpiStrip({ summary }: KarmickKpiStripProps) {
  const cards = [
    {
      label: 'Code Quality Score',
      value: `${summary.qualityScorePct.toFixed(1)}%`,
      sub: summary.gateVerdict === 'SHIP_TO_PROD' ? 'Gate: SHIP TO PROD' : 'Gate: STAGING HOLD',
      icon: CheckCircle2,
      accent: summary.gateVerdict === 'SHIP_TO_PROD' ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Regression Risk',
      value: `${summary.regressionRiskPct.toFixed(2)}%`,
      sub: 'Target <= 4.00% for release',
      icon: ShieldAlert,
      accent: summary.regressionRiskPct <= 4.0 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Release Cycle Time',
      value: `${summary.releaseCycleHrs.toFixed(1)} hrs`,
      sub: 'PR merge to verified deploy',
      icon: Clock,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'QA Hours Saved / Mo',
      value: `${summary.qaHoursSavedPerMo} hrs`,
      sub: 'AI test synthesis + auto-heal',
      icon: Sparkles,
      accent: 'text-[#0070F3]',
    },
  ];

  return (
    <section aria-label="Karmick QA KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}

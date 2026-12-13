import type {
  KarmickQaSummary,
  KarmickStackTrack,
  ModernizationLevers,
  SprintQualityPoint,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

/**
 * Evaluates AI-assisted code modernization quality, regression risk,
 * and QA cycle time for Karmick Solutions engineering tracks.
 */
export function evaluateKarmickQa(
  track: KarmickStackTrack,
  levers: ModernizationLevers,
): KarmickQaSummary {
  const cov = clamp(levers.aiTestGenCoveragePct, 40, 98);
  const depth = clamp(levers.staticAnalysisDepth, 1, 10);
  const batch = clamp(levers.refactorBatchSize, 5, 40);

  const qualityScorePct = roundTo(
    clamp(
      track.baseQualityScorePct +
        (cov - 75) * 0.25 +
        depth * 0.55 -
        Math.max(0, batch - 20) * 0.22 +
        (levers.autoHealSelectorsEnabled ? 1.6 : 0),
      65,
      99.2,
    ),
    1,
  );

  const regressionRiskPct = roundTo(
    clamp(
      track.baseRegressionRiskPct -
        (cov - 60) * 0.11 -
        depth * 0.28 +
        Math.max(0, batch - 15) * 0.14 -
        (levers.zeroDowntimeCanaryEnabled ? 1.4 : 0),
      0.6,
      18.0,
    ),
    2,
  );

  const releaseCycleHrs = roundTo(
    clamp(
      track.baseCycleTimeHrs * (1 - (cov - 40) * 0.0055) * (levers.autoHealSelectorsEnabled ? 0.78 : 1),
      2.5,
      24.0,
    ),
    1,
  );

  const qaHoursSavedPerMo = Math.round(
    track.monthlySuitesRun * 0.35 * (cov / 100) * (levers.autoHealSelectorsEnabled ? 1.25 : 1),
  );

  const gateVerdict =
    qualityScorePct >= 88 && regressionRiskPct <= 4.0 ? 'SHIP_TO_PROD' : 'STAGING_HOLD';

  const sprints = ['Sprint 1', 'Sprint 2', 'Sprint 3', 'Sprint 4', 'Sprint 5', 'Sprint 6'];
  const trajectory: SprintQualityPoint[] = sprints.map((sprint, i) => {
    const progress = (i + 1) / sprints.length;
    return {
      sprint,
      coveragePct: roundTo(clamp(52 + (cov - 52) * (0.25 + 0.75 * progress), 40, 99), 1),
      regressionRiskPct: roundTo(
        clamp(12.5 - (12.5 - regressionRiskPct) * progress, 0.5, 18),
        2,
      ),
    };
  });

  return {
    qualityScorePct,
    regressionRiskPct,
    releaseCycleHrs,
    qaHoursSavedPerMo,
    gateVerdict,
    trajectory,
  };
}

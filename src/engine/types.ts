export type KarmickStackId = 'dotnet-core-api' | 'php-laravel-commerce' | 'e2e-playwright-qa';

export interface ModernizationLevers {
  aiTestGenCoveragePct: number; // 40 to 98
  staticAnalysisDepth: number; // 1 to 10
  refactorBatchSize: number; // 5 to 40
  autoHealSelectorsEnabled: boolean;
  zeroDowntimeCanaryEnabled: boolean;
}

export interface KarmickStackTrack {
  id: KarmickStackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseQualityScorePct: number;
  baseRegressionRiskPct: number;
  baseCycleTimeHrs: number;
  monthlySuitesRun: number;
  defaultLevers: ModernizationLevers;
}

export interface SprintQualityPoint {
  sprint: string;
  coveragePct: number;
  regressionRiskPct: number;
}

export interface KarmickQaSummary {
  qualityScorePct: number;
  regressionRiskPct: number;
  releaseCycleHrs: number;
  qaHoursSavedPerMo: number;
  gateVerdict: 'SHIP_TO_PROD' | 'STAGING_HOLD';
  trajectory: SprintQualityPoint[];
}

import type { KarmickStackTrack } from '../engine/types';

export const KARMICK_STACK_TRACKS: KarmickStackTrack[] = [
  {
    id: 'dotnet-core-api',
    name: '.NET 8 Enterprise API Modernization',
    shortLabel: '.NET Core AI',
    stackBadge: 'C# · ASP.NET Core · SQL Server · AI Refactor',
    description:
      'AI-assisted migration from legacy .NET Framework monoliths to clean ASP.NET Core microservices with xUnit test synthesis.',
    baseQualityScorePct: 86.0,
    baseRegressionRiskPct: 7.4,
    baseCycleTimeHrs: 18,
    monthlySuitesRun: 340,
    defaultLevers: {
      aiTestGenCoveragePct: 85,
      staticAnalysisDepth: 8,
      refactorBatchSize: 15,
      autoHealSelectorsEnabled: true,
      zeroDowntimeCanaryEnabled: true,
    },
  },
  {
    id: 'php-laravel-commerce',
    name: 'PHP / Laravel & eCommerce Velocity',
    shortLabel: 'PHP / Laravel AI',
    stackBadge: 'PHP 8.3 · Laravel · WooCommerce · Magento',
    description:
      'Automated PHPUnit & checkout-flow regression synthesis for POS-integrated retail & custom eCommerce storefronts.',
    baseQualityScorePct: 84.5,
    baseRegressionRiskPct: 8.2,
    baseCycleTimeHrs: 14,
    monthlySuitesRun: 420,
    defaultLevers: {
      aiTestGenCoveragePct: 82,
      staticAnalysisDepth: 7,
      refactorBatchSize: 18,
      autoHealSelectorsEnabled: true,
      zeroDowntimeCanaryEnabled: true,
    },
  },
  {
    id: 'e2e-playwright-qa',
    name: 'Autonomous Web & Mobile QA Copilot',
    shortLabel: 'Autonomous QA',
    stackBadge: 'Playwright · WCAG 2.2 · Visual Regression',
    description:
      'Self-healing E2E selector engine, Core Web Vitals checks, and cross-browser UI verification for client releases.',
    baseQualityScorePct: 88.2,
    baseRegressionRiskPct: 6.1,
    baseCycleTimeHrs: 11,
    monthlySuitesRun: 580,
    defaultLevers: {
      aiTestGenCoveragePct: 90,
      staticAnalysisDepth: 8,
      refactorBatchSize: 12,
      autoHealSelectorsEnabled: true,
      zeroDowntimeCanaryEnabled: false,
    },
  },
];

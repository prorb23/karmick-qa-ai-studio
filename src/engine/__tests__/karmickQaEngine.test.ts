import { describe, expect, it } from 'vitest';
import { KARMICK_STACK_TRACKS } from '../../data/karmickStacks';
import { evaluateKarmickQa } from '../karmickQaEngine';

describe('evaluateKarmickQa', () => {
  const track = KARMICK_STACK_TRACKS[0];

  it('produces a 6-sprint trajectory with rising coverage and falling regression risk', () => {
    const summary = evaluateKarmickQa(track, track.defaultLevers);
    expect(summary.trajectory).toHaveLength(6);
    expect(summary.qualityScorePct).toBeGreaterThan(80);

    for (let i = 1; i < summary.trajectory.length; i += 1) {
      expect(summary.trajectory[i].coveragePct).toBeGreaterThanOrEqual(
        summary.trajectory[i - 1].coveragePct,
      );
      expect(summary.trajectory[i].regressionRiskPct).toBeLessThanOrEqual(
        summary.trajectory[i - 1].regressionRiskPct,
      );
    }
  });

  it('reduces release cycle time and increases QA hours saved when auto-heal is enabled', () => {
    const manual = evaluateKarmickQa(track, {
      ...track.defaultLevers,
      autoHealSelectorsEnabled: false,
    });
    const autoHeal = evaluateKarmickQa(track, {
      ...track.defaultLevers,
      autoHealSelectorsEnabled: true,
    });

    expect(autoHeal.releaseCycleHrs).toBeLessThan(manual.releaseCycleHrs);
    expect(autoHeal.qaHoursSavedPerMo).toBeGreaterThan(manual.qaHoursSavedPerMo);
  });
});

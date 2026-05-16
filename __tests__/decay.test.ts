import {applyDecay, clamp, computeMood} from '../src/game/decay';
import {OFFLINE_DECAY_CAP_MIN} from '../src/game/constants';

describe('clamp', () => {
  it('keeps values in [0, 100]', () => {
    expect(clamp(50)).toBe(50);
    expect(clamp(-5)).toBe(0);
    expect(clamp(150)).toBe(100);
  });

  it('handles NaN and Infinity', () => {
    expect(clamp(NaN)).toBe(0);
    expect(clamp(Infinity)).toBe(100);
    expect(clamp(-Infinity)).toBe(0);
  });
});

describe('computeMood', () => {
  it('returns sick when any stat below 15', () => {
    expect(
      computeMood({
        hunger: 10,
        thirst: 80,
        love: 80,
        cleanliness: 80,
        energy: 80,
      }),
    ).toBe('sick');
  });

  it('returns happy when avg over 75', () => {
    expect(
      computeMood({
        hunger: 90,
        thirst: 80,
        love: 80,
        cleanliness: 80,
        energy: 80,
      }),
    ).toBe('happy');
  });

  it('returns sad when avg under 40 and no stat below 15', () => {
    expect(
      computeMood({
        hunger: 30,
        thirst: 30,
        love: 30,
        cleanliness: 30,
        energy: 30,
      }),
    ).toBe('sad');
  });

  it('returns neutral otherwise', () => {
    expect(
      computeMood({
        hunger: 60,
        thirst: 60,
        love: 60,
        cleanliness: 60,
        energy: 60,
      }),
    ).toBe('neutral');
  });
});

describe('applyDecay', () => {
  const base = {
    hunger: 100,
    thirst: 100,
    love: 100,
    cleanliness: 100,
    energy: 100,
    lastTickAt: 0,
  };

  it('decays per-minute according to constants over 60min', () => {
    const result = applyDecay(base, 60 * 60_000);
    expect(result.stats.hunger).toBeCloseTo(85, 1);
    expect(result.stats.thirst).toBeCloseTo(79, 1);
    expect(result.stats.love).toBeCloseTo(94, 1);
    expect(result.stats.cleanliness).toBeCloseTo(88, 1);
    expect(result.stats.energy).toBeCloseTo(91, 1);
    expect(result.capped).toBe(false);
  });

  it('clamps offline decay to 24h cap', () => {
    const result = applyDecay(base, 7 * 24 * 60 * 60_000);
    expect(result.elapsedMin).toBe(OFFLINE_DECAY_CAP_MIN);
    expect(result.capped).toBe(true);
    expect(result.stats.hunger).toBeGreaterThanOrEqual(0);
  });

  it('never produces NaN values', () => {
    const result = applyDecay(base, 9999 * 24 * 60 * 60_000);
    Object.values(result.stats).forEach(v => {
      expect(Number.isFinite(v)).toBe(true);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
    });
  });

  it('updates lastTickAt to now', () => {
    const result = applyDecay(base, 1234567);
    expect(result.lastTickAt).toBe(1234567);
  });
});

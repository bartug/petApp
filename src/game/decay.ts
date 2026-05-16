import {Mood, PetStats, PetState, STAT_KEYS, StatKey} from '../types/pet';
import {
  DECAY_PER_MIN,
  MOOD_THRESHOLDS,
  OFFLINE_DECAY_CAP_MIN,
  STAT_MAX,
  STAT_MIN,
} from './constants';

export const clamp = (n: number, min = STAT_MIN, max = STAT_MAX): number => {
  if (Number.isNaN(n)) {
    return min;
  }
  if (n < min) {
    return min;
  }
  if (n > max) {
    return max;
  }
  return n;
};

export const computeMood = (stats: PetStats): Mood => {
  const values = STAT_KEYS.map(k => stats[k]);
  const min = Math.min(...values);
  const avg = values.reduce((s, v) => s + v, 0) / values.length;

  if (min < MOOD_THRESHOLDS.sickAny) {
    return 'sick';
  }
  if (avg < MOOD_THRESHOLDS.sadAvg) {
    return 'sad';
  }
  if (avg > MOOD_THRESHOLDS.happyAvg) {
    return 'happy';
  }
  return 'neutral';
};

export interface ApplyDecayResult {
  stats: PetStats;
  mood: Mood;
  lastTickAt: number;
  elapsedMin: number;
  capped: boolean;
}

export const applyDecay = (
  pet: Pick<PetState, StatKey | 'lastTickAt'>,
  now: number,
): ApplyDecayResult => {
  const rawElapsedMin = Math.max(0, (now - pet.lastTickAt) / 60_000);
  const capped = rawElapsedMin > OFFLINE_DECAY_CAP_MIN;
  const elapsedMin = Math.min(rawElapsedMin, OFFLINE_DECAY_CAP_MIN);

  const stats: PetStats = {
    hunger: clamp(pet.hunger - DECAY_PER_MIN.hunger * elapsedMin),
    thirst: clamp(pet.thirst - DECAY_PER_MIN.thirst * elapsedMin),
    love: clamp(pet.love - DECAY_PER_MIN.love * elapsedMin),
    cleanliness: clamp(pet.cleanliness - DECAY_PER_MIN.cleanliness * elapsedMin),
    energy: clamp(pet.energy - DECAY_PER_MIN.energy * elapsedMin),
  };

  return {
    stats,
    mood: computeMood(stats),
    lastTickAt: now,
    elapsedMin,
    capped,
  };
};

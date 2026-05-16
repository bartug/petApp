import {Mood} from '../types/pet';
import {COIN_REWARD_AD} from './constants';

export const adRewardCoins = (mood: Mood): number => {
  switch (mood) {
    case 'sick':
      return Math.floor(COIN_REWARD_AD / 2);
    case 'sad':
      return Math.floor(COIN_REWARD_AD * 0.75);
    case 'happy':
      return Math.floor(COIN_REWARD_AD * 1.5);
    default:
      return COIN_REWARD_AD;
  }
};

export const canAfford = (coins: number, price: number): boolean => {
  return coins >= price;
};

export const DAILY_BONUS_COINS = 50;
export const DAILY_STREAK_BONUS_PER_DAY = 10;
export const DAILY_STREAK_MAX = 7;

export const ACTION_REWARD_COINS = 2;
export const ACTION_REWARD_COOLDOWN_MS = 60_000;

const ONE_DAY = 24 * 60 * 60_000;

export const isDailyAvailable = (lastDailyAt = 0): boolean => {
  return Date.now() - lastDailyAt >= ONE_DAY;
};

export const isStreakBroken = (lastDailyAt = 0): boolean => {
  return Date.now() - lastDailyAt > 2 * ONE_DAY;
};

export const dailyBonusAmount = (streak: number): number => {
  const capped = Math.min(streak, DAILY_STREAK_MAX);
  return DAILY_BONUS_COINS + capped * DAILY_STREAK_BONUS_PER_DAY;
};

export const formatCoins = (amount: number): string => {
  if (amount < 1000) {
    return String(amount);
  }
  return `${(amount / 1000).toFixed(1)}k`;
};

export const msUntilNextDaily = (lastDailyAt = 0): number => {
  const next = lastDailyAt + ONE_DAY;
  return Math.max(0, next - Date.now());
};

export const formatHoursMinutes = (ms: number): string => {
  const totalMin = Math.ceil(ms / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h <= 0) {
    return `${m} dk`;
  }
  return `${h} sa ${m} dk`;
};

import {DECAY_PER_MIN, MOOD_THRESHOLDS, STAT_MAX} from '../game/constants';
import {applyDecay} from '../game/decay';
import {Mood, PetState, STAT_KEYS, StatKey} from '../types/pet';

export interface PetNotification {
  id: string;
  title: string;
  body: string;
  triggerAt: number;
  stat?: StatKey;
  threshold?: number;
}

export interface NotificationScheduler {
  schedule(n: PetNotification): Promise<void>;
  cancelAll(): Promise<void>;
  requestPermission(): Promise<boolean>;
}

const stubScheduler: NotificationScheduler = {
  async schedule() {},
  async cancelAll() {},
  async requestPermission() {
    return false;
  },
};

let active: NotificationScheduler = stubScheduler;

export const setNotificationScheduler = (s: NotificationScheduler) => {
  active = s;
};

const STAT_LABELS: Record<StatKey, string> = {
  hunger: 'a\u00e7',
  thirst: 'susam\u0131\u015f',
  love: 'sevgisiz',
  cleanliness: 'kirli',
  energy: 'yorgun',
};

const STAT_BODY: Record<StatKey, string> = {
  hunger: 'kar\u0131nlar\u0131m gurulduyor, mama l\u00fctfen!',
  thirst: 'biraz su getirir misin?',
  love: 'sar\u0131lmaya ihtiyac\u0131m var \u2764\ufe0f',
  cleanliness: 'kakam\u0131 yapt\u0131m, temizlenmeliyim!',
  energy: '\u00e7ok yorgunum, oynayal\u0131m m\u0131?',
};

const URGENT_THRESHOLD = MOOD_THRESHOLDS.sickAny + 5;
const WARN_THRESHOLD = MOOD_THRESHOLDS.sadAvg;

export const computeReminders = (pet: PetState, now = Date.now()): PetNotification[] => {
  const reminders: PetNotification[] = [];
  for (const k of STAT_KEYS) {
    const value = pet[k];
    const decay = DECAY_PER_MIN[k];
    if (decay <= 0) {
      continue;
    }
    if (value > WARN_THRESHOLD) {
      const minutesToWarn = (value - WARN_THRESHOLD) / decay;
      reminders.push({
        id: `${pet.id}_${k}_warn`,
        title: `${pet.name} biraz ${STAT_LABELS[k]}`,
        body: STAT_BODY[k],
        triggerAt: now + minutesToWarn * 60_000,
        stat: k,
        threshold: WARN_THRESHOLD,
      });
    }
    if (value > URGENT_THRESHOLD) {
      const minutesToUrgent = (value - URGENT_THRESHOLD) / decay;
      reminders.push({
        id: `${pet.id}_${k}_urgent`,
        title: `${pet.name} \u00e7ok ${STAT_LABELS[k]}!`,
        body: STAT_BODY[k],
        triggerAt: now + minutesToUrgent * 60_000,
        stat: k,
        threshold: URGENT_THRESHOLD,
      });
    }
  }
  return reminders.sort((a, b) => a.triggerAt - b.triggerAt);
};

export const rescheduleAll = async (pet: PetState) => {
  await active.cancelAll();
  const reminders = computeReminders(pet);
  for (const r of reminders.slice(0, 8)) {
    await active.schedule(r);
  }
};

export const requestPermission = (): Promise<boolean> => active.requestPermission();

export interface AwaySummary {
  elapsedMin: number;
  capped: boolean;
  changedStats: Partial<Record<StatKey, number>>;
  newMood: Mood;
  prevMood: Mood;
  needsAttention: boolean;
  topNeed?: StatKey;
}

export const computeAwaySummary = (pet: PetState, now = Date.now()): AwaySummary => {
  const decayed = applyDecay(pet, now);
  const changed: Partial<Record<StatKey, number>> = {};
  let topNeed: StatKey | undefined;
  let topDelta = 0;
  for (const k of STAT_KEYS) {
    const delta = pet[k] - decayed.stats[k];
    if (delta > 0.5) {
      changed[k] = Math.round(delta);
      if (delta > topDelta) {
        topDelta = delta;
        topNeed = k;
      }
    }
  }
  return {
    elapsedMin: decayed.elapsedMin,
    capped: decayed.capped,
    changedStats: changed,
    newMood: decayed.mood,
    prevMood: pet.mood,
    needsAttention:
      decayed.mood === 'sad' ||
      decayed.mood === 'sick' ||
      Math.min(...STAT_KEYS.map(k => decayed.stats[k])) < WARN_THRESHOLD,
    topNeed,
  };
};

export const summaryMessage = (summary: AwaySummary, name: string): string | null => {
  if (summary.elapsedMin < 1) {
    return null;
  }
  const minutes = Math.round(summary.elapsedMin);
  const human = minutes < 60 ? `${minutes} dk` : `${Math.floor(minutes / 60)} sa ${minutes % 60} dk`;
  if (summary.needsAttention && summary.topNeed) {
    return `${human} sonra ${name} \u00e7ok ${STAT_LABELS[summary.topNeed]}. Hemen yan\u0131na git!`;
  }
  if (summary.elapsedMin >= 30) {
    return `${human} sonra geri d\u00f6nd\u00fcn. ${name} seni \u00f6zledi.`;
  }
  return null;
};

export const STAT_FILL_LABEL: Record<StatKey, string> = STAT_LABELS;

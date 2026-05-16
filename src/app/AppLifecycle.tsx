import React, {createContext, useCallback, useContext, useEffect, useRef, useState} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {usePetStore} from '../store/petStore';
import {
  AwaySummary,
  computeAwaySummary,
  rescheduleAll,
  summaryMessage,
} from '../services/notifications';
import {STAT_KEYS, StatKey} from '../types/pet';
import {MOOD_THRESHOLDS} from '../game/constants';

interface LifecycleCtx {
  awaySummary: AwaySummary | null;
  awayMessage: string | null;
  dismiss: () => void;
  interventionVisible: boolean;
  interventionStat: StatKey | null;
  dismissIntervention: () => void;
  triggerIntervention: (stat: StatKey) => void;
}

const Ctx = createContext<LifecycleCtx>({
  awaySummary: null,
  awayMessage: null,
  dismiss: () => {},
  interventionVisible: false,
  interventionStat: null,
  dismissIntervention: () => {},
  triggerIntervention: () => {},
});

export const useAppLifecycle = () => useContext(Ctx);

const BACKGROUND_THRESHOLD_MS = 30_000;
const FOREGROUND_CHECK_MS = 45_000;
const INTERVENTION_COOLDOWN_MS = 5 * 60_000;
const CRITICAL_THRESHOLD = MOOD_THRESHOLDS.sickAny;

const findCriticalStat = (pet: {hunger: number; thirst: number; love: number; cleanliness: number; energy: number}): StatKey | null => {
  let worstKey: StatKey | null = null;
  let worstVal = CRITICAL_THRESHOLD;
  for (const k of STAT_KEYS) {
    const v = pet[k];
    if (v < worstVal) {
      worstVal = v;
      worstKey = k;
    }
  }
  return worstKey;
};

export const AppLifecycleProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [awaySummary, setAwaySummary] = useState<AwaySummary | null>(null);
  const [awayMessage, setAwayMessage] = useState<string | null>(null);
  const [interventionVisible, setInterventionVisible] = useState(false);
  const [interventionStat, setInterventionStat] = useState<StatKey | null>(null);
  const lastBackgroundAt = useRef<number>(0);
  const lastInterventionAt = useRef<number>(0);
  const currentState = useRef<AppStateStatus>(AppState.currentState);

  const triggerIntervention = useCallback((stat: StatKey) => {
    const now = Date.now();
    if (now - lastInterventionAt.current < INTERVENTION_COOLDOWN_MS) {
      return;
    }
    lastInterventionAt.current = now;
    setInterventionStat(stat);
    setInterventionVisible(true);
  }, []);

  const dismissIntervention = useCallback(() => {
    setInterventionVisible(false);
    setInterventionStat(null);
  }, []);

  const refreshFromBackground = useCallback(() => {
    const pet = usePetStore.getState().pet;
    if (!pet) {
      return;
    }
    const summary = computeAwaySummary(pet);
    if (summary.elapsedMin < 1) {
      return;
    }
    const tick = usePetStore.getState().tick;
    tick();
    const fresh = usePetStore.getState().pet;
    if (fresh) {
      rescheduleAll(fresh).catch(() => {});
      const critical = findCriticalStat(fresh);
      if (critical) {
        triggerIntervention(critical);
      }
    }
    const msg = summaryMessage(summary, pet.name);
    if (msg) {
      setAwaySummary(summary);
      setAwayMessage(msg);
    }
  }, [triggerIntervention]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (next: AppStateStatus) => {
      const prev = currentState.current;
      currentState.current = next;
      if (prev.match(/inactive|background/) && next === 'active') {
        const elapsed = Date.now() - lastBackgroundAt.current;
        if (elapsed >= BACKGROUND_THRESHOLD_MS) {
          refreshFromBackground();
        }
      } else if (next.match(/inactive|background/)) {
        lastBackgroundAt.current = Date.now();
        const pet = usePetStore.getState().pet;
        if (pet) {
          rescheduleAll(pet).catch(() => {});
        }
      }
    });
    const initial = usePetStore.getState().pet;
    if (initial) {
      rescheduleAll(initial).catch(() => {});
    }
    return () => sub.remove();
  }, [refreshFromBackground]);

  useEffect(() => {
    const id = setInterval(() => {
      if (currentState.current !== 'active') {
        return;
      }
      if (interventionVisible) {
        return;
      }
      const tick = usePetStore.getState().tick;
      tick();
      const pet = usePetStore.getState().pet;
      if (!pet) {
        return;
      }
      const critical = findCriticalStat(pet);
      if (critical) {
        triggerIntervention(critical);
      }
    }, FOREGROUND_CHECK_MS);
    return () => clearInterval(id);
  }, [interventionVisible, triggerIntervention]);

  const dismiss = useCallback(() => {
    setAwaySummary(null);
    setAwayMessage(null);
  }, []);

  return (
    <Ctx.Provider
      value={{
        awaySummary,
        awayMessage,
        dismiss,
        interventionVisible,
        interventionStat,
        dismissIntervention,
        triggerIntervention,
      }}>
      {children}
    </Ctx.Provider>
  );
};

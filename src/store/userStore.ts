import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import {AppUser, CoinSource, CoinTransaction} from '../types/user';
import {mmkvStorage} from './persist';
import {
  ACTION_REWARD_COINS,
  ACTION_REWARD_COOLDOWN_MS,
  dailyBonusAmount,
  isDailyAvailable,
  isStreakBroken,
} from '../game/economy';

const TX_LIMIT = 30;

interface DailyResult {
  success: boolean;
  amount: number;
  streak: number;
}

interface UserStore {
  user: AppUser | null;
  setUser: (user: AppUser | null) => void;
  addCoins: (amount: number, source?: CoinSource, note?: string) => void;
  spendCoins: (amount: number, note?: string) => boolean;
  ownSkin: (skinId: string) => void;
  ownCostume: (costumeId: string) => void;
  ownColor: (colorId: string) => void;
  setCurrentPetId: (petId: string | null) => void;
  claimDailyBonus: () => DailyResult;
  rewardActionIfAllowed: () => number;
  reset: () => void;
}

const appendTx = (
  user: AppUser,
  amount: number,
  source: CoinSource,
  note?: string,
): AppUser => {
  const tx: CoinTransaction = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    amount,
    source,
    note,
    at: Date.now(),
  };
  const list = [...(user.transactions ?? []), tx].slice(-TX_LIMIT);
  return {...user, transactions: list};
};

export const useUserStore = create<UserStore>()(
  persist(
    set => ({
      user: null,
      setUser: user => set({user}),
      addCoins: (amount, source = 'reward', note) =>
        set(state => {
          if (!state.user || amount <= 0) {
            return state;
          }
          const updated: AppUser = {
            ...state.user,
            coins: state.user.coins + amount,
          };
          return {user: appendTx(updated, amount, source, note)};
        }),
      spendCoins: (amount, note) => {
        const state = useUserStore.getState();
        if (!state.user || state.user.coins < amount) {
          return false;
        }
        const updated: AppUser = {
          ...state.user,
          coins: state.user.coins - amount,
        };
        set({user: appendTx(updated, -amount, 'spend', note)});
        return true;
      },
      ownSkin: skinId =>
        set(state =>
          state.user && !state.user.ownedSkins.includes(skinId)
            ? {
                user: {
                  ...state.user,
                  ownedSkins: [...state.user.ownedSkins, skinId],
                },
              }
            : state,
        ),
      ownCostume: costumeId =>
        set(state =>
          state.user && !state.user.ownedCostumes.includes(costumeId)
            ? {
                user: {
                  ...state.user,
                  ownedCostumes: [...state.user.ownedCostumes, costumeId],
                },
              }
            : state,
        ),
      ownColor: colorId =>
        set(state =>
          state.user && !state.user.ownedColors.includes(colorId)
            ? {
                user: {
                  ...state.user,
                  ownedColors: [...state.user.ownedColors, colorId],
                },
              }
            : state,
        ),
      setCurrentPetId: petId =>
        set(state =>
          state.user ? {user: {...state.user, currentPetId: petId}} : state,
        ),
      claimDailyBonus: () => {
        const state = useUserStore.getState();
        if (!state.user) {
          return {success: false, amount: 0, streak: 0};
        }
        if (!isDailyAvailable(state.user.lastDailyAt ?? 0)) {
          return {
            success: false,
            amount: 0,
            streak: state.user.dailyStreak ?? 0,
          };
        }
        const broken = isStreakBroken(state.user.lastDailyAt ?? 0);
        const newStreak = broken ? 1 : (state.user.dailyStreak ?? 0) + 1;
        const amount = dailyBonusAmount(newStreak - 1);
        const updated: AppUser = {
          ...state.user,
          coins: state.user.coins + amount,
          lastDailyAt: Date.now(),
          dailyStreak: newStreak,
        };
        set({
          user: appendTx(
            updated,
            amount,
            'daily',
            `${newStreak}. g\u00fcn`,
          ),
        });
        return {success: true, amount, streak: newStreak};
      },
      rewardActionIfAllowed: () => {
        const state = useUserStore.getState();
        if (!state.user) {
          return 0;
        }
        const last = state.user.lastActionRewardAt ?? 0;
        if (Date.now() - last < ACTION_REWARD_COOLDOWN_MS) {
          return 0;
        }
        const updated: AppUser = {
          ...state.user,
          coins: state.user.coins + ACTION_REWARD_COINS,
          lastActionRewardAt: Date.now(),
        };
        set({
          user: appendTx(updated, ACTION_REWARD_COINS, 'action', 'bak\u0131m'),
        });
        return ACTION_REWARD_COINS;
      },
      reset: () => set({user: null}),
    }),
    {
      name: 'user-store',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);

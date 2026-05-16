export type AuthProvider = 'google.com' | 'apple.com';

export type CoinSource =
  | 'daily'
  | 'action'
  | 'ad'
  | 'streak'
  | 'iap'
  | 'spend'
  | 'reward';

export interface CoinTransaction {
  id: string;
  amount: number;
  source: CoinSource;
  note?: string;
  at: number;
}

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  provider: AuthProvider;
  coins: number;
  ownedSkins: string[];
  ownedCostumes: string[];
  ownedColors: string[];
  currentPetId: string | null;
  createdAt: number;
  lastDailyAt?: number;
  dailyStreak?: number;
  lastActionRewardAt?: number;
  transactions?: CoinTransaction[];
}

export const DEFAULT_USER = (
  uid: string,
  email: string | null,
  displayName: string | null,
  provider: AuthProvider,
): AppUser => ({
  uid,
  email,
  displayName,
  provider,
  coins: 50,
  ownedSkins: ['cat_default'],
  ownedCostumes: [],
  ownedColors: ['col_default'],
  currentPetId: null,
  createdAt: Date.now(),
  lastDailyAt: 0,
  dailyStreak: 0,
  lastActionRewardAt: 0,
  transactions: [],
});

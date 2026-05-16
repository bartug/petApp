import {PetStats, StatKey} from '../types/pet';

export const STAT_MAX = 100;
export const STAT_MIN = 0;

export const DECAY_PER_MIN: Record<StatKey, number> = {
  hunger: 0.25,
  thirst: 0.35,
  love: 0.10,
  cleanliness: 0.20,
  energy: 0.15,
};

export const OFFLINE_DECAY_CAP_MIN = 60 * 24;

export const ACTION_GAIN: Record<string, Partial<PetStats>> = {
  feed: {hunger: 30},
  drink: {thirst: 30},
  pet: {love: 25},
  wc: {cleanliness: 35},
  play: {love: 15, energy: -10},
  sleep: {energy: 40},
};

export const ACTION_COOLDOWN_MS: Record<string, number> = {
  feed: 30_000,
  drink: 30_000,
  pet: 10_000,
  wc: 60_000,
  play: 45_000,
  sleep: 120_000,
};

export const MOOD_THRESHOLDS = {
  sickAny: 15,
  sadAvg: 40,
  happyAvg: 75,
};

export const COIN_REWARD_AD = 10;

export interface SkinProduct {
  id: string;
  species: 'cat' | 'dog' | 'bunny' | 'hamster';
  title: string;
  price: string;
  free?: boolean;
  coinPrice?: number;
  comingSoon?: boolean;
  bodyColor?: string;
  earColor?: string;
  pattern?: 'plain' | 'tabby' | 'calico' | 'tuxedo' | 'spotted';
  rarity?: 'common' | 'rare' | 'epic';
}

export interface CostumeProduct {
  id: string;
  title: string;
  price: string;
  coinPrice?: number;
  free?: boolean;
  comingSoon?: boolean;
  category: 'hat' | 'neck' | 'face' | 'back' | 'mouth';
  rarity?: 'common' | 'rare' | 'epic';
}

export interface ColorProduct {
  id: string;
  title: string;
  price: string;
  coinPrice?: number;
  free?: boolean;
  hex: string;
  rarity?: 'common' | 'rare' | 'epic';
}

export interface CoinPack {
  id: string;
  title: string;
  price: string;
  coinReward: number;
  bonus?: number;
  best?: boolean;
}

export const PRODUCTS = {
  skins: [
    {id: 'cat_default', species: 'cat', title: 'Sevimli Kedi', price: '0', free: true, bodyColor: '#FFE6BE', earColor: '#F4B89A', pattern: 'plain', rarity: 'common'},
    {id: 'cat_tabby', species: 'cat', title: 'Tekir', price: '$0.99', coinPrice: 200, bodyColor: '#FFD4A8', earColor: '#E69A7A', pattern: 'tabby', rarity: 'common'},
    {id: 'cat_calico', species: 'cat', title: 'Calico', price: '$0.99', coinPrice: 200, bodyColor: '#FFEBC4', earColor: '#FFB088', pattern: 'calico', rarity: 'rare'},
    {id: 'cat_tuxedo', species: 'cat', title: 'Smokin', price: '$1.49', coinPrice: 280, bodyColor: '#3D3654', earColor: '#5C5379', pattern: 'tuxedo', rarity: 'rare'},
    {id: 'cat_pink', species: 'cat', title: 'Pamuk \u015eeker', price: '$1.49', coinPrice: 280, bodyColor: '#FFC2D1', earColor: '#FF8FA9', pattern: 'plain', rarity: 'epic'},
    {id: 'cat_mint', species: 'cat', title: 'Mint Yavru', price: '$1.49', coinPrice: 280, bodyColor: '#BFF0D9', earColor: '#7CD7AE', pattern: 'plain', rarity: 'epic'},
    {id: 'cat_lavender', species: 'cat', title: 'Lavanta R\u00fcyas\u0131', price: '$1.99', coinPrice: 380, bodyColor: '#D6CCFF', earColor: '#A893FF', pattern: 'plain', rarity: 'epic'},
    {id: 'cat_spotted', species: 'cat', title: 'Benekli', price: '$1.99', coinPrice: 380, bodyColor: '#FFE9A8', earColor: '#FFCF6B', pattern: 'spotted', rarity: 'rare'},
    {id: 'dog_corgi', species: 'dog', title: 'Korgi', price: '$1.99', comingSoon: true, bodyColor: '#FFD4B8', earColor: '#FFA978', pattern: 'plain'},
    {id: 'bunny_white', species: 'bunny', title: 'Beyaz Tav\u015fan', price: '$1.99', comingSoon: true, bodyColor: '#FFFCF6', earColor: '#FFC2D1', pattern: 'plain'},
    {id: 'hamster_gold', species: 'hamster', title: 'Alt\u0131n Hamster', price: '$1.99', comingSoon: true, bodyColor: '#FFCF6B', earColor: '#F2B91C', pattern: 'plain'},
    {id: 'bunny_pink', species: 'bunny', title: 'Pembe Tav\u015fan', price: '$2.49', comingSoon: true, bodyColor: '#FFB3C1', earColor: '#FF8A8A', pattern: 'plain'},
  ] as SkinProduct[],
  costumes: [
    {id: 'hat_chef', title: 'A\u015f\u00e7\u0131 \u015eapkas\u0131', price: '$0.99', coinPrice: 100, category: 'hat', rarity: 'common'},
    {id: 'hat_crown', title: 'Ta\u00e7', price: '$1.99', coinPrice: 250, category: 'hat', rarity: 'epic'},
    {id: 'hat_party', title: 'Parti \u015eapkas\u0131', price: '$0.99', coinPrice: 120, category: 'hat', rarity: 'common'},
    {id: 'hat_bear', title: 'Ay\u0131c\u0131k Kep', price: '$1.49', coinPrice: 180, category: 'hat', rarity: 'rare'},
    {id: 'hat_witch', title: 'Cad\u0131 \u015eapkas\u0131', price: '$1.99', coinPrice: 240, category: 'hat', rarity: 'rare'},
    {id: 'scarf_red', title: 'K\u0131rm\u0131z\u0131 Atk\u0131', price: '$0.99', coinPrice: 100, category: 'neck', rarity: 'common'},
    {id: 'scarf_blue', title: 'Mavi Atk\u0131', price: '$0.99', coinPrice: 100, category: 'neck', rarity: 'common'},
    {id: 'collar_bell', title: '\u00c7anl\u0131 Tasma', price: '$0.99', coinPrice: 90, category: 'neck', rarity: 'common'},
    {id: 'bowtie_pink', title: 'Pembe Papyon', price: '$1.49', coinPrice: 160, category: 'neck', rarity: 'rare'},
    {id: 'glasses_round', title: 'Yuvarlak G\u00f6zl\u00fck', price: '$0.99', coinPrice: 100, category: 'face', rarity: 'common'},
    {id: 'glasses_heart', title: 'Kalp G\u00f6zl\u00fck', price: '$1.49', coinPrice: 160, category: 'face', rarity: 'rare'},
    {id: 'glasses_star', title: 'Y\u0131ld\u0131z G\u00f6zl\u00fck', price: '$1.99', coinPrice: 240, category: 'face', rarity: 'epic'},
    {id: 'wings_angel', title: 'Melek Kanad\u0131', price: '$2.99', coinPrice: 400, category: 'back', rarity: 'epic'},
    {id: 'wings_devil', title: '\u015eeytan Kanad\u0131', price: '$2.99', coinPrice: 400, category: 'back', rarity: 'epic'},
    {id: 'wings_butterfly', title: 'Kelebek Kanad\u0131', price: '$2.49', coinPrice: 320, category: 'back', rarity: 'rare'},
    {id: 'mouth_pacifier', title: 'Emzik', price: '$0.99', coinPrice: 80, category: 'mouth', rarity: 'common'},
  ] as CostumeProduct[],
  colors: [
    {id: 'col_default', title: 'Krem', price: '0', free: true, hex: '#FFEFD8', rarity: 'common'},
    {id: 'col_pink', title: 'Pembe', price: '$0.99', coinPrice: 80, hex: '#FFE0E9', rarity: 'common'},
    {id: 'col_mint', title: 'Mint', price: '$0.99', coinPrice: 80, hex: '#D8F6E5', rarity: 'common'},
    {id: 'col_lavender', title: 'Lavanta', price: '$0.99', coinPrice: 80, hex: '#E8E2FF', rarity: 'common'},
    {id: 'col_sky', title: 'Mavi G\u00f6k', price: '$0.99', coinPrice: 80, hex: '#E1F2FF', rarity: 'common'},
    {id: 'col_butter', title: 'Tereya\u011f', price: '$0.99', coinPrice: 80, hex: '#FFF4D2', rarity: 'common'},
    {id: 'col_peach', title: '\u015eeftali', price: '$1.49', coinPrice: 140, hex: '#FFEAD9', rarity: 'rare'},
    {id: 'col_coral', title: 'Mercan', price: '$1.49', coinPrice: 140, hex: '#FFB3C1', rarity: 'rare'},
    {id: 'col_lilac', title: 'Leylak', price: '$1.99', coinPrice: 200, hex: '#D6CCFF', rarity: 'epic'},
    {id: 'col_galaxy', title: 'Galaksi', price: '$2.49', coinPrice: 280, hex: '#5C5379', rarity: 'epic'},
  ] as ColorProduct[],
  coins: [
    {id: 'coins_starter', title: 'Ba\u015flang\u0131\u00e7 Paketi', price: '$0.49', coinReward: 50},
    {id: 'coins_small', title: '100 Coin', price: '$0.99', coinReward: 100},
    {id: 'coins_medium', title: '500 Coin', price: '$3.99', coinReward: 500, bonus: 50},
    {id: 'coins_large', title: '1500 Coin', price: '$9.99', coinReward: 1500, bonus: 200, best: true},
    {id: 'coins_mega', title: '5000 Coin', price: '$24.99', coinReward: 5000, bonus: 1000},
  ] as CoinPack[],
} as const;

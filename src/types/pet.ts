export type Species = 'cat' | 'dog' | 'bunny' | 'hamster';
export type Mood = 'happy' | 'neutral' | 'sad' | 'sick';

export interface PetStats {
  hunger: number;
  thirst: number;
  love: number;
  cleanliness: number;
  energy: number;
}

export interface PetState extends PetStats {
  id: string;
  ownerUid: string;
  species: Species;
  name: string;
  skinId: string;
  costumeId: string | null;
  colorId: string | null;
  lastTickAt: number;
  createdAt: number;
  mood: Mood;
}

export type StatKey = keyof PetStats;

export const STAT_KEYS: StatKey[] = [
  'hunger',
  'thirst',
  'love',
  'cleanliness',
  'energy',
];

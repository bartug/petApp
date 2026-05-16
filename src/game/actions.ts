import {PetStats, PetState} from '../types/pet';
import {ACTION_GAIN} from './constants';
import {clamp, computeMood} from './decay';

export type PetAction = 'feed' | 'drink' | 'pet' | 'wc' | 'play' | 'sleep';

export const applyAction = (
  pet: PetState,
  action: PetAction,
  now: number,
): PetState => {
  const gain = ACTION_GAIN[action] ?? {};
  const next: PetStats = {
    hunger: clamp(pet.hunger + (gain.hunger ?? 0)),
    thirst: clamp(pet.thirst + (gain.thirst ?? 0)),
    love: clamp(pet.love + (gain.love ?? 0)),
    cleanliness: clamp(pet.cleanliness + (gain.cleanliness ?? 0)),
    energy: clamp(pet.energy + (gain.energy ?? 0)),
  };

  return {
    ...pet,
    ...next,
    mood: computeMood(next),
    lastTickAt: now,
  };
};

export const createInitialPet = (params: {
  ownerUid: string;
  species: PetState['species'];
  name: string;
  skinId: string;
  now?: number;
}): PetState => {
  const now = params.now ?? Date.now();
  return {
    id: `${params.ownerUid}_${now}`,
    ownerUid: params.ownerUid,
    species: params.species,
    name: params.name,
    skinId: params.skinId,
    costumeId: null,
    colorId: null,
    hunger: 80,
    thirst: 80,
    love: 80,
    cleanliness: 80,
    energy: 80,
    mood: 'happy',
    lastTickAt: now,
    createdAt: now,
  };
};

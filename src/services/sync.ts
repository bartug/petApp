import {AppUser} from '../types/user';
import {PetState} from '../types/pet';

export const fetchUserDoc = async (_uid: string): Promise<AppUser | null> => {
  return null;
};

export const upsertUserDoc = async (_user: AppUser): Promise<void> => {
  return;
};

export const fetchPetDoc = async (_petId: string): Promise<PetState | null> => {
  return null;
};

export const upsertPetDoc = async (_pet: PetState): Promise<void> => {
  return;
};

export const debouncedSyncPet = (_pet: PetState, _delayMs = 2000) => {
  return;
};

export const debouncedSyncUser = (_user: AppUser, _delayMs = 2000) => {
  return;
};

export const flushPendingSyncs = async () => {
  return;
};

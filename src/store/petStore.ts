import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import {PetState} from '../types/pet';
import {applyAction, createInitialPet, PetAction} from '../game/actions';
import {applyDecay} from '../game/decay';
import {mmkvStorage} from './persist';

interface PetStore {
  pet: PetState | null;
  hatchPet: (params: {
    ownerUid: string;
    species: PetState['species'];
    name: string;
    skinId: string;
  }) => void;
  tick: () => void;
  performAction: (action: PetAction) => void;
  setCostume: (costumeId: string | null) => void;
  setColor: (colorId: string | null) => void;
  setSkin: (skinId: string) => void;
  reset: () => void;
}

export const usePetStore = create<PetStore>()(
  persist(
    set => ({
      pet: null,
      hatchPet: params => {
        const pet = createInitialPet(params);
        set({pet});
      },
      tick: () =>
        set(state => {
          if (!state.pet) {
            return state;
          }
          const decayed = applyDecay(state.pet, Date.now());
          return {
            pet: {
              ...state.pet,
              ...decayed.stats,
              mood: decayed.mood,
              lastTickAt: decayed.lastTickAt,
            },
          };
        }),
      performAction: action =>
        set(state => {
          if (!state.pet) {
            return state;
          }
          const now = Date.now();
          const decayed = applyDecay(state.pet, now);
          const synced: PetState = {
            ...state.pet,
            ...decayed.stats,
            mood: decayed.mood,
            lastTickAt: decayed.lastTickAt,
          };
          return {pet: applyAction(synced, action, now)};
        }),
      setCostume: costumeId =>
        set(state =>
          state.pet ? {pet: {...state.pet, costumeId}} : state,
        ),
      setColor: colorId =>
        set(state => (state.pet ? {pet: {...state.pet, colorId}} : state)),
      setSkin: skinId =>
        set(state => (state.pet ? {pet: {...state.pet, skinId}} : state)),
      reset: () => set({pet: null}),
    }),
    {
      name: 'pet-store',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);

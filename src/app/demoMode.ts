import {AppUser} from '../types/user';
import {createInitialPet} from '../game/actions';
import {usePetStore} from '../store/petStore';
import {useUserStore} from '../store/userStore';

export const DEMO_MODE = true;

export const seedDemoData = () => {
  const existing = useUserStore.getState().user;
  if (!existing) {
    const demoUser: AppUser = {
      uid: 'demo-uid',
      email: 'demo@pocketpet.app',
      displayName: 'Demo Kullan\u0131c\u0131',
      provider: 'google.com',
      coins: 250,
      ownedSkins: ['cat_default', 'cat_tabby'],
      ownedCostumes: ['hat_chef', 'scarf_red', 'glasses_round'],
      ownedColors: ['col_default', 'col_pink', 'col_mint'],
      currentPetId: 'demo-pet',
      createdAt: Date.now(),
      lastDailyAt: 0,
      dailyStreak: 0,
      lastActionRewardAt: 0,
      transactions: [],
    };
    useUserStore.getState().setUser(demoUser);
  }

  if (!usePetStore.getState().pet) {
    usePetStore.getState().hatchPet({
      ownerUid: 'demo-uid',
      species: 'cat',
      name: 'Mochi',
      skinId: 'cat_default',
    });
  }
};

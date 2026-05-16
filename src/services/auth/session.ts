import {useUserStore} from '../../store/userStore';
import {usePetStore} from '../../store/petStore';

export const subscribeAuth = (): (() => void) => {
  return () => {};
};

export const signOutAll = async () => {
  useUserStore.getState().reset();
  usePetStore.getState().reset();
};

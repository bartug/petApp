import {Platform} from 'react-native';

export const signInWithApple = async () => {
  throw new Error('Demo modunda Apple girisi kapali');
};

export const isAppleAuthSupported = (): boolean => {
  return Platform.OS === 'ios';
};

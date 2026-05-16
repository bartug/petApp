import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import {
  AuthStackParamList,
  OnboardingStackParamList,
  RootStackParamList,
} from './types';
import {LoginScreen} from '../screens/auth/LoginScreen';
import {PickPetScreen} from '../screens/onboarding/PickPetScreen';
import {NamePetScreen} from '../screens/onboarding/NamePetScreen';
import {TabNavigator} from './TabNavigator';
import {useUserStore} from '../store/userStore';
import {usePetStore} from '../store/petStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const user = useUserStore(s => s.user);
  const pet = usePetStore(s => s.pet);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {!user ? (
          <Stack.Screen name="Auth" component={AuthStack} />
        ) : !pet ? (
          <Stack.Screen name="Onboarding" component={OnboardingStack} />
        ) : (
          <Stack.Screen name="Main" component={TabNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const AuthInner = createNativeStackNavigator<AuthStackParamList>();
const AuthStack = () => (
  <AuthInner.Navigator screenOptions={{headerShown: false}}>
    <AuthInner.Screen name="Login" component={LoginScreen} />
  </AuthInner.Navigator>
);

const OnboardingInner = createNativeStackNavigator<OnboardingStackParamList>();
const OnboardingStack = () => (
  <OnboardingInner.Navigator screenOptions={{headerShown: false}}>
    <OnboardingInner.Screen name="PickPet" component={PickPetScreen} />
    <OnboardingInner.Screen name="NamePet" component={NamePetScreen} />
  </OnboardingInner.Navigator>
);

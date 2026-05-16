import React from 'react';
import {StatusBar} from 'react-native';
import {Providers} from './providers';
import {RootNavigator} from '../navigation/RootNavigator';
import {colors} from '../theme';
import {InterventionHost} from './InterventionHost';

export const App: React.FC = () => (
  <Providers>
    <StatusBar barStyle="dark-content" backgroundColor={colors.cream} />
    <RootNavigator />
    <InterventionHost />
  </Providers>
);

export default App;

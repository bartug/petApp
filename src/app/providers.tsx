import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {StyleSheet} from 'react-native';
import {seedDemoData} from './demoMode';
import {AppLifecycleProvider} from './AppLifecycle';

export const Providers: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  useEffect(() => {
    seedDemoData();
  }, []);

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <AppLifecycleProvider>{children}</AppLifecycleProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1},
});

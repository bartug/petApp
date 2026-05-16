import React, {useState} from 'react';
import {
  Alert,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Button} from '../../components/common/Button';
import {signInWithGoogle} from '../../services/auth/google';
import {signInWithApple, isAppleAuthSupported} from '../../services/auth/apple';

export const LoginScreen: React.FC = () => {
  const [loading, setLoading] = useState<'google' | 'apple' | null>(null);

  const onGoogle = async () => {
    setLoading('google');
    try {
      await signInWithGoogle();
    } catch (e: any) {
      Alert.alert('Giri\u015f hatas\u0131', e?.message ?? 'Bir hata olu\u015ftu');
    } finally {
      setLoading(null);
    }
  };

  const onApple = async () => {
    setLoading('apple');
    try {
      await signInWithApple();
    } catch (e: any) {
      Alert.alert('Giri\u015f hatas\u0131', e?.message ?? 'Bir hata olu\u015ftu');
    } finally {
      setLoading(null);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.hero}>
        <View style={styles.bubble}>
          <View style={styles.bubbleInner} />
        </View>
        <KawaiiText variant="display" align="center" color={colors.black}>
          Pocket Pet
        </KawaiiText>
        <KawaiiText
          variant="body"
          align="center"
          color={colors.grayDark}
          style={styles.subtitle}>
          Sevimli minik arkada\u015f\u0131n her g\u00fcn yan\u0131nda.
        </KawaiiText>
      </View>

      <View style={styles.actions}>
        <Button
          label="Google ile devam et"
          variant="primary"
          loading={loading === 'google'}
          disabled={loading !== null}
          onPress={onGoogle}
        />
        {(Platform.OS === 'ios' ? isAppleAuthSupported() : true) && (
          <Button
            label="Apple ile devam et"
            variant="ghost"
            loading={loading === 'apple'}
            disabled={loading !== null}
            onPress={onApple}
          />
        )}
        <KawaiiText
          variant="caption"
          align="center"
          color={colors.gray}
          style={styles.terms}>
          Devam ederek Kullan\u0131m Ko\u015fullar\u0131 ve Gizlilik Politikas\u0131'n\u0131 kabul edersin.
        </KawaiiText>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.xxxl,
  },
  bubble: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.peach,
  },
  subtitle: {
    paddingHorizontal: spacing.xl,
  },
  actions: {
    gap: spacing.md,
  },
  terms: {
    marginTop: spacing.md,
  },
});

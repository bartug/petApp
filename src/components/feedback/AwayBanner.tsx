import React, {useEffect, useRef} from 'react';
import {Animated, Pressable, StyleSheet, View} from 'react-native';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../common/KawaiiText';
import {KawaiiIcon, StatIcon} from '../icons/KawaiiIcon';
import {useAppLifecycle} from '../../app/AppLifecycle';

export const AwayBanner: React.FC = () => {
  const {awaySummary, awayMessage, dismiss} = useAppLifecycle();
  const slide = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (awayMessage) {
      Animated.spring(slide, {
        toValue: 0,
        useNativeDriver: true,
        bounciness: 10,
        speed: 14,
      }).start();
    } else {
      Animated.timing(slide, {
        toValue: -100,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [awayMessage, slide]);

  if (!awayMessage || !awaySummary) {
    return null;
  }

  const tintBg = awaySummary.needsAttention ? colors.peachSoft : colors.mintSoft;

  return (
    <Animated.View
      style={[
        styles.wrap,
        {backgroundColor: tintBg, transform: [{translateY: slide}]},
      ]}>
      <View style={styles.iconWrap}>
        {awaySummary.topNeed ? (
          <StatIcon type={awaySummary.topNeed} size={28} />
        ) : (
          <KawaiiIcon name="heart" size={28} />
        )}
      </View>
      <View style={styles.body}>
        <KawaiiText variant="bodyBold" color={colors.black}>
          {'Pet senin yan\u0131na d\u00f6nd\u00fc!'}
        </KawaiiText>
        <KawaiiText variant="caption" color={colors.grayDark}>
          {awayMessage}
        </KawaiiText>
      </View>
      <Pressable onPress={dismiss} style={styles.close}>
        <KawaiiText variant="bodyBold" color={colors.grayDark}>
          {'\u00d7'}
        </KawaiiText>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.xl,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {flex: 1, gap: spacing.xs},
  close: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
});

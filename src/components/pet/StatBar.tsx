import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../common/KawaiiText';
import {StatKey} from '../../types/pet';
import {StatIcon} from '../icons/KawaiiIcon';

const LABELS: Record<StatKey, string> = {
  hunger: 'A\u00e7l\u0131k',
  thirst: 'Susuzluk',
  love: 'Sevgi',
  cleanliness: 'Temizlik',
  energy: 'Enerji',
};

interface Props {
  type: StatKey;
  value: number;
}

export const StatBar: React.FC<Props> = ({type, value}) => {
  const pct = Math.max(0, Math.min(100, value));
  const widthAnim = useRef(new Animated.Value(pct)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: pct,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [pct, widthAnim]);

  const widthInterpolated = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.labelRow}>
          <View style={[styles.iconBubble, {backgroundColor: colors.stat[type] + '33'}]}>
            <StatIcon type={type} size={18} />
          </View>
          <KawaiiText variant="bodyBold" color={colors.black}>
            {LABELS[type]}
          </KawaiiText>
        </View>
        <KawaiiText variant="caption" color={colors.grayDark}>
          {Math.round(pct)}
        </KawaiiText>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {width: widthInterpolated, backgroundColor: colors.stat[type]},
          ]}>
          <View style={styles.fillShine} />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBubble: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.grayLight,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fillShine: {
    position: 'absolute',
    top: 1,
    left: 4,
    right: 4,
    height: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    opacity: 0.5,
  },
});

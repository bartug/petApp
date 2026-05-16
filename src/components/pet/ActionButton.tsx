import React, {useRef} from 'react';
import {Animated, Pressable, StyleSheet, View} from 'react-native';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../common/KawaiiText';
import {KawaiiIcon, KawaiiIconName} from '../icons/KawaiiIcon';

interface Props {
  label: string;
  icon: KawaiiIconName;
  tint: string;
  onPress: () => void;
  disabled?: boolean;
}

export const ActionButton: React.FC<Props> = ({
  label,
  icon,
  tint,
  onPress,
  disabled,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.88,
      useNativeDriver: true,
      bounciness: 12,
      speed: 30,
    }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      bounciness: 14,
      speed: 18,
    }).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      style={styles.wrap}>
      <Animated.View
        style={[
          styles.bubble,
          {backgroundColor: tint, transform: [{scale}]},
          disabled && styles.disabled,
        ]}>
        <View style={styles.shine} />
        <KawaiiIcon name={icon} size={32} />
      </Animated.View>
      <KawaiiText variant="caption" color={colors.grayDark} align="center">
        {label}
      </KawaiiText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: spacing.xs,
    width: 64,
  },
  bubble: {
    width: 60,
    height: 60,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  shine: {
    position: 'absolute',
    top: 4,
    left: 8,
    width: 22,
    height: 14,
    borderRadius: 12,
    backgroundColor: colors.white,
    opacity: 0.45,
    transform: [{rotate: '-20deg'}],
  },
  disabled: {opacity: 0.4},
});

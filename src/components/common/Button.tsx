import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import {colors, radius, spacing, typography} from '../../theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  style?: ViewStyle;
}

const VARIANT_BG: Record<Variant, string> = {
  primary: colors.pink,
  secondary: colors.lavender,
  ghost: colors.white,
  danger: colors.red,
};

const VARIANT_FG: Record<Variant, string> = {
  primary: colors.white,
  secondary: colors.black,
  ghost: colors.grayDark,
  danger: colors.white,
};

export const Button: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  icon,
  style,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({pressed}) => [
        styles.base,
        {backgroundColor: VARIANT_BG[variant]},
        variant === 'ghost' && styles.ghostBorder,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={VARIANT_FG[variant]} />
      ) : (
        <Text style={[styles.label, {color: VARIANT_FG[variant]}]}>
          {icon ? `${icon}  ` : ''}
          {label}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  ghostBorder: {
    borderWidth: 1.5,
    borderColor: colors.grayLight,
  },
  pressed: {
    transform: [{scale: 0.97}],
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    ...typography.button,
  },
});

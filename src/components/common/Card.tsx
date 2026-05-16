import React from 'react';
import {StyleSheet, View, ViewProps} from 'react-native';
import {colors, radius, spacing} from '../../theme';

export const Card: React.FC<ViewProps> = ({style, children, ...rest}) => (
  <View style={[styles.card, style]} {...rest}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
});

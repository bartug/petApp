import React from 'react';
import {StyleSheet, Text, TextProps, TextStyle} from 'react-native';
import {colors, typography} from '../../theme';

type Variant = keyof typeof typography;

interface Props extends TextProps {
  variant?: Variant;
  color?: string;
  align?: TextStyle['textAlign'];
}

export const KawaiiText: React.FC<Props> = ({
  variant = 'body',
  color = colors.black,
  align,
  style,
  children,
  ...rest
}) => (
  <Text
    style={[
      typography[variant],
      {color, textAlign: align},
      styles.base,
      style,
    ]}
    {...rest}>
    {children}
  </Text>
);

const styles = StyleSheet.create({
  base: {includeFontPadding: false},
});

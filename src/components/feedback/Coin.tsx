import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../common/KawaiiText';
import {KawaiiIcon} from '../icons/KawaiiIcon';

interface Props {
  amount: number;
}

export const Coin: React.FC<Props> = ({amount}) => (
  <View style={styles.wrap}>
    <KawaiiIcon name="coin" size={24} />
    <KawaiiText variant="bodyBold" color={colors.black}>
      {amount}
    </KawaiiText>
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.butterSoft,
    borderRadius: radius.pill,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
});

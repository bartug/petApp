import React from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {Card} from '../../components/common/Card';
import {Button} from '../../components/common/Button';
import {Coin} from '../../components/feedback/Coin';
import {KawaiiIcon} from '../../components/icons/KawaiiIcon';
import {useUserStore} from '../../store/userStore';
import {usePetStore} from '../../store/petStore';
import {signOutAll} from '../../services/auth/session';
import {CoinSource, CoinTransaction} from '../../types/user';

const SOURCE_LABEL: Record<CoinSource, string> = {
  daily: 'G\u00fcnl\u00fck Bonus',
  action: 'Bak\u0131m \u00f6d\u00fcl\u00fc',
  ad: 'Reklam',
  streak: 'Streak',
  iap: 'Sat\u0131n alma',
  spend: 'Harcama',
  reward: '\u00d6d\u00fcl',
};

const SOURCE_COLOR: Record<CoinSource, string> = {
  daily: colors.butterDark,
  action: colors.mintDark,
  ad: colors.pinkDark,
  streak: colors.lavenderDark,
  iap: colors.green,
  spend: colors.red,
  reward: colors.skyDark,
};

export const ProfileScreen: React.FC = () => {
  const user = useUserStore(s => s.user);
  const pet = usePetStore(s => s.pet);

  if (!user) {
    return null;
  }

  const onSignOut = () => {
    Alert.alert('\u00c7\u0131k\u0131\u015f', 'Hesab\u0131ndan \u00e7\u0131kmak istedi\u011fine emin misin?', [
      {text: 'Vazge\u00e7', style: 'cancel'},
      {
        text: '\u00c7\u0131k\u0131\u015f',
        style: 'destructive',
        onPress: () => {
          signOutAll().catch(() => {});
        },
      },
    ]);
  };

  const transactions = (user.transactions ?? []).slice().reverse();
  const owned =
    user.ownedSkins.length + user.ownedCostumes.length + user.ownedColors.length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <KawaiiText variant="h1" color={colors.black}>
          Profil
        </KawaiiText>

        <Card style={styles.headCard}>
          <View style={styles.headRow}>
            <View style={styles.avatar}>
              <KawaiiIcon name="profile" size={56} />
            </View>
            <View style={styles.headInfo}>
              <KawaiiText variant="bodyBold" color={colors.black}>
                {user.displayName ?? user.email ?? 'Kullan\u0131c\u0131'}
              </KawaiiText>
              <KawaiiText variant="caption" color={colors.grayDark}>
                {user.email ?? '\u2014'}
              </KawaiiText>
              <KawaiiText variant="caption" color={colors.grayDark}>
                {user.provider === 'apple.com' ? 'Apple' : 'Google'}
              </KawaiiText>
            </View>
          </View>
        </Card>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Coin amount={user.coins} />
            <KawaiiText variant="caption" color={colors.grayDark}>
              Bakiye
            </KawaiiText>
          </Card>
          <Card style={styles.statCard}>
            <KawaiiText variant="h2" color={colors.black}>
              {user.dailyStreak ?? 0}
            </KawaiiText>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {'G\u00fcn streak'}
            </KawaiiText>
          </Card>
          <Card style={styles.statCard}>
            <KawaiiText variant="h2" color={colors.black}>
              {owned}
            </KawaiiText>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {'Sahip oldu\u011fun'}
            </KawaiiText>
          </Card>
        </View>

        {pet && (
          <Card style={styles.petCard}>
            <KawaiiText variant="bodyBold" color={colors.black}>
              {'Aktif pet'}
            </KawaiiText>
            <View style={styles.petRow}>
              <KawaiiText variant="body" color={colors.grayDark}>
                {pet.name}
              </KawaiiText>
              <KawaiiText variant="caption" color={colors.grayDark}>
                {pet.species}
              </KawaiiText>
            </View>
          </Card>
        )}

        <Card style={styles.txCard}>
          <KawaiiText variant="bodyBold" color={colors.black}>
            {'Coin Hareketleri'}
          </KawaiiText>
          {transactions.length === 0 ? (
            <KawaiiText variant="caption" color={colors.grayDark}>
              {'Hen\u00fcz bir hareket yok.'}
            </KawaiiText>
          ) : (
            transactions.slice(0, 10).map(tx => <TxRow key={tx.id} tx={tx} />)
          )}
        </Card>

        <Button label={'\u00c7\u0131k\u0131\u015f yap'} variant="danger" onPress={onSignOut} />
      </ScrollView>
    </SafeAreaView>
  );
};

const TxRow: React.FC<{tx: CoinTransaction}> = ({tx}) => {
  const isPositive = tx.amount >= 0;
  return (
    <View style={styles.txRow}>
      <View style={[styles.txDot, {backgroundColor: SOURCE_COLOR[tx.source]}]} />
      <View style={styles.txBody}>
        <KawaiiText variant="bodyBold" color={colors.black}>
          {SOURCE_LABEL[tx.source]}
        </KawaiiText>
        {tx.note && (
          <KawaiiText variant="caption" color={colors.grayDark}>
            {tx.note}
          </KawaiiText>
        )}
      </View>
      <KawaiiText
        variant="bodyBold"
        color={isPositive ? colors.green : colors.red}>
        {`${isPositive ? '+' : ''}${tx.amount}`}
      </KawaiiText>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  headCard: {},
  headRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.md},
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.butterSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headInfo: {flex: 1, gap: spacing.xs},
  statsRow: {flexDirection: 'row', gap: spacing.sm},
  statCard: {flex: 1, alignItems: 'center', gap: spacing.xs, padding: spacing.md},
  petCard: {gap: spacing.sm},
  petRow: {flexDirection: 'row', justifyContent: 'space-between'},
  txCard: {gap: spacing.sm},
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  txDot: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
  },
  txBody: {flex: 1, gap: 2},
});

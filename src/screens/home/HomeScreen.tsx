import React, {useEffect, useState} from 'react';
import {Alert, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../../components/common/KawaiiText';
import {PetView} from '../../components/pet/PetView';
import {ActionEffect} from '../../components/pet/ActionEffect';
import {StatBar} from '../../components/pet/StatBar';
import {ActionButton} from '../../components/pet/ActionButton';
import {Card} from '../../components/common/Card';
import {Coin} from '../../components/feedback/Coin';
import {AwayBanner} from '../../components/feedback/AwayBanner';
import {KawaiiIcon} from '../../components/icons/KawaiiIcon';
import {usePetStore} from '../../store/petStore';
import {useUserStore} from '../../store/userStore';
import {STAT_KEYS} from '../../types/pet';
import {debouncedSyncPet, debouncedSyncUser} from '../../services/sync';
import {showRewardedAd} from '../../services/ads';
import {
  adRewardCoins,
  formatHoursMinutes,
  isDailyAvailable,
  msUntilNextDaily,
} from '../../game/economy';
import {PetAction} from '../../game/actions';
import {rescheduleAll} from '../../services/notifications';
import {useAppLifecycle} from '../../app/AppLifecycle';
import {STAT_KEYS as STAT_KEYS_ARR} from '../../types/pet';

export const HomeScreen: React.FC = () => {
  const pet = usePetStore(s => s.pet);
  const tick = usePetStore(s => s.tick);
  const performAction = usePetStore(s => s.performAction);
  const user = useUserStore(s => s.user);
  const addCoins = useUserStore(s => s.addCoins);
  const claimDailyBonus = useUserStore(s => s.claimDailyBonus);
  const rewardActionIfAllowed = useUserStore(s => s.rewardActionIfAllowed);
  const {triggerIntervention} = useAppLifecycle();
  const [, force] = useState(0);
  const [activeEffect, setActiveEffect] = useState<PetAction | null>(null);

  const onPetLongPress = () => {
    const p = usePetStore.getState().pet;
    if (!p) {
      return;
    }
    let worstKey = STAT_KEYS_ARR[0];
    let worstVal = p[worstKey];
    for (const k of STAT_KEYS_ARR) {
      if (p[k] < worstVal) {
        worstVal = p[k];
        worstKey = k;
      }
    }
    triggerIntervention(worstKey);
  };

  useEffect(() => {
    tick();
    const id = setInterval(() => {
      tick();
      force(n => n + 1);
    }, 30_000);
    return () => {
      clearInterval(id);
    };
  }, [tick]);

  if (!pet || !user) {
    return null;
  }

  const handleAction = (action: PetAction) => {
    performAction(action);
    setActiveEffect(action);
    const next = usePetStore.getState().pet;
    if (next) {
      debouncedSyncPet(next);
      rescheduleAll(next).catch(() => {});
    }
    const reward = rewardActionIfAllowed();
    if (reward > 0) {
      const u = useUserStore.getState().user;
      if (u) {
        debouncedSyncUser(u);
      }
    }
  };

  const onWatchAd = async () => {
    try {
      const earned = await showRewardedAd();
      if (earned) {
        const reward = adRewardCoins(pet.mood);
        addCoins(reward, 'ad', 'reklam');
        const u = useUserStore.getState().user;
        if (u) {
          debouncedSyncUser(u);
        }
        Alert.alert('Te\u015fekk\u00fcrler!', `+${reward} coin kazand\u0131n.`);
      }
    } catch (e: any) {
      Alert.alert('Reklam y\u00fcklenemedi', e?.message ?? 'Tekrar dene');
    }
  };

  const onClaimDaily = () => {
    const result = claimDailyBonus();
    if (result.success) {
      const u = useUserStore.getState().user;
      if (u) {
        debouncedSyncUser(u);
      }
      Alert.alert('G\u00fcnl\u00fck Bonus', `+${result.amount} coin\n${result.streak}. g\u00fcn`);
    }
  };

  const dailyOk = isDailyAvailable(user.lastDailyAt ?? 0);
  const dailyMs = msUntilNextDaily(user.lastDailyAt ?? 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <KawaiiText variant="caption" color={colors.grayDark}>
              Merhaba
            </KawaiiText>
            <KawaiiText variant="h2" color={colors.black}>
              {pet.name}
            </KawaiiText>
          </View>
          <Coin amount={user.coins} />
        </View>

        <AwayBanner />

        {dailyOk ? (
          <Pressable onPress={onClaimDaily} style={styles.dailyChip}>
            <KawaiiIcon name="gift" size={28} />
            <View style={styles.dailyText}>
              <KawaiiText variant="bodyBold" color={colors.black}>
                {'G\u00fcnl\u00fck Bonus haz\u0131r!'}
              </KawaiiText>
              <KawaiiText variant="caption" color={colors.grayDark}>
                {`Streak: ${user.dailyStreak ?? 0} g\u00fcn`}
              </KawaiiText>
            </View>
            <View style={styles.dailyBtn}>
              <KawaiiText variant="bodyBold" color={colors.white}>
                Al
              </KawaiiText>
            </View>
          </Pressable>
        ) : null}

        <Pressable style={styles.petArea} onLongPress={onPetLongPress}>
          <View>
            <PetView pet={pet} size={220} action={activeEffect} />
            <ActionEffect
              action={activeEffect}
              size={220}
              onDone={() => setActiveEffect(null)}
            />
          </View>
          <View style={styles.moodBubble}>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {moodLabel(pet.mood)}
            </KawaiiText>
          </View>
        </Pressable>

        <Card style={styles.statsCard}>
          {STAT_KEYS.map(k => (
            <StatBar key={k} type={k} value={pet[k]} />
          ))}
        </Card>

        <KawaiiText variant="bodyBold" color={colors.black} style={styles.actionsTitle}>
          {'Bak\u0131m'}
        </KawaiiText>
        <View style={styles.actions}>
          <ActionButton
            label="Besle"
            icon="bowl"
            tint={colors.peach}
            onPress={() => handleAction('feed')}
          />
          <ActionButton
            label="Su"
            icon="drop"
            tint={colors.skySoft}
            onPress={() => handleAction('drink')}
          />
          <ActionButton
            label="Sev"
            icon="heart"
            tint={colors.pinkSoft}
            onPress={() => handleAction('pet')}
          />
          <ActionButton
            label="WC"
            icon="sparkle"
            tint={colors.mintSoft}
            onPress={() => handleAction('wc')}
          />
          <ActionButton
            label="Oyna"
            icon="yarn"
            tint={colors.lavenderSoft}
            onPress={() => handleAction('play')}
          />
        </View>

        <Card style={styles.adCard}>
          <View style={styles.adRow}>
            <ActionButton
              label="Reklam"
              icon="tv"
              tint={colors.pinkSoft}
              onPress={onWatchAd}
            />
            <View style={styles.adTextWrap}>
              <KawaiiText variant="bodyBold" color={colors.black}>
                {'Bedava coin!'}
              </KawaiiText>
              <KawaiiText variant="caption" color={colors.grayDark}>
                {dailyOk
                  ? 'Bonus + reklam ile coin kazan.'
                  : `Sonraki bonus: ${formatHoursMinutes(dailyMs)}`}
              </KawaiiText>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const moodLabel = (m: string) => {
  switch (m) {
    case 'happy':
      return 'Mutlu \u2728';
    case 'sad':
      return '\u00dczg\u00fcn';
    case 'sick':
      return '\u0130yi de\u011fil';
    default:
      return 'Sakin';
  }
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  dailyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.butterSoft,
    borderRadius: radius.xl,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  dailyText: {flex: 1, gap: 2},
  dailyBtn: {
    backgroundColor: colors.pinkDark,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  petArea: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  moodBubble: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  statsCard: {
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  actionsTitle: {
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  adCard: {
    backgroundColor: colors.white,
  },
  adRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  adTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
});

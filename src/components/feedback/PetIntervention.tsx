import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Vibration,
  View,
} from 'react-native';
import {colors, radius, spacing} from '../../theme';
import {KawaiiText} from '../common/KawaiiText';
import {KawaiiIcon, StatIcon} from '../icons/KawaiiIcon';
import {PetView} from '../pet/PetView';
import {ActionEffect} from '../pet/ActionEffect';
import {usePetStore} from '../../store/petStore';
import {useUserStore} from '../../store/userStore';
import {PetAction} from '../../game/actions';
import {StatKey} from '../../types/pet';
import {debouncedSyncPet, debouncedSyncUser} from '../../services/sync';
import {rescheduleAll} from '../../services/notifications';

const STAT_TO_ACTION: Record<StatKey, PetAction> = {
  hunger: 'feed',
  thirst: 'drink',
  love: 'pet',
  cleanliness: 'wc',
  energy: 'play',
};

const STAT_CTA: Record<StatKey, string> = {
  hunger: 'Hemen besle',
  thirst: 'Su ver',
  love: 'Sar\u0131l',
  cleanliness: 'Temizle',
  energy: 'Oynat',
};

const STAT_CRY: Record<StatKey, string> = {
  hunger: 'A\u00e7\u0131m! Karn\u0131m gurulduyor \u2026',
  thirst: 'Susad\u0131m, l\u00fctfen su!',
  love: 'Sar\u0131lmaya ihtiyac\u0131m var \u2764\ufe0f',
  cleanliness: 'Pis hissediyorum, temizlenmeliyim!',
  energy: 'Yorgunum, biraz oyna m\u0131?',
};

const STAT_TINT: Record<StatKey, string> = {
  hunger: colors.peachSoft,
  thirst: colors.skySoft,
  love: colors.pinkSoft,
  cleanliness: colors.mintSoft,
  energy: colors.lavenderSoft,
};

interface Props {
  visible: boolean;
  topNeed: StatKey | null;
  onDismiss: () => void;
}

const screen = Dimensions.get('window');

export const PetIntervention: React.FC<Props> = ({
  visible,
  topNeed,
  onDismiss,
}) => {
  const pet = usePetStore((s: any) => s.pet);
  const performAction = usePetStore((s: any) => s.performAction);
  const rewardActionIfAllowed = useUserStore((s: any) => s.rewardActionIfAllowed);

  const runIn = useRef(new Animated.Value(0)).current;
  const bubble = useRef(new Animated.Value(0)).current;
  const dim = useRef(new Animated.Value(0)).current;
  const shake = useRef(new Animated.Value(0)).current;
  const sparkle = useRef(new Animated.Value(0)).current;
  const [resolved, setResolved] = useState(false);
  const [effectAction, setEffectAction] = useState<PetAction | null>(null);

  useEffect(() => {
    if (!visible) {
      runIn.setValue(0);
      bubble.setValue(0);
      dim.setValue(0);
      shake.setValue(0);
      sparkle.setValue(0);
      setResolved(false);
      return;
    }

    Vibration.vibrate([0, 60, 80, 60]);

    Animated.parallel([
      Animated.timing(dim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.spring(runIn, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 12,
        speed: 8,
      }),
    ]).start(() => {
      Animated.spring(bubble, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 14,
        speed: 12,
      }).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(shake, {
            toValue: 1,
            duration: 120,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(shake, {
            toValue: -1,
            duration: 120,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(shake, {
            toValue: 0,
            duration: 120,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.delay(1400),
        ]),
      ).start();
    });
  }, [visible, runIn, bubble, dim, shake, sparkle]);

  const tint = topNeed ? STAT_TINT[topNeed] : colors.peachSoft;
  const ctaLabel = topNeed ? STAT_CTA[topNeed] : 'Tamam';
  const cry = topNeed ? STAT_CRY[topNeed] : 'Bana bak!';

  const onSolve = () => {
    if (!topNeed) {
      onDismiss();
      return;
    }
    Vibration.vibrate(40);
    const act = STAT_TO_ACTION[topNeed];
    performAction(act);
    setEffectAction(act);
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
    setResolved(true);
    Animated.sequence([
      Animated.timing(sparkle, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(sparkle, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
    Animated.timing(bubble, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(runIn, {
          toValue: 2,
          duration: 420,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(dim, {
          toValue: 0,
          duration: 320,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onDismiss();
      });
    }, 750);
  };

  const onLater = () => {
    Animated.parallel([
      Animated.timing(runIn, {
        toValue: 2,
        duration: 380,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(dim, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss();
    });
  };

  const translateX = useMemo(
    () =>
      runIn.interpolate({
        inputRange: [0, 1, 2],
        outputRange: [-screen.width * 0.9, 0, screen.width * 0.9],
      }),
    [runIn],
  );

  const shakeRot = useMemo(
    () =>
      shake.interpolate({
        inputRange: [-1, 1],
        outputRange: ['-3deg', '3deg'],
      }),
    [shake],
  );

  if (!pet) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onLater}>
      <Animated.View style={[styles.dim, {opacity: dim}]} />

      <View style={styles.layer} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.bubble,
            {
              backgroundColor: tint,
              opacity: bubble,
              transform: [
                {
                  translateY: bubble.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
                {scale: bubble.interpolate({inputRange: [0, 1], outputRange: [0.85, 1]})},
              ],
            },
          ]}>
          <View style={styles.bubbleHead}>
            {topNeed ? <StatIcon type={topNeed} size={26} /> : <KawaiiIcon name="heart" size={26} />}
            <KawaiiText variant="bodyBold" color={colors.black}>
              {pet.name}
            </KawaiiText>
          </View>
          <KawaiiText variant="body" color={colors.black}>
            {resolved ? 'Te\u015fekk\u00fcr ederim! \u2728' : cry}
          </KawaiiText>
          <View style={[styles.bubbleTail, {backgroundColor: tint}]} />
        </Animated.View>

        <Animated.View
          style={[
            styles.petWrap,
            {
              transform: [{translateX}, {rotate: shakeRot}],
            },
          ]}>
          <PetView pet={pet} size={Math.min(screen.width * 0.7, 280)} action={effectAction} />
          <ActionEffect
            action={effectAction}
            size={Math.min(screen.width * 0.7, 280)}
            onDone={() => setEffectAction(null)}
          />
          <Animated.View
            pointerEvents="none"
            style={[
              styles.sparkleLayer,
              {
                opacity: sparkle,
                transform: [
                  {
                    scale: sparkle.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.6, 1.4],
                    }),
                  },
                ],
              },
            ]}>
            <KawaiiText variant="h1" color={colors.pinkDark}>
              {'\u2728'}
            </KawaiiText>
          </Animated.View>
        </Animated.View>

        <Animated.View
          style={[
            styles.actions,
            {
              opacity: bubble,
              transform: [
                {
                  translateY: bubble.interpolate({
                    inputRange: [0, 1],
                    outputRange: [40, 0],
                  }),
                },
              ],
            },
          ]}>
          <Pressable
            onPress={onSolve}
            style={({pressed}) => [
              styles.cta,
              pressed && styles.ctaPressed,
              resolved && styles.ctaDisabled,
            ]}
            disabled={resolved}>
            <KawaiiText variant="bodyBold" color={colors.white}>
              {ctaLabel}
            </KawaiiText>
          </Pressable>
          <Pressable
            onPress={onLater}
            style={({pressed}) => [
              styles.later,
              pressed && styles.ctaPressed,
            ]}>
            <KawaiiText variant="caption" color={colors.grayDark}>
              {'Sonra'}
            </KawaiiText>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  dim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay,
  },
  layer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xxxl,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  bubble: {
    alignSelf: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.xl,
    gap: spacing.xs,
    maxWidth: 320,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  bubbleHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bubbleTail: {
    position: 'absolute',
    bottom: -8,
    alignSelf: 'center',
    width: 18,
    height: 18,
    transform: [{rotate: '45deg'}],
  },
  petWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cta: {
    backgroundColor: colors.pinkDark,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: radius.pill,
    minWidth: 220,
    alignItems: 'center',
    shadowColor: colors.pinkDark,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 5,
  },
  ctaPressed: {
    transform: [{scale: 0.96}],
    opacity: 0.92,
  },
  ctaDisabled: {
    opacity: 0.6,
  },
  later: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
});

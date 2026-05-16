import React, {useEffect, useMemo, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import Svg, {Circle, Path} from 'react-native-svg';
import {colors} from '../../theme';
import {PetAction} from '../../game/actions';

interface Props {
  action: PetAction | null;
  size?: number;
  onDone?: () => void;
}

interface Particle {
  delay: number;
  x: number;
  scale: number;
  rotate: number;
}

const PARTICLES: Particle[] = [
  {delay: 0, x: -40, scale: 1, rotate: -10},
  {delay: 80, x: 0, scale: 1.15, rotate: 0},
  {delay: 160, x: 40, scale: 0.95, rotate: 12},
  {delay: 240, x: -22, scale: 0.85, rotate: -8},
  {delay: 320, x: 22, scale: 1.05, rotate: 6},
];

const DURATION = 1500;

export const ActionEffect: React.FC<Props> = ({action, size = 220, onDone}) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!action) {
      progress.setValue(0);
      return;
    }
    Animated.timing(progress, {
      toValue: 1,
      duration: DURATION,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start(() => {
      onDone?.();
    });
  }, [action, progress, onDone]);

  const transforms = useMemo(
    () =>
      PARTICLES.map(p => {
        const start = p.delay / DURATION;
        const end = Math.min(1, start + 0.7);
        return {
          translateY: progress.interpolate({
            inputRange: [start, end],
            outputRange: [0, -size * 0.55],
            extrapolate: 'clamp',
          }),
          opacity: progress.interpolate({
            inputRange: [start, start + 0.05, end - 0.1, end],
            outputRange: [0, 1, 1, 0],
            extrapolate: 'clamp',
          }),
          scale: progress.interpolate({
            inputRange: [start, start + 0.15, end],
            outputRange: [0.4, p.scale, p.scale * 0.9],
            extrapolate: 'clamp',
          }),
        };
      }),
    [progress, size],
  );

  if (!action) {
    return null;
  }

  return (
    <View pointerEvents="none" style={[styles.wrap, {width: size, height: size}]}>
      {PARTICLES.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              left: size / 2 + p.x - 18,
              bottom: size * 0.32,
              opacity: transforms[i].opacity,
              transform: [
                {translateY: transforms[i].translateY},
                {scale: transforms[i].scale},
                {rotate: `${p.rotate}deg`},
              ],
            },
          ]}>
          <Particle action={action} />
        </Animated.View>
      ))}
    </View>
  );
};

const Particle: React.FC<{action: PetAction}> = ({action}) => {
  switch (action) {
    case 'feed':
      return <FishIcon />;
    case 'drink':
      return <DropIcon />;
    case 'pet':
      return <HeartIcon />;
    case 'play':
      return <YarnIcon />;
    case 'wc':
      return <SparkleIcon />;
    case 'sleep':
      return <ZIcon />;
    default:
      return null;
  }
};

const FishIcon: React.FC = () => (
  <Svg width={36} height={36} viewBox="0 0 32 32">
    <Path
      d="M2 16 Q6 8, 14 9 Q22 10, 26 16 Q22 22, 14 23 Q6 24, 2 16 Z"
      fill={colors.peach}
      stroke={colors.peachDark}
      strokeWidth={1.2}
    />
    <Path d="M22 16 L30 11 L30 21 Z" fill={colors.peach} stroke={colors.peachDark} strokeWidth={1.2} />
    <Circle cx={9} cy={14} r={1.4} fill={colors.black} />
    <Circle cx={9.5} cy={13.5} r={0.5} fill={colors.white} />
  </Svg>
);

const DropIcon: React.FC = () => (
  <Svg width={32} height={36} viewBox="0 0 24 28">
    <Path
      d="M12 2 Q6 12, 6 18 Q6 24, 12 25 Q18 24, 18 18 Q18 12, 12 2 Z"
      fill={colors.skyDark}
      stroke={colors.sky}
      strokeWidth={1}
    />
    <Path
      d="M9 14 Q9 10, 11 8"
      stroke={colors.white}
      strokeWidth={2}
      fill="none"
      strokeLinecap="round"
      opacity={0.85}
    />
  </Svg>
);

const HeartIcon: React.FC = () => (
  <Svg width={34} height={34} viewBox="0 0 24 24">
    <Path
      d="M12 21 C 12 21, 3 14, 3 8 C 3 5, 6 3, 9 4 C 11 5, 12 7, 12 7 C 12 7, 13 5, 15 4 C 18 3, 21 5, 21 8 C 21 14, 12 21, 12 21 Z"
      fill={colors.pinkDark}
      stroke={colors.rose}
      strokeWidth={1}
    />
    <Path d="M7 8 Q7 6, 9 6" stroke={colors.white} strokeWidth={1.5} fill="none" opacity={0.7} strokeLinecap="round" />
  </Svg>
);

const YarnIcon: React.FC = () => (
  <Svg width={34} height={34} viewBox="0 0 24 24">
    <Circle cx={12} cy={12} r={9} fill={colors.lavender} stroke={colors.lavenderDark} strokeWidth={1} />
    <Path d="M5 9 Q12 4, 19 9" stroke={colors.lavenderDark} strokeWidth={1} fill="none" />
    <Path d="M3 13 Q12 8, 21 13" stroke={colors.lavenderDark} strokeWidth={1} fill="none" />
    <Path d="M5 16 Q12 11, 19 16" stroke={colors.lavenderDark} strokeWidth={1} fill="none" />
    <Path d="M19 12 Q22 13, 21 16" stroke={colors.lavenderDark} strokeWidth={1.4} fill="none" strokeLinecap="round" />
  </Svg>
);

const SparkleIcon: React.FC = () => (
  <Svg width={30} height={30} viewBox="0 0 24 24">
    <Path
      d="M12 2 L13.5 9.5 L21 11 L13.5 12.5 L12 20 L10.5 12.5 L3 11 L10.5 9.5 Z"
      fill={colors.mintDark}
      stroke={colors.green}
      strokeWidth={0.5}
    />
    <Circle cx={12} cy={11} r={1.5} fill={colors.white} opacity={0.85} />
  </Svg>
);

const ZIcon: React.FC = () => (
  <Svg width={28} height={28} viewBox="0 0 24 24">
    <Path
      d="M5 5 L19 5 L5 19 L19 19"
      stroke={colors.skyDark}
      strokeWidth={3}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  particle: {
    position: 'absolute',
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

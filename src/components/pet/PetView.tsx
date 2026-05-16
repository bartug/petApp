import React, {useEffect, useRef, useState} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import {colors, radius} from '../../theme';
import {Mood, PetState} from '../../types/pet';
import {PetAction} from '../../game/actions';

const COLOR_TINTS: Record<string, string> = {
  col_default: colors.creamDeep,
  col_pink: colors.pinkSoft,
  col_mint: colors.mintSoft,
  col_lavender: colors.lavenderSoft,
};

const BG_GRADIENTS: Record<string, [string, string]> = {
  col_default: [colors.creamDeep, colors.cream],
  col_pink: [colors.pinkSoft, colors.cream],
  col_mint: [colors.mintSoft, colors.cream],
  col_lavender: [colors.lavenderSoft, colors.cream],
};

interface Props {
  pet: PetState;
  size?: number;
  action?: PetAction | null;
}

const ACTION_DURATION_MS: Record<PetAction, number> = {
  feed: 700,
  drink: 700,
  pet: 750,
  wc: 600,
  play: 600,
  sleep: 1200,
};

export const PetView: React.FC<Props> = ({pet, size = 240, action = null}) => {
  const breathe = useRef(new Animated.Value(0)).current;
  const tailSwing = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;
  const actionAnim = useRef(new Animated.Value(0)).current;
  const [eyesClosed, setEyesClosed] = useState(false);
  const [winkAction, setWinkAction] = useState(false);

  useEffect(() => {
    if (!action) {
      actionAnim.setValue(0);
      setWinkAction(false);
      return;
    }
    const duration = ACTION_DURATION_MS[action];
    if (action === 'pet') {
      setWinkAction(true);
    }
    Animated.sequence([
      Animated.timing(actionAnim, {
        toValue: 1,
        duration: duration * 0.35,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.delay(duration * 0.2),
      Animated.timing(actionAnim, {
        toValue: 0,
        duration: duration * 0.45,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setWinkAction(false);
    });
  }, [action, actionAnim]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(breathe, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(breathe, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(tailSwing, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(tailSwing, {
          toValue: -1,
          duration: 900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const blink = setInterval(() => {
      setEyesClosed(true);
      setTimeout(() => setEyesClosed(false), 160);
    }, 3200);

    return () => {
      clearInterval(blink);
    };
  }, [breathe, tailSwing, float]);

  const scale = breathe.interpolate({inputRange: [0, 1], outputRange: [1, 1.035]});
  const tailRotate = tailSwing.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-8deg', '8deg'],
  });
  const floatY = float.interpolate({inputRange: [0, 1], outputRange: [0, -6]});

  const actionTranslateY = actionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, action === 'play' ? -28 : action === 'feed' || action === 'drink' ? 6 : 0],
  });
  const actionRotate = actionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', action === 'wc' ? '-4deg' : action === 'feed' || action === 'drink' ? '-10deg' : action === 'sleep' ? '12deg' : '0deg'],
  });
  const actionScale = actionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, action === 'pet' ? 1.06 : action === 'play' ? 0.94 : 1],
  });

  const gradient = BG_GRADIENTS[pet.colorId ?? 'col_default'] ?? BG_GRADIENTS.col_default;

  return (
    <View style={[styles.wrap, {width: size, height: size}]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={gradient[0]} />
            <Stop offset="1" stopColor={gradient[1]} />
          </LinearGradient>
          <RadialGradient id="bgGlow" cx="50%" cy="40%" r="55%">
            <Stop offset="0" stopColor={colors.white} stopOpacity="0.7" />
            <Stop offset="1" stopColor={colors.white} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect x={0} y={0} width={size} height={size} rx={size * 0.16} fill="url(#bg)" />
        <Rect x={0} y={0} width={size} height={size} rx={size * 0.16} fill="url(#bgGlow)" />
        <Circle cx={size * 0.18} cy={size * 0.22} r={size * 0.04} fill={colors.white} opacity={0.9} />
        <Circle cx={size * 0.82} cy={size * 0.18} r={size * 0.025} fill={colors.white} opacity={0.8} />
        <Circle cx={size * 0.86} cy={size * 0.7} r={size * 0.03} fill={colors.white} opacity={0.7} />
        <Circle cx={size * 0.14} cy={size * 0.78} r={size * 0.022} fill={colors.white} opacity={0.7} />
      </Svg>

      <Animated.View
        style={[
          styles.character,
          {
            transform: [
              {translateY: Animated.add(floatY, actionTranslateY)},
              {rotate: actionRotate},
              {scale: Animated.multiply(scale, actionScale)},
            ],
          },
        ]}>
        <CatCharacter
          mood={pet.mood}
          tailRotate={tailRotate}
          eyesClosed={eyesClosed || winkAction}
          size={size * 0.78}
        />
      </Animated.View>
    </View>
  );
};

const CatCharacter: React.FC<{
  mood: Mood;
  tailRotate: Animated.AnimatedInterpolation<string>;
  eyesClosed: boolean;
  size: number;
}> = ({mood, tailRotate, eyesClosed, size}) => {
  const w = size;
  const h = size;

  return (
    <View style={{width: w, height: h, alignItems: 'center', justifyContent: 'center'}}>
      <Animated.View
        style={{
          position: 'absolute',
          right: -w * 0.05,
          bottom: h * 0.18,
          transform: [{rotate: tailRotate}],
          transformOrigin: 'left bottom',
        }}>
        <Svg width={w * 0.4} height={h * 0.32}>
          <Path
            d={`M 0 ${h * 0.28} Q ${w * 0.18} ${h * 0.05}, ${w * 0.3} ${h * 0.02} Q ${w * 0.36} 0, ${w * 0.34} ${h * 0.06} Q ${w * 0.22} ${h * 0.16}, ${w * 0.1} ${h * 0.32} Z`}
            fill={colors.catBody}
            stroke={colors.catBodyDark}
            strokeWidth={1.5}
          />
          <Path
            d={`M ${w * 0.26} ${h * 0.04} Q ${w * 0.32} ${h * 0.02}, ${w * 0.34} ${h * 0.06}`}
            fill={colors.catBodyDark}
            opacity={0.6}
          />
        </Svg>
      </Animated.View>

      <Svg width={w} height={h} viewBox="0 0 200 200">
        <Defs>
          <RadialGradient id="bodyShade" cx="50%" cy="40%" r="60%">
            <Stop offset="0" stopColor={colors.catBody} />
            <Stop offset="1" stopColor={colors.catBodyDark} />
          </RadialGradient>
          <RadialGradient id="headShade" cx="50%" cy="35%" r="65%">
            <Stop offset="0" stopColor="#FFEFD0" />
            <Stop offset="1" stopColor={colors.catBody} />
          </RadialGradient>
          <RadialGradient id="bellyShade" cx="50%" cy="50%" r="60%">
            <Stop offset="0" stopColor="#FFF5E2" />
            <Stop offset="1" stopColor="#FFE6BE" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Ellipse cx={100} cy={185} rx={60} ry={6} fill={colors.shadow} />

        <G>
          <Ellipse cx={70} cy={155} rx={16} ry={10} fill={colors.catBodyDark} />
          <Ellipse cx={70} cy={152} rx={14} ry={8} fill={colors.catBody} />
          <Ellipse cx={130} cy={155} rx={16} ry={10} fill={colors.catBodyDark} />
          <Ellipse cx={130} cy={152} rx={14} ry={8} fill={colors.catBody} />
          <Circle cx={66} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
          <Circle cx={70} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
          <Circle cx={74} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
          <Circle cx={126} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
          <Circle cx={130} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
          <Circle cx={134} cy={154} r={1.5} fill={colors.peachDark} opacity={0.6} />
        </G>

        <Ellipse cx={100} cy={130} rx={48} ry={42} fill="url(#bodyShade)" />
        <Ellipse cx={100} cy={138} rx={28} ry={26} fill="url(#bellyShade)" />

        <G>
          <Path
            d="M 60 78 L 50 38 L 80 60 Z"
            fill={colors.catBody}
            stroke={colors.catBodyDark}
            strokeWidth={1}
          />
          <Path
            d="M 64 70 L 58 46 L 76 60 Z"
            fill={colors.catEar}
          />
          <Path
            d="M 140 78 L 150 38 L 120 60 Z"
            fill={colors.catBody}
            stroke={colors.catBodyDark}
            strokeWidth={1}
          />
          <Path
            d="M 136 70 L 142 46 L 124 60 Z"
            fill={colors.catEar}
          />
        </G>

        <Ellipse cx={100} cy={82} rx={52} ry={48} fill="url(#headShade)" />

        <Ellipse cx={100} cy={108} rx={28} ry={20} fill="#FFF8E8" opacity={0.75} />

        <Ellipse cx={84} cy={102} rx={9} ry={6} fill={colors.catCheek} opacity={0.7} />
        <Ellipse cx={116} cy={102} rx={9} ry={6} fill={colors.catCheek} opacity={0.7} />

        {eyesClosed ? (
          <G>
            <Path
              d="M 76 88 Q 84 94, 92 88"
              stroke={colors.black}
              strokeWidth={2.5}
              fill="none"
              strokeLinecap="round"
            />
            <Path
              d="M 108 88 Q 116 94, 124 88"
              stroke={colors.black}
              strokeWidth={2.5}
              fill="none"
              strokeLinecap="round"
            />
          </G>
        ) : (
          <G>
            <Ellipse cx={84} cy={88} rx={6} ry={9} fill={colors.black} />
            <Circle cx={86} cy={85} r={2.5} fill={colors.white} />
            <Circle cx={82} cy={91} r={1.2} fill={colors.white} opacity={0.8} />
            <Ellipse cx={116} cy={88} rx={6} ry={9} fill={colors.black} />
            <Circle cx={118} cy={85} r={2.5} fill={colors.white} />
            <Circle cx={114} cy={91} r={1.2} fill={colors.white} opacity={0.8} />
          </G>
        )}

        <Path
          d="M 96 100 L 100 104 L 104 100 Z"
          fill={colors.catNose}
          stroke={colors.pinkDark}
          strokeWidth={0.5}
        />

        <MoodMouth mood={mood} />

        <G opacity={0.6}>
          <Line x1={68} y1={104} x2={56} y2={101} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={68} y1={108} x2={55} y2={108} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={68} y1={112} x2={56} y2={115} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={132} y1={104} x2={144} y2={101} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={132} y1={108} x2={145} y2={108} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
          <Line x1={132} y1={112} x2={144} y2={115} stroke={colors.grayDark} strokeWidth={1.2} strokeLinecap="round" />
        </G>

        {mood === 'sick' && (
          <G>
            <Path
              d="M 150 60 Q 156 58, 156 64 Q 156 70, 150 68 Z"
              fill={colors.skyDark}
              opacity={0.85}
            />
            <Circle cx={154} cy={64} r={1.5} fill={colors.white} opacity={0.9} />
          </G>
        )}

        {mood === 'sad' && (
          <Path
            d="M 84 96 Q 86 100, 84 104 Q 82 100, 84 96 Z"
            fill={colors.skyDark}
            opacity={0.7}
          />
        )}

        {mood === 'happy' && (
          <G>
            <Path
              d="M 38 60 L 42 60 M 40 58 L 40 62"
              stroke={colors.pinkDark}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <Path
              d="M 160 50 L 164 50 M 162 48 L 162 52"
              stroke={colors.butterDark}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <Path
              d="M 158 90 L 162 90 M 160 88 L 160 92"
              stroke={colors.mintDark}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          </G>
        )}
      </Svg>
    </View>
  );
};

const MoodMouth: React.FC<{mood: Mood}> = ({mood}) => {
  switch (mood) {
    case 'happy':
      return (
        <G>
          <Path
            d="M 92 110 Q 100 118, 108 110"
            stroke={colors.black}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M 92 110 Q 96 114, 100 112 Q 104 114, 108 110"
            fill={colors.pinkDark}
            opacity={0.6}
          />
        </G>
      );
    case 'sad':
      return (
        <Path
          d="M 92 116 Q 100 110, 108 116"
          stroke={colors.black}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
        />
      );
    case 'sick':
      return (
        <Path
          d="M 92 113 Q 96 110, 100 113 Q 104 116, 108 113"
          stroke={colors.black}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
        />
      );
    default:
      return (
        <Path
          d="M 94 112 Q 100 116, 106 112"
          stroke={colors.black}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
        />
      );
  }
};

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },
  character: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

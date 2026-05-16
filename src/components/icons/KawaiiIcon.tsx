import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import {colors} from '../../theme';

export type KawaiiIconName =
  | 'bowl'
  | 'drop'
  | 'heart'
  | 'sparkle'
  | 'yarn'
  | 'tv'
  | 'star'
  | 'gift'
  | 'shop'
  | 'wardrobe'
  | 'home'
  | 'profile'
  | 'coin';

interface Props {
  name: KawaiiIconName;
  size?: number;
}

export const KawaiiIcon: React.FC<Props> = ({name, size = 28}) => {
  switch (name) {
    case 'bowl':
      return <BowlIcon size={size} />;
    case 'drop':
      return <DropIcon size={size} />;
    case 'heart':
      return <HeartIcon size={size} />;
    case 'sparkle':
      return <SparkleIcon size={size} />;
    case 'yarn':
      return <YarnIcon size={size} />;
    case 'tv':
      return <TvIcon size={size} />;
    case 'star':
      return <StarIcon size={size} />;
    case 'gift':
      return <GiftIcon size={size} />;
    case 'shop':
      return <ShopIcon size={size} />;
    case 'wardrobe':
      return <WardrobeIcon size={size} />;
    case 'home':
      return <HomeIcon size={size} />;
    case 'profile':
      return <ProfileIcon size={size} />;
    case 'coin':
      return <CoinIcon size={size} />;
  }
};

const BowlIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <LinearGradient id="b1" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#FFD89A" />
        <Stop offset="1" stopColor="#FFA978" />
      </LinearGradient>
    </Defs>
    <Path d="M 8 26 Q 24 18, 40 26 L 38 28 Q 24 23, 10 28 Z" fill="#FFE9C7" stroke={colors.peachDark} strokeWidth={1.2} />
    <Path d="M 10 28 Q 24 38, 38 28 L 35 38 Q 24 44, 13 38 Z" fill="url(#b1)" stroke={colors.peachDark} strokeWidth={1.2} />
    <Circle cx={20} cy={22} r={3} fill={colors.catEar} />
    <Circle cx={26} cy={20} r={3.5} fill={colors.peach} />
    <Circle cx={30} cy={23} r={2.5} fill={colors.butterDark} />
    <Circle cx={22} cy={36} r={1.2} fill={colors.white} opacity={0.7} />
    <Path d="M 13 33 Q 24 36, 35 33" stroke={colors.white} strokeWidth={0.8} fill="none" opacity={0.6} />
  </Svg>
);

const DropIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="d1" cx="50%" cy="60%" r="50%">
        <Stop offset="0" stopColor="#C9E8FF" />
        <Stop offset="1" stopColor="#7EC4FA" />
      </RadialGradient>
    </Defs>
    <Path
      d="M 24 6 Q 36 22, 36 30 Q 36 40, 24 40 Q 12 40, 12 30 Q 12 22, 24 6 Z"
      fill="url(#d1)"
      stroke={colors.skyDark}
      strokeWidth={1.2}
    />
    <Ellipse cx={20} cy={26} rx={3} ry={5} fill={colors.white} opacity={0.7} />
    <Circle cx={28} cy={32} r={1.2} fill={colors.white} opacity={0.8} />
    <Path d="M 20 33 Q 22 36, 26 35" stroke={colors.black} strokeWidth={1} fill="none" strokeLinecap="round" opacity={0.7} />
    <Circle cx={18} cy={29} r={0.8} fill={colors.black} opacity={0.7} />
    <Circle cx={28} cy={29} r={0.8} fill={colors.black} opacity={0.7} />
    <Ellipse cx={17} cy={32} rx={1.5} ry={1} fill={colors.pink} opacity={0.6} />
    <Ellipse cx={29} cy={32} rx={1.5} ry={1} fill={colors.pink} opacity={0.6} />
  </Svg>
);

const HeartIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="h1" cx="50%" cy="40%" r="60%">
        <Stop offset="0" stopColor="#FFC2D1" />
        <Stop offset="1" stopColor="#FF8FA9" />
      </RadialGradient>
    </Defs>
    <Path
      d="M 24 40 C 8 28, 8 14, 18 14 C 22 14, 24 17, 24 19 C 24 17, 26 14, 30 14 C 40 14, 40 28, 24 40 Z"
      fill="url(#h1)"
      stroke={colors.pinkDark}
      strokeWidth={1.2}
    />
    <Ellipse cx={18} cy={20} rx={3} ry={4} fill={colors.white} opacity={0.6} />
    <Circle cx={18} cy={26} r={1} fill={colors.black} />
    <Circle cx={28} cy={26} r={1} fill={colors.black} />
    <Path d="M 20 30 Q 24 33, 28 30" stroke={colors.black} strokeWidth={1} fill="none" strokeLinecap="round" />
    <Ellipse cx={16} cy={29} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
    <Ellipse cx={30} cy={29} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
  </Svg>
);

const SparkleIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="s1" cx="50%" cy="40%" r="60%">
        <Stop offset="0" stopColor="#D8F6E5" />
        <Stop offset="1" stopColor="#7CD7AE" />
      </RadialGradient>
    </Defs>
    <Circle cx={24} cy={24} r={14} fill="url(#s1)" stroke={colors.mintDark} strokeWidth={1.2} />
    <Circle cx={20} cy={20} r={4} fill={colors.white} opacity={0.7} />
    <Circle cx={20} cy={24} r={1} fill={colors.black} />
    <Circle cx={28} cy={24} r={1} fill={colors.black} />
    <Path d="M 21 28 Q 24 30, 27 28" stroke={colors.black} strokeWidth={1} fill="none" strokeLinecap="round" />
    <Path d="M 8 14 L 10 12 M 8 12 L 10 14" stroke={colors.butterDark} strokeWidth={1.5} strokeLinecap="round" />
    <Path d="M 38 16 L 40 14 M 38 14 L 40 16" stroke={colors.pinkDark} strokeWidth={1.5} strokeLinecap="round" />
    <Path d="M 40 36 L 42 34 M 40 34 L 42 36" stroke={colors.skyDark} strokeWidth={1.5} strokeLinecap="round" />
    <Path d="M 6 34 L 8 32 M 6 32 L 8 34" stroke={colors.lavenderDark} strokeWidth={1.5} strokeLinecap="round" />
  </Svg>
);

const YarnIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="y1" cx="40%" cy="40%" r="60%">
        <Stop offset="0" stopColor="#E8E2FF" />
        <Stop offset="1" stopColor="#A893FF" />
      </RadialGradient>
    </Defs>
    <Circle cx={24} cy={26} r={14} fill="url(#y1)" stroke={colors.lavenderDark} strokeWidth={1.2} />
    <Path d="M 12 20 Q 24 14, 36 22" stroke={colors.lavenderDark} strokeWidth={1} fill="none" opacity={0.7} />
    <Path d="M 10 26 Q 24 20, 38 28" stroke={colors.lavenderDark} strokeWidth={1} fill="none" opacity={0.7} />
    <Path d="M 12 32 Q 24 26, 36 34" stroke={colors.lavenderDark} strokeWidth={1} fill="none" opacity={0.7} />
    <Path d="M 14 18 L 22 14 L 28 12" stroke={colors.lavenderDark} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    <Circle cx={30} cy={10} r={1.5} fill={colors.lavenderDark} />
    <Ellipse cx={20} cy={22} rx={3} ry={2} fill={colors.white} opacity={0.5} />
  </Svg>
);

const TvIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <LinearGradient id="t1" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#FFE0E9" />
        <Stop offset="1" stopColor="#FFC2D1" />
      </LinearGradient>
    </Defs>
    <Rect x={6} y={12} width={36} height={26} rx={6} fill={colors.white} stroke={colors.pinkDark} strokeWidth={1.5} />
    <Rect x={9} y={15} width={30} height={20} rx={3} fill="url(#t1)" />
    <Circle cx={18} cy={24} r={1.5} fill={colors.black} />
    <Circle cx={30} cy={24} r={1.5} fill={colors.black} />
    <Path d="M 20 28 Q 24 31, 28 28" stroke={colors.black} strokeWidth={1.2} fill="none" strokeLinecap="round" />
    <Ellipse cx={16} cy={27} rx={2} ry={1.2} fill={colors.coral} opacity={0.5} />
    <Ellipse cx={32} cy={27} rx={2} ry={1.2} fill={colors.coral} opacity={0.5} />
    <Path d="M 14 12 L 20 8" stroke={colors.pinkDark} strokeWidth={1.5} strokeLinecap="round" />
    <Path d="M 34 12 L 28 8" stroke={colors.pinkDark} strokeWidth={1.5} strokeLinecap="round" />
    <Circle cx={20} cy={8} r={1.2} fill={colors.pinkDark} />
    <Circle cx={28} cy={8} r={1.2} fill={colors.pinkDark} />
    <Rect x={14} y={40} width={20} height={2.5} rx={1.2} fill={colors.pinkDark} opacity={0.5} />
  </Svg>
);

const StarIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="st1" cx="50%" cy="40%" r="60%">
        <Stop offset="0" stopColor="#FFF4D2" />
        <Stop offset="1" stopColor="#FFCF6B" />
      </RadialGradient>
    </Defs>
    <Path
      d="M 24 6 L 28.5 18 L 41 19 L 31.5 27 L 34.5 39 L 24 32 L 13.5 39 L 16.5 27 L 7 19 L 19.5 18 Z"
      fill="url(#st1)"
      stroke={colors.yellowDark}
      strokeWidth={1.2}
    />
    <Circle cx={20} cy={22} r={1} fill={colors.black} />
    <Circle cx={28} cy={22} r={1} fill={colors.black} />
    <Path d="M 21 26 Q 24 28, 27 26" stroke={colors.black} strokeWidth={1} fill="none" strokeLinecap="round" />
    <Ellipse cx={18} cy={25} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
    <Ellipse cx={30} cy={25} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
  </Svg>
);

const GiftIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Rect x={8} y={20} width={32} height={22} rx={3} fill={colors.pinkSoft} stroke={colors.pinkDark} strokeWidth={1.2} />
    <Rect x={6} y={16} width={36} height={8} rx={2} fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1.2} />
    <Rect x={22} y={16} width={4} height={26} fill={colors.pinkDark} />
    <Path d="M 24 16 Q 18 8, 14 12 Q 14 18, 24 16" fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1.2} />
    <Path d="M 24 16 Q 30 8, 34 12 Q 34 18, 24 16" fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1.2} />
  </Svg>
);

const ShopIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Path d="M 8 18 L 12 10 L 36 10 L 40 18 Z" fill={colors.peach} stroke={colors.peachDark} strokeWidth={1.2} />
    <Rect x={10} y={18} width={28} height={22} rx={2} fill={colors.cream} stroke={colors.peachDark} strokeWidth={1.2} />
    <Path d="M 14 22 L 14 28 Q 14 32, 18 32 Q 22 32, 22 28 L 22 22" stroke={colors.peachDark} strokeWidth={1.2} fill="none" />
    <Path d="M 26 22 L 26 28 Q 26 32, 30 32 Q 34 32, 34 28 L 34 22" stroke={colors.peachDark} strokeWidth={1.2} fill="none" />
    <Circle cx={24} cy={36} r={1.5} fill={colors.peachDark} />
  </Svg>
);

const WardrobeIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Path d="M 14 18 L 24 14 L 34 18 L 40 18 L 32 26 L 32 38 L 16 38 L 16 26 L 8 18 Z" fill={colors.lavenderSoft} stroke={colors.lavenderDark} strokeWidth={1.2} />
    <Circle cx={24} cy={22} r={2} fill={colors.lavenderDark} />
    <Path d="M 22 14 Q 24 12, 26 14" stroke={colors.lavenderDark} strokeWidth={1.2} fill="none" />
  </Svg>
);

const HomeIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Path d="M 24 8 L 8 22 L 12 22 L 12 38 L 36 38 L 36 22 L 40 22 Z" fill={colors.mintSoft} stroke={colors.mintDark} strokeWidth={1.2} />
    <Rect x={20} y={28} width={8} height={10} fill={colors.mint} stroke={colors.mintDark} strokeWidth={1.2} />
    <Rect x={14} y={26} width={4} height={4} rx={1} fill={colors.white} stroke={colors.mintDark} strokeWidth={1} />
    <Rect x={30} y={26} width={4} height={4} rx={1} fill={colors.white} stroke={colors.mintDark} strokeWidth={1} />
  </Svg>
);

const ProfileIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Circle cx={24} cy={18} r={9} fill={colors.butterSoft} stroke={colors.butterDark} strokeWidth={1.2} />
    <Path d="M 8 40 Q 8 28, 24 28 Q 40 28, 40 40 Z" fill={colors.butterSoft} stroke={colors.butterDark} strokeWidth={1.2} />
    <Circle cx={21} cy={17} r={1} fill={colors.black} />
    <Circle cx={27} cy={17} r={1} fill={colors.black} />
    <Path d="M 22 21 Q 24 22, 26 21" stroke={colors.black} strokeWidth={1} fill="none" strokeLinecap="round" />
    <Ellipse cx={19} cy={20} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
    <Ellipse cx={29} cy={20} rx={1.5} ry={1} fill={colors.coral} opacity={0.5} />
  </Svg>
);

const CoinIcon: React.FC<{size: number}> = ({size}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Defs>
      <RadialGradient id="c1" cx="40%" cy="40%" r="60%">
        <Stop offset="0" stopColor="#FFE9A8" />
        <Stop offset="0.6" stopColor="#FFD86B" />
        <Stop offset="1" stopColor="#F2B91C" />
      </RadialGradient>
    </Defs>
    <Circle cx={24} cy={24} r={18} fill="url(#c1)" stroke={colors.yellowDark} strokeWidth={1.5} />
    <Circle cx={24} cy={24} r={13} fill="none" stroke={colors.yellowDark} strokeWidth={0.8} opacity={0.6} />
    <Path d="M 20 18 L 20 30 M 28 18 L 28 30 M 18 22 L 30 22 M 18 26 L 30 26" stroke={colors.yellowDark} strokeWidth={1.5} strokeLinecap="round" />
    <Ellipse cx={18} cy={18} rx={3} ry={2} fill={colors.white} opacity={0.7} transform="rotate(-30 18 18)" />
  </Svg>
);

interface StatIconProps {
  type: 'hunger' | 'thirst' | 'love' | 'cleanliness' | 'energy';
  size?: number;
}

export const StatIcon: React.FC<StatIconProps> = ({type, size = 16}) => {
  const map: Record<StatIconProps['type'], KawaiiIconName> = {
    hunger: 'bowl',
    thirst: 'drop',
    love: 'heart',
    cleanliness: 'sparkle',
    energy: 'yarn',
  };
  return <KawaiiIcon name={map[type]} size={size} />;
};

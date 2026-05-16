import React from 'react';
import {StyleSheet, View} from 'react-native';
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
import {PRODUCTS} from '../../game/constants';

interface Props {
  skinId?: string | null;
  costumeId?: string | null;
  colorId?: string | null;
  size?: number;
  background?: boolean;
}

export const PetPreview: React.FC<Props> = ({
  skinId,
  costumeId,
  colorId,
  size = 96,
  background = true,
}) => {
  const skin = PRODUCTS.skins.find(s => s.id === skinId) ?? PRODUCTS.skins[0];
  const color = PRODUCTS.colors.find(c => c.id === colorId);
  const bgHex = color?.hex ?? colors.creamDeep;

  const bodyColor = skin.bodyColor ?? colors.catBody;
  const earColor = skin.earColor ?? colors.catEar;

  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          backgroundColor: background ? bgHex : 'transparent',
          borderRadius: size * 0.18,
        },
      ]}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
          <RadialGradient id="bs" cx="50%" cy="35%" r="65%">
            <Stop offset="0" stopColor={lighten(bodyColor, 0.18)} />
            <Stop offset="1" stopColor={bodyColor} />
          </RadialGradient>
          <LinearGradient id="bgg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={bgHex} />
            <Stop offset="1" stopColor={lighten(bgHex, 0.1)} />
          </LinearGradient>
        </Defs>

        {background && (
          <Rect x={0} y={0} width={200} height={200} rx={36} fill="url(#bgg)" />
        )}

        <Ellipse cx={100} cy={180} rx={50} ry={5} fill={colors.shadow} />

        <Ellipse cx={100} cy={132} rx={46} ry={40} fill={bodyColor} />

        <PatternOverlay pattern={skin.pattern} />

        <G>
          <Path d="M 60 78 L 50 38 L 80 60 Z" fill={bodyColor} stroke={darken(bodyColor)} strokeWidth={1} />
          <Path d="M 64 70 L 58 46 L 76 60 Z" fill={earColor} />
          <Path d="M 140 78 L 150 38 L 120 60 Z" fill={bodyColor} stroke={darken(bodyColor)} strokeWidth={1} />
          <Path d="M 136 70 L 142 46 L 124 60 Z" fill={earColor} />
        </G>

        <Ellipse cx={100} cy={84} rx={50} ry={46} fill="url(#bs)" />

        <Ellipse cx={84} cy={104} rx={8} ry={5} fill={colors.catCheek} opacity={0.7} />
        <Ellipse cx={116} cy={104} rx={8} ry={5} fill={colors.catCheek} opacity={0.7} />

        <Ellipse cx={86} cy={88} rx={5} ry={8} fill={colors.black} />
        <Circle cx={88} cy={85} r={2} fill={colors.white} />
        <Ellipse cx={114} cy={88} rx={5} ry={8} fill={colors.black} />
        <Circle cx={116} cy={85} r={2} fill={colors.white} />

        <Path d="M 96 100 L 100 104 L 104 100 Z" fill={colors.catNose} />
        <Path
          d="M 94 110 Q 100 115, 106 110"
          stroke={colors.black}
          strokeWidth={1.8}
          fill="none"
          strokeLinecap="round"
        />

        <G opacity={0.5}>
          <Line x1={68} y1={106} x2={56} y2={104} stroke={colors.grayDark} strokeWidth={1} strokeLinecap="round" />
          <Line x1={68} y1={110} x2={56} y2={110} stroke={colors.grayDark} strokeWidth={1} strokeLinecap="round" />
          <Line x1={132} y1={106} x2={144} y2={104} stroke={colors.grayDark} strokeWidth={1} strokeLinecap="round" />
          <Line x1={132} y1={110} x2={144} y2={110} stroke={colors.grayDark} strokeWidth={1} strokeLinecap="round" />
        </G>

        <CostumeOverlay costumeId={costumeId} />
      </Svg>
    </View>
  );
};

const PatternOverlay: React.FC<{pattern?: string}> = ({pattern}) => {
  switch (pattern) {
    case 'tabby':
      return (
        <G opacity={0.5}>
          <Path d="M 80 50 L 86 70" stroke={colors.peachDark} strokeWidth={2} strokeLinecap="round" />
          <Path d="M 100 46 L 100 66" stroke={colors.peachDark} strokeWidth={2} strokeLinecap="round" />
          <Path d="M 120 50 L 114 70" stroke={colors.peachDark} strokeWidth={2} strokeLinecap="round" />
          <Path d="M 70 110 Q 75 116, 70 122" stroke={colors.peachDark} strokeWidth={2} fill="none" strokeLinecap="round" />
          <Path d="M 130 110 Q 125 116, 130 122" stroke={colors.peachDark} strokeWidth={2} fill="none" strokeLinecap="round" />
        </G>
      );
    case 'calico':
      return (
        <G opacity={0.65}>
          <Ellipse cx={75} cy={50} rx={10} ry={8} fill="#FF8A8A" />
          <Ellipse cx={120} cy={45} rx={12} ry={9} fill={colors.black} />
          <Ellipse cx={70} cy={130} rx={14} ry={10} fill="#FF8A8A" />
          <Ellipse cx={130} cy={140} rx={12} ry={10} fill={colors.black} />
        </G>
      );
    case 'tuxedo':
      return (
        <G>
          <Ellipse cx={100} cy={120} rx={28} ry={28} fill="#FFFCF6" />
          <Ellipse cx={100} cy={92} rx={20} ry={18} fill="#FFFCF6" />
          <Ellipse cx={100} cy={105} rx={6} ry={4} fill={colors.black} opacity={0.3} />
        </G>
      );
    case 'spotted':
      return (
        <G opacity={0.6}>
          <Circle cx={80} cy={60} r={4} fill={colors.peachDark} />
          <Circle cx={120} cy={55} r={3} fill={colors.peachDark} />
          <Circle cx={75} cy={120} r={5} fill={colors.peachDark} />
          <Circle cx={125} cy={130} r={4} fill={colors.peachDark} />
          <Circle cx={100} cy={150} r={3} fill={colors.peachDark} />
        </G>
      );
    default:
      return null;
  }
};

const CostumeOverlay: React.FC<{costumeId?: string | null}> = ({costumeId}) => {
  if (!costumeId) {
    return null;
  }
  switch (costumeId) {
    case 'hat_chef':
      return (
        <G>
          <Rect x={70} y={28} width={60} height={14} rx={4} fill={colors.white} stroke={colors.grayDark} strokeWidth={1} />
          <Path
            d="M 70 28 Q 80 6, 100 14 Q 120 6, 130 28 Z"
            fill={colors.white}
            stroke={colors.grayDark}
            strokeWidth={1}
          />
        </G>
      );
    case 'hat_crown':
      return (
        <G>
          <Path
            d="M 65 36 L 80 18 L 92 30 L 100 12 L 108 30 L 120 18 L 135 36 Z"
            fill={colors.butter}
            stroke={colors.yellowDark}
            strokeWidth={1.2}
          />
          <Circle cx={80} cy={18} r={3} fill={colors.coral} />
          <Circle cx={100} cy={12} r={3} fill={colors.skyDark} />
          <Circle cx={120} cy={18} r={3} fill={colors.mintDark} />
        </G>
      );
    case 'hat_party':
      return (
        <G>
          <Path d="M 100 4 L 76 38 L 124 38 Z" fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1} />
          <Circle cx={92} cy={20} r={2} fill={colors.white} />
          <Circle cx={106} cy={28} r={2} fill={colors.white} />
          <Circle cx={100} cy={4} r={3} fill={colors.butterDark} />
        </G>
      );
    case 'hat_bear':
      return (
        <G>
          <Ellipse cx={100} cy={36} rx={32} ry={16} fill={colors.peach} stroke={colors.peachDark} strokeWidth={1.2} />
          <Circle cx={76} cy={26} r={6} fill={colors.peach} stroke={colors.peachDark} strokeWidth={1} />
          <Circle cx={124} cy={26} r={6} fill={colors.peach} stroke={colors.peachDark} strokeWidth={1} />
          <Circle cx={76} cy={26} r={3} fill={colors.peachDark} />
          <Circle cx={124} cy={26} r={3} fill={colors.peachDark} />
        </G>
      );
    case 'hat_witch':
      return (
        <G>
          <Path d="M 70 38 L 100 -4 L 130 38 Z" fill={colors.lavenderDark} stroke={colors.black} strokeWidth={1} />
          <Path d="M 64 38 L 136 38 L 134 44 L 66 44 Z" fill={colors.lavenderDark} stroke={colors.black} strokeWidth={1} />
          <Rect x={88} y={32} width={24} height={3} fill={colors.butterDark} />
        </G>
      );
    case 'scarf_red':
      return (
        <G>
          <Path d="M 60 130 Q 100 145, 140 130 L 142 142 Q 100 156, 58 142 Z" fill={colors.coral} stroke={colors.red} strokeWidth={1} />
        </G>
      );
    case 'scarf_blue':
      return (
        <G>
          <Path d="M 60 130 Q 100 145, 140 130 L 142 142 Q 100 156, 58 142 Z" fill={colors.skyDark} stroke="#3A7FB8" strokeWidth={1} />
        </G>
      );
    case 'collar_bell':
      return (
        <G>
          <Path d="M 70 134 Q 100 142, 130 134 L 132 140 Q 100 148, 68 140 Z" fill={colors.pinkDark} />
          <Circle cx={100} cy={146} r={5} fill={colors.butter} stroke={colors.yellowDark} strokeWidth={1} />
        </G>
      );
    case 'bowtie_pink':
      return (
        <G>
          <Path d="M 88 138 L 78 132 L 78 144 Z" fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1} />
          <Path d="M 112 138 L 122 132 L 122 144 Z" fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1} />
          <Rect x={96} y={134} width={8} height={8} rx={1} fill={colors.pinkDark} />
        </G>
      );
    case 'glasses_round':
      return (
        <G>
          <Circle cx={86} cy={88} r={10} fill="none" stroke={colors.black} strokeWidth={2} />
          <Circle cx={114} cy={88} r={10} fill="none" stroke={colors.black} strokeWidth={2} />
          <Line x1={96} y1={88} x2={104} y2={88} stroke={colors.black} strokeWidth={2} />
        </G>
      );
    case 'glasses_heart':
      return (
        <G>
          <Path
            d="M 86 96 C 76 90, 76 80, 84 80 C 86 80, 88 82, 86 84 C 86 82, 88 80, 90 80 C 96 80, 96 90, 86 96 Z"
            fill="none"
            stroke={colors.pinkDark}
            strokeWidth={2}
          />
          <Path
            d="M 114 96 C 104 90, 104 80, 112 80 C 114 80, 116 82, 114 84 C 114 82, 116 80, 118 80 C 124 80, 124 90, 114 96 Z"
            fill="none"
            stroke={colors.pinkDark}
            strokeWidth={2}
          />
        </G>
      );
    case 'glasses_star':
      return (
        <G>
          <Path d="M 86 78 L 89 84 L 96 84 L 91 88 L 93 94 L 86 90 L 79 94 L 81 88 L 76 84 L 83 84 Z" fill="none" stroke={colors.butterDark} strokeWidth={1.5} />
          <Path d="M 114 78 L 117 84 L 124 84 L 119 88 L 121 94 L 114 90 L 107 94 L 109 88 L 104 84 L 111 84 Z" fill="none" stroke={colors.butterDark} strokeWidth={1.5} />
        </G>
      );
    case 'wings_angel':
      return (
        <G opacity={0.85}>
          <Path
            d="M 50 90 Q 30 70, 36 100 Q 38 120, 60 110 Z"
            fill={colors.white}
            stroke={colors.skyDark}
            strokeWidth={1}
          />
          <Path
            d="M 150 90 Q 170 70, 164 100 Q 162 120, 140 110 Z"
            fill={colors.white}
            stroke={colors.skyDark}
            strokeWidth={1}
          />
        </G>
      );
    case 'wings_devil':
      return (
        <G>
          <Path
            d="M 50 90 Q 28 76, 36 110 Q 44 116, 60 110 Z"
            fill={colors.red}
            stroke={colors.black}
            strokeWidth={1}
          />
          <Path
            d="M 150 90 Q 172 76, 164 110 Q 156 116, 140 110 Z"
            fill={colors.red}
            stroke={colors.black}
            strokeWidth={1}
          />
        </G>
      );
    case 'wings_butterfly':
      return (
        <G opacity={0.9}>
          <Ellipse cx={50} cy={100} rx={20} ry={26} fill={colors.lavenderDark} opacity={0.7} />
          <Ellipse cx={150} cy={100} rx={20} ry={26} fill={colors.lavenderDark} opacity={0.7} />
          <Ellipse cx={50} cy={100} rx={10} ry={12} fill={colors.pinkDark} opacity={0.6} />
          <Ellipse cx={150} cy={100} rx={10} ry={12} fill={colors.pinkDark} opacity={0.6} />
        </G>
      );
    case 'mouth_pacifier':
      return (
        <G>
          <Circle cx={100} cy={120} r={8} fill={colors.pink} stroke={colors.pinkDark} strokeWidth={1} />
          <Circle cx={100} cy={120} r={4} fill={colors.pinkDark} />
          <Rect x={96} y={108} width={8} height={6} rx={2} fill={colors.butter} />
        </G>
      );
    default:
      return null;
  }
};

const lighten = (hex: string, amount = 0.1): string => {
  const c = hex.replace('#', '');
  const num = parseInt(c, 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + Math.round(255 * amount));
  const g = Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * amount));
  const b = Math.min(255, (num & 0xff) + Math.round(255 * amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};

const darken = (hex: string, amount = 0.15): string => {
  const c = hex.replace('#', '');
  const num = parseInt(c, 16);
  const r = Math.max(0, ((num >> 16) & 0xff) - Math.round(255 * amount));
  const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  __r: {borderRadius: radius.lg},
});

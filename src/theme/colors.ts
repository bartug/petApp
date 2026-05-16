export const colors = {
  pink: '#FFC2D1',
  pinkSoft: '#FFE0E9',
  pinkDark: '#FF8FA9',
  blush: '#FFB3C1',
  rose: '#FF9AAE',
  coral: '#FF8A8A',

  peach: '#FFD4B8',
  peachSoft: '#FFEAD9',
  peachDark: '#FFA978',

  mint: '#BFF0D9',
  mintSoft: '#D8F6E5',
  mintDark: '#7CD7AE',

  lavender: '#D6CCFF',
  lavenderSoft: '#E8E2FF',
  lavenderDark: '#A893FF',

  butter: '#FFE9A8',
  butterSoft: '#FFF4D2',
  butterDark: '#FFCF6B',

  sky: '#C9E8FF',
  skySoft: '#E1F2FF',
  skyDark: '#7EC4FA',

  cream: '#FFF8EE',
  creamDeep: '#FFEFD8',
  ivory: '#FFFCF6',

  white: '#FFFFFF',
  black: '#3D3654',
  ink: '#5C5379',
  gray: '#A9A4BD',
  grayLight: '#EDE9F5',
  grayDark: '#6B6585',

  red: '#FF6E83',
  green: '#6BD9A1',
  yellow: '#FFD86B',
  yellowDark: '#F2B91C',

  shadow: 'rgba(74, 60, 110, 0.10)',
  shadowSoft: 'rgba(74, 60, 110, 0.06)',
  overlay: 'rgba(45, 45, 58, 0.45)',

  gradient: {
    sky: ['#FFE0E9', '#E1F2FF'],
    sunset: ['#FFE9A8', '#FFC2D1'],
    mint: ['#D8F6E5', '#E8E2FF'],
  },

  stat: {
    hunger: '#FFB088',
    thirst: '#86C9F2',
    love: '#FF8FA9',
    cleanliness: '#7CD7AE',
    energy: '#FFCF6B',
  },

  catBody: '#FFE6BE',
  catBodyDark: '#F4C988',
  catEar: '#F4B89A',
  catNose: '#FF8FA9',
  catCheek: '#FFB6C8',
} as const;

export type ColorName = keyof typeof colors;

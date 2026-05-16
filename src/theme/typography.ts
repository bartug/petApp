import {TextStyle} from 'react-native';

export const typography: Record<string, TextStyle> = {
  display: {fontSize: 32, fontWeight: '800', letterSpacing: -0.5},
  h1: {fontSize: 24, fontWeight: '700', letterSpacing: -0.3},
  h2: {fontSize: 20, fontWeight: '700'},
  body: {fontSize: 16, fontWeight: '500'},
  bodyBold: {fontSize: 16, fontWeight: '700'},
  caption: {fontSize: 13, fontWeight: '500'},
  button: {fontSize: 16, fontWeight: '700', letterSpacing: 0.2},
};

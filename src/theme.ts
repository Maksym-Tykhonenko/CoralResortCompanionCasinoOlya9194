import {Platform} from 'react-native';

export const colors = {
  navy: '#06235b',
  deepNavy: '#031848',
  card: '#164893',
  cardRaised: '#1b55a6',
  border: '#2c6aba',
  blue: '#075fe8',
  blueSoft: '#1958aa',
  text: '#ffffff',
  muted: '#c6d7f2',
  yellow: '#ffd800',
  green: '#7bd313',
  red: '#ef3b44',
  overlay: 'rgba(0,0,0,0.38)',
  shadow: 'rgba(0,0,0,0.28)',
};

export const spacing = {
  screenX: 16,
  card: 14,
  radius: 10,
  navHeight: 72,
};

export const platformBottomInset = Platform.OS === 'ios' ? 20 : 30;
export const platformTopInset = Platform.OS === 'android' ? 30 : 0;

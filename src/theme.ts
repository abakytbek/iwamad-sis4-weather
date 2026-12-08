import { useColorScheme } from 'react-native';

const fontSizes = {
  title: 32,
  heading: 24,
  body: 16,
  small: 14,
  caption: 12,
  temperature: 48,
};

const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const lightTheme = {
  colors: {
    background: '#fff',
    surface: '#fff',
    text: '#111',
    muted: '#555',
    primary: '#111',
    onPrimary: '#fff',
    border: '#ddd',
    error: '#b91c1c',
  },
  fontSizes,
  spacing,
  radius: 8,
  fontFamily: undefined,
};

export const darkTheme = {
  colors: {
    background: '#111',
    surface: '#222',
    text: '#fff',
    muted: '#bbb',
    primary: '#fff',
    onPrimary: '#111',
    border: '#444',
    error: '#f87171',
  },
  fontSizes,
  spacing,
  radius: 8,
  fontFamily: undefined,
};

export function useTheme() {
  const scheme = useColorScheme();

  return scheme === 'dark' ? darkTheme : lightTheme;
}
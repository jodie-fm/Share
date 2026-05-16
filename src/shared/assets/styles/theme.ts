import { StyleSheet } from 'react-native';
import { Platform } from 'react-native-windows';

const darkColors = {
  background: '#000',
  //e.g. c01 no transparency, c01_05 5% transparency, c01_10 10% transparency, c01_50 50% transparency, c01_75 75% transparency in hex
  // White
  c01: '#fff',
  c01_03: '#ffffff08',
  c01_05: '#ffffff0d',
  c01_10: '#ffffff1a',
  c01_15: '#ffffff26',
  c01_30: '#ffffff4d',
  c01_50: '#ffffff80',
  c01_60: '#ffffff99',
  c01_75: '#ffffffbf',

  //Black
  c00: '#000',
  c00_03: '#00000008',
  c00_05: '#0000000d',
  c00_10: '#0000001a',
  c00_15: '#00000026',
  c00_30: '#0000004d',
  c00_50: '#00000080',
  c00_60: '#00000099',
  c00_75: '#000000bf',

  // Dark Gray
  c03: '#070707',
  c03_03: '#07070708',
  c03_05: '#0707070d',
  c03_10: '#0707071a',
  c03_15: '#07070726',
  c03_30: '#0707074d',
  c03_50: '#07070780',
  c03_60: '#07070799',
  c03_75: '#070707bf',
};
const theme = {
  colors: darkColors,
  spacing: {
    xxs: {
      value: 0.25,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    xs: {
      value: 0.5,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    s: {
      value: 0.75,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    m: {
      value: 1,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    l: {
      value: 1.5,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    xl: {
      value: 2,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    xxl: {
      value: 3,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
  },
  fontSizes: {
    xs: {
      value: 0.75,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    s: {
      value: 0.875,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    m: {
      value: 1,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    l: {
      value: 1.25,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    xl: {
      value: 1.5,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
    xxl: {
      value: 2,
      get px() {
        return `${this.value * 16}px`;
      },
      get rem() {
        return `${this.value}rem`;
      },
    },
  },
};

/**
 * React Native specific styles that are not parsed by styled-components
 */
const stylesheet = Platform.select<
  StyleSheet.NamedStyles<{ topHighlight: unknown; bottomHighlight: unknown }>
>({
  windows: { topHighlight: {}, bottomHighlight: {} },
  default: {
    topHighlight: {
      boxShadow: [
        {
          offsetX: 0,
          offsetY: 1,
          blurRadius: 1,
          color: 'rgba(255,255,255, 0.15)',
          inset: true,
        },
      ],
    },
    bottomHighlight: {
      boxShadow: [
        {
          offsetX: 0,
          offsetY: -1,
          blurRadius: 1,
          color: 'rgba(255,255,255, 0.15)',
          inset: true,
        },
      ],
    },
  },
});

export { theme, stylesheet };

import { Platform } from 'react-native';

const interRegularFamily = Platform.select({
  windows: 'Inter',
  default: 'Inter',
});

const interItalicFamily = Platform.select({
  windows: 'Inter',
  default: 'Inter-Italic',
});

export const typography = {
  inter: {
    regular: {
      fontFamily: interRegularFamily,
    },
    italic: {
      fontFamily: interItalicFamily,
    },
  },
};

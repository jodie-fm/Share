import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import React from 'react';
import { DefaultTheme, useTheme } from 'styled-components';

type IconSize = 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl';

type IconProps = {
  color: keyof DefaultTheme['colors'];
  size: IconSize | number;
  icon: IconProp;
};

const Icon = ({ color, size, icon }: IconProps) => {
  const theme = useTheme();

  const sizeMapping: Record<IconSize, number> = {
    xs: 12,
    s: 16,
    m: 24,
    l: 32,
    xl: 48,
    xxl: 64,
  };

  const finalSize = typeof size === 'number' ? size : sizeMapping[size];

  return (
    <FontAwesomeIcon icon={icon} color={theme.colors[color]} size={finalSize} />
  );
};

export default Icon;

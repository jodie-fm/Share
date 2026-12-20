import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import React from 'react';
import { DefaultTheme, useTheme } from 'styled-components';
import SidebarLeft from './custom/SidebarLeft';
import SidebarRight from './custom/SidebarRight';

type IconSize = 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl';

type CustomIconProp = 'sidebar-left' | 'sidebar-right';

export type ExtendedIconProp = IconProp | CustomIconProp;

type IconProps = {
  color: keyof DefaultTheme['colors'];
  size: IconSize | number;
  icon: ExtendedIconProp;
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

  switch (icon) {
    case 'sidebar-left':
      return <SidebarLeft size={finalSize} color={color} />;
    case 'sidebar-right':
      return <SidebarRight size={finalSize} color={color} />;
    default:
      return (
        <FontAwesomeIcon
          icon={icon}
          color={theme.colors[color]}
          size={finalSize}
        />
      );
  }
};

export default Icon;

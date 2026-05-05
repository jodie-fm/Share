import React from 'react';
import { Path, Svg } from 'react-native-svg';
import { useTheme } from 'styled-components';
import { DefaultTheme } from 'styled-components/native';

type SidebarRightProps = {
  color?: keyof DefaultTheme['colors'];
  size: number;
};

const SidebarRight = ({ color = 'c01', size }: SidebarRightProps) => {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 25 25" fill="none">
      <Path
        d="M21.5177 0C22.07 0 22.5177 0.447715 22.5177 1V24C22.5177 24.5523 22.07 25 21.5177 25H20.5177C19.9654 25 19.5177 24.5523 19.5177 24V1C19.5177 0.447716 19.9654 0 20.5177 0H21.5177Z"
        fill={theme.colors[color]}
      />
      <Path
        d="M4.0864 20.7079L5.02559 21.6715C5.42327 22.0796 6.06631 22.0796 6.45976 21.6715L14.684 13.2379C15.0817 12.8299 15.0817 12.1701 14.684 11.7665L6.45976 3.32846C6.06208 2.92045 5.41903 2.92045 5.02559 3.32846L4.0864 4.29205C3.6845 4.70441 3.69296 5.37719 4.10333 5.78086L9.20117 10.7638H1.01534C0.452672 10.7638 0 11.2282 0 11.8055V13.1945C0 13.7718 0.452672 14.2362 1.01534 14.2362H9.20117L4.10333 19.2191C3.68873 19.6228 3.68027 20.2956 4.0864 20.7079Z"
        fill={theme.colors[color]}
      />
    </Svg>
  );
};

export default SidebarRight;

import React from 'react';
import { Path, Svg } from 'react-native-svg';
import { useTheme } from 'styled-components';
import { DefaultTheme } from 'styled-components/native';

type SidebarLeftProps = {
  color?: keyof DefaultTheme['colors'];
  size: number;
};

const SidebarLeft = ({ color = 'c01', size }: SidebarLeftProps) => {
  const theme = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 25 25" fill="none">
      <Path
        d="M21.5355 0C22.0878 0 22.5355 0.447715 22.5355 1V24C22.5355 24.5523 22.0878 25 21.5355 25H20.5355C19.9832 25 19.5355 24.5523 19.5355 24V1C19.5355 0.447716 19.9832 0 20.5355 0H21.5355Z"
        fill={theme.colors[color]}
      />
      <Path
        d="M10.9217 20.7274L9.98025 21.6933C9.58163 22.1022 8.93706 22.1022 8.54268 21.6933L0.298962 13.2396C-0.099654 12.8307 -0.099654 12.1693 0.298962 11.7647L8.54268 3.30673C8.9413 2.89776 9.58587 2.89776 9.98025 3.30673L10.9217 4.27261C11.3245 4.68594 11.316 5.36032 10.9047 5.76494L5.79478 10.7597H14C14.564 10.7597 15.0177 11.2252 15.0177 11.8039V13.1961C15.0177 13.7748 14.564 14.2403 14 14.2403H5.79478L10.9047 19.2351C11.3203 19.6397 11.3288 20.3141 10.9217 20.7274Z"
        fill={theme.colors[color]}
      />
    </Svg>
  );
};

export default SidebarLeft;

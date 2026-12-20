import React, { useEffect } from 'react';
import { Animated, useAnimatedValue, Easing } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
const AnimatedSvg = Animated.createAnimatedComponent(Svg);

type IconSize = 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl';

export type LoadingIconProps = {
  /** The size of the loading icon */
  size?: IconSize | number;
};

const LoadingIcon = ({ size = 25 }: LoadingIconProps) => {
  const rotation = useAnimatedValue(0);
  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const sizeMapping: Record<IconSize, number> = {
    xs: 12,
    s: 16,
    m: 24,
    l: 32,
    xl: 48,
    xxl: 64,
  };

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();
    return () => animation.stop();
  }, [rotation]);
  return (
    <AnimatedSvg
      width={typeof size === 'number' ? size : sizeMapping[size]}
      height={typeof size === 'number' ? size : sizeMapping[size]}
      viewBox="0 0 25 25"
      fill="none"
      style={{
        transform: [{ rotate: rotateInterpolate }],
      }}
    >
      <G>
        <Path
          d="M20 12.5C20 8.35786 16.6421 5 12.5 5C8.35786 5 5 8.35786 5 12.5C5 16.6421 8.35786 20 12.5 20V25C5.59644 25 0 19.4036 0 12.5C0 5.59644 5.59644 0 12.5 0C19.4036 0 25 5.59644 25 12.5C25 19.4036 19.4036 25 12.5 25V20C16.6421 20 20 16.6421 20 12.5Z"
          fill="white"
          fillOpacity={0.2}
        />
        <Path
          d="M12.5 0C14.1414 -1.17977e-08 15.7668 0.323099 17.2832 0.951172C18.7998 1.57936 20.1781 2.5004 21.3389 3.66113C22.3151 4.63737 22.315 6.21996 21.3389 7.19629C20.3626 8.1726 18.78 8.1726 17.8037 7.19629C17.1073 6.49988 16.28 5.9482 15.3701 5.57129C14.4602 5.19438 13.4849 5 12.5 5C11.5151 5 10.5398 5.19438 9.62989 5.57129C8.72 5.9482 7.8927 6.49988 7.19629 7.19629C6.21998 8.1726 4.63745 8.1726 3.66114 7.19629C2.68505 6.21996 2.6849 4.63737 3.66114 3.66113C4.82187 2.5004 6.20024 1.57936 7.7168 0.951172C9.23325 0.3231 10.8586 7.63095e-07 12.5 0Z"
          fill="white"
        />
      </G>
    </AnimatedSvg>
  );
};

export default LoadingIcon;

import React, { PropsWithChildren, useEffect, useState } from 'react';
import styled, { css, DefaultTheme } from 'styled-components/native';
import Text from '../Text/Text';
import Icon, { ExtendedIconProp } from '../Icon/Icon';
import {
  Animated,
  PressableProps,
  StyleSheet,
  useAnimatedValue,
  View,
} from 'react-native';
import { Pressable } from 'react-native-windows';
import InsetShadow from '../InsetShadow/InsetShadow';
import LoadingIcon from '../Loading/LoadingIcon';
import { stylesheet } from '../../assets/styles/theme';

export type ButtonProps = PropsWithChildren<{
  /** Icon to be displayed in the button. If undefined, no icon will be shown */
  icon?: ExtendedIconProp;
  /** Type of the button @default 'primary' */
  type?: 'primary' | 'transparent' | 'outline';
  /** Toggle `flex: 1` @default false */
  isFullWidth?: boolean;
  /** Whether to show a loading icon instead of an icon @default false */
  isLoading?: boolean;
  /** Whether the button is disabled @default false */
  isDisabled?: boolean;
}> &
  Pick<PressableProps, 'onPress'>;

type StyleButtonProps = {
  $type: NonNullable<ButtonProps['type']>;
  $isFullWidth: NonNullable<ButtonProps['isFullWidth']>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const stylesButton: Record<
  NonNullable<ButtonProps['type']>,
  ReturnType<typeof css>
> = {
  primary: css`
    ${({ theme }) => css`
      background-color: ${theme.colors.c01_05};
      border-color: ${theme.colors.c01_05};
    `}
  `,
  transparent: css`
    border-color: transparent;
  `,
  outline: css`
    border-color: ${props => props.theme.colors.c01_05};
  `,
};

const stylesColor: Record<
  NonNullable<ButtonProps['type']>,
  Record<'color', keyof DefaultTheme['colors']> &
    Record<'bgColor' | 'hoverBgColor' | 'activeBgColor', string>
> = {
  primary: {
    color: 'c01',
    bgColor: 'rgba(255, 255, 255, 0.05)',
    hoverBgColor: 'rgba(255, 255, 255, 0.075)',
    activeBgColor: 'rgba(255, 255, 255, 0.1)',
  },
  transparent: {
    color: 'c01_60',
    bgColor: 'rgba(255, 255, 255, 0)',
    hoverBgColor: 'rgba(255, 255, 255, 0.075)',
    activeBgColor: 'rgba(255, 255, 255, 0.1)',
  },
  outline: {
    color: 'c01',
    bgColor: 'rgba(255, 255, 255, 0)',
    hoverBgColor: 'rgba(255, 255, 255, 0.075)',
    activeBgColor: 'rgba(255, 255, 255, 0.1)',
  },
};

const Style_Button = styled(AnimatedPressable)<StyleButtonProps>`
  position: relative;
  min-height: 36px;
  flex-direction: row;
  border-width: 1px;
  overflow: hidden;
  ${({ $isFullWidth }) =>
    $isFullWidth &&
    css`
      flex: 1;
    `}
  ${({ disabled }) =>
    disabled
      ? css`
          opacity: 0.6;
        `
      : css`
          cursor: pointer;
        `}
  ${({ theme, $type }) => css`
    border-radius: ${theme.spacing.xs.px};
    ${stylesButton[$type]}
  `}
`;

const Style_Content = styled.View`
  min-height: 36px;
  flex-direction: row;
  align-items: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xs.px} ${theme.spacing.s.px};
    gap: ${theme.spacing.xs.px};
    border-radius: ${theme.spacing.xs.px};
  `}
`;

const Style_Row = styled.View`
  flex-direction: row;
`

const style = StyleSheet.create({
  primary: stylesheet.topHighlight,
  transparent: {},
  outline: {},
});

const Button = ({
  children,
  icon,
  type = 'primary',
  onPress,
  isFullWidth = false,
  isLoading = false,
  isDisabled = false,
}: ButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const opacity = useAnimatedValue(0);
  const backgroundColor = opacity.interpolate({
    inputRange: [0, 1],
    outputRange: [stylesColor[type].bgColor, stylesColor[type].hoverBgColor],
  });
  const activeBackgroundColor = isPressed
    ? stylesColor[type].activeBgColor
    : backgroundColor;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: isHovered ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isHovered, opacity]);

  const content = (
    <Style_Content>
      {isLoading ? (
        <LoadingIcon size="s" />
      ) : (
        icon && <Icon color={stylesColor[type].color} size="s" icon={icon} />
      )}
      {children && (
        <Text
          color={stylesColor[type].color}
          fontSize="s"
          fontWeight="bold"
          lineHeight='l'
          isSingleLine
        >
          {children}
        </Text>
      )}
    </Style_Content>
  );

  return (
    <Style_Row>
      <Style_Button
        $type={type}
        $isFullWidth={isFullWidth}
        onPress={onPress}
        onHoverIn={() => !isDisabled && setIsHovered(true)}
        onHoverOut={() => !isDisabled && setIsHovered(false)}
        onPressIn={() => !isDisabled && setIsPressed(true)}
        onPressOut={() => !isDisabled && setIsPressed(false)}
        style={[
          {
            backgroundColor: activeBackgroundColor,
          },
          style[type],
        ]}
        enableFocusRing={false}
        disabled={isDisabled}
      >
        {type === 'primary' ? (
          <InsetShadow isFullWidth={isFullWidth}>{content}</InsetShadow>
        ) : (
          content
        )}
      </Style_Button>
    </Style_Row>
  );
};

export default Button;

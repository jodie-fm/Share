import React, { useEffect } from 'react';
import Button, { ButtonProps } from '../Button/Button';
import InsetShadow from '../InsetShadow/InsetShadow';
import styled, { css } from 'styled-components/native';
import { stylesheet } from '../../assets/styles/theme';
import { Animated, Easing, StyleSheet, useAnimatedValue } from 'react-native';

type ButtonBarProps = {
  buttons: Omit<ButtonProps & { isSeparator?: boolean }, 'isFullWidth'>[];
  /** Whether the button bar is disabled @default false */
  isDisabled?: boolean;
  /** Whether the button bar is vertical @default false */
  isVertical?: boolean;
} & Pick<ButtonProps, 'isFullWidth'>;

const Style_SwitchContainer = styled(Animated.View)<{ $isDisabled: boolean }>`
  flex-direction: row;
  overflow: hidden;
  ${({ theme, $isDisabled }) => css`
    background-color: ${theme.colors.background};
    border-radius: ${theme.spacing.m.px};
    border-width: 1px;
    border-color: ${theme.colors.c01_10};
    ${$isDisabled && css`
      pointer-events: none;
    `}
  `}
`;

const Style_SwitchContent = styled.View<{ $isVertical: boolean }>`
  width: 100%;
  flex-direction: ${({ $isVertical }) => $isVertical ? 'column' : 'row'};
  align-items: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xs.px};
    gap: ${theme.spacing.xs.px};
  `}
`;

const Style_Separator = styled.View<{ $isVertical: boolean }>`
  width: ${({ $isVertical }) => $isVertical ? '100%' : '1px'};
  height: ${({ $isVertical }) => $isVertical ? '1px' : '100%'};
  ${({ theme }) => css`
    background-color: ${theme.colors.c01_10};
  `}
`;

const ButtonBar = ({ buttons, isFullWidth, isDisabled = false, isVertical = false }: ButtonBarProps) => {
  const rawOpacity = isDisabled ? 0.4 : 1;
  const opacity = useAnimatedValue(rawOpacity);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: rawOpacity,
      duration: 500,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      useNativeDriver: true,
    }).start();
  }, [rawOpacity, opacity]);

  return (
    <Style_SwitchContainer $isDisabled={isDisabled} style={[stylesheet.bottomHighlight, { opacity }]}>
      <InsetShadow top={false} isFullWidth={isFullWidth}>
        <Style_SwitchContent $isVertical={isVertical}>
          {buttons.map(({ isSeparator, ...buttonProps }, index) => isSeparator ? (
            <Style_Separator key={index} $isVertical={isVertical} />
          ) : (
            <Button key={index} {...buttonProps} isFullWidth={isFullWidth} />
          ))}
        </Style_SwitchContent>
      </InsetShadow>
    </Style_SwitchContainer>
  );
};

export default ButtonBar;

import React from 'react';
import Button, { ButtonProps } from '../Button/Button';
import InsetShadow from '../InsetShadow/InsetShadow';
import styled, { css } from 'styled-components/native';
import { stylesheet } from '../../assets/styles/theme';

type ButtonBarProps = {
  buttons: Omit<ButtonProps, 'isFullWidth'>[];
} & Pick<ButtonProps, 'isFullWidth'>;

const Style_SwitchContainer = styled.View`
  flex-direction: row;
  overflow: hidden;
  ${({ theme }) => css`
    background-color: ${theme.colors.background};
    border-radius: ${theme.spacing.m.px};
    border-width: 1px;
    border-color: ${theme.colors.c01_10};
  `}
`;

const Style_SwitchContent = styled.View`
  width: 100%;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xs.px};
    gap: ${theme.spacing.xs.px};
  `}
`;

const ButtonBar = ({ buttons, isFullWidth }: ButtonBarProps) => {
  return (
    <Style_SwitchContainer style={[stylesheet.bottomHighlight]}>
      <InsetShadow top={false} isFullWidth={isFullWidth}>
        <Style_SwitchContent>
          {buttons.map((buttonProps, index) => (
            <Button key={index} {...buttonProps} isFullWidth={isFullWidth} />
          ))}
        </Style_SwitchContent>
      </InsetShadow>
    </Style_SwitchContainer>
  );
};

export default ButtonBar;

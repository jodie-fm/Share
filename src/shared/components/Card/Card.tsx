import React, { ComponentProps, PropsWithChildren } from 'react';
import styled, { css } from 'styled-components/native';
import InsetShadow from '../InsetShadow/InsetShadow';
import { stylesheet } from '../../assets/styles/theme';

type CardProps = PropsWithChildren<{
  /** If true, the card will take the full height of its container @default false */
  isFullHeight?: boolean;
} & Pick<ComponentProps<typeof InsetShadow>, 'isFullWidth'>>;

const Style_CardContainer = styled.View<{ $isFullHeight?: boolean }>`
  border-width: 1px;
  overflow: hidden;
  ${({ theme, $isFullHeight }) => css`
    background-color: ${theme.colors.c01_05};
    border-radius: ${theme.spacing.m.px};
    border-color: ${theme.colors.c01_05};
    ${$isFullHeight ? css`
      flex-direction: column;
    ` : css`
      flex-direction: row;
    `}
  `}
`;

const Style_CardContent = styled.View`
  flex-direction: column;
  ${({ theme }) => css`
    padding: ${theme.spacing.m.px};
    gap: ${theme.spacing.m.px};
  `}
`;

const Card = ({ children, isFullWidth, isFullHeight }: CardProps) => {
  return (
    <Style_CardContainer style={[stylesheet.topHighlight]} $isFullHeight={isFullHeight}>
      <InsetShadow isFullWidth={isFullWidth}>
        <Style_CardContent>{children}</Style_CardContent>
      </InsetShadow>
    </Style_CardContainer>
  );
};

export default Card;

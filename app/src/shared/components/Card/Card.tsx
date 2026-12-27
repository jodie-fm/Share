import React, { ComponentProps, PropsWithChildren } from 'react';
import styled, { css } from 'styled-components/native';
import InsetShadow from '../InsetShadow/InsetShadow';
import { stylesheet } from '../../assets/styles/theme';

type CardProps = PropsWithChildren<
  {
    /** If true, the card will take the full height of its container @default false */
    isFullHeight?: boolean;
    /** The type of the card @default 'primary' */
    type?: 'primary' | 'outline';
  } & Pick<ComponentProps<typeof InsetShadow>, 'isFullWidth'>
>;

const Style_CardContainer = styled.View<{
  $isFullHeight?: boolean;
  $isFullWidth?: boolean;
  $type?: 'primary' | 'outline';
}>`
  border-width: 1px;
  overflow: hidden;
  ${({ theme, $isFullHeight, $isFullWidth, $type }) => css`
    border-radius: ${theme.spacing.m.px};
    border-color: ${theme.colors.c01_05};
    ${$isFullHeight
      ? css`
          height: 100%;
          flex-direction: column;
        `
      : css`
          flex-direction: row;
        `}
    ${$type === 'primary'
      ? css`
          background-color: ${theme.colors.c01_05};
        `
      : css`
          ${$isFullHeight &&
          css`
            height: 100%;
          `}
          ${$isFullWidth &&
          css`
            flex: 1;
          `}
        `}
  `}
`;

const Style_CardContent = styled.View<{ $isFullHeight?: boolean }>`
  flex-direction: column;
  ${({ theme, $isFullHeight }) => css`
    padding: ${theme.spacing.m.px};
    gap: ${theme.spacing.m.px};
    ${$isFullHeight &&
    css`
      flex: 1;
    `}
  `}
`;

const Card = ({
  children,
  isFullWidth,
  isFullHeight,
  type = 'primary',
}: CardProps) => {
  if (type === 'outline') {
    return (
      <Style_CardContainer
        $isFullHeight={isFullHeight}
        $isFullWidth={isFullWidth}
        $type={type}
      >
        <Style_CardContent>{children}</Style_CardContent>
      </Style_CardContainer>
    );
  }

  return (
    <Style_CardContainer
      style={[stylesheet.topHighlight]}
      $isFullHeight={isFullHeight}
      $type={type}
    >
      <InsetShadow isFullWidth={isFullWidth}>
        <Style_CardContent $isFullHeight={isFullHeight}>{children}</Style_CardContent>
      </InsetShadow>
    </Style_CardContainer>
  );
};

export default Card;

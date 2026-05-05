import React, { PropsWithChildren } from 'react';
import styled, { css } from 'styled-components/native';
import InsetShadow from '../InsetShadow/InsetShadow';
import { stylesheet } from '../../assets/styles/theme';

type CardProps = PropsWithChildren<{}>;

const Style_CardContainer = styled.View`
  flex: 1;
  border-width: 1px;
  overflow: hidden;
  ${({ theme }) => css`
    background-color: ${theme.colors.c01_05};
    border-radius: ${theme.spacing.m.px};
    border-color: ${theme.colors.c01_05};
  `}
`;

const Style_CardContent = styled.View`
  flex: 1;
  ${({ theme }) => css`
    padding: ${theme.spacing.m.px};
    gap: ${theme.spacing.m.px};
  `}
`;

const Card = ({ children }: CardProps) => {
  return (
    <Style_CardContainer style={[stylesheet.topHighlight]}>
      <InsetShadow>
        <Style_CardContent>{children}</Style_CardContent>
      </InsetShadow>
    </Style_CardContainer>
  );
};

export default Card;

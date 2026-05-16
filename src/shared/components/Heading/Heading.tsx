import React, { PropsWithChildren } from 'react';
import styled, { css } from 'styled-components/native';

const Style_Heading = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  ${({ theme }) => css`
    padding-bottom: ${theme.spacing.xl.px};
    gap: ${theme.spacing.xl.px};
  `}
`;

const Heading = ({ children }: PropsWithChildren) => {
  return <Style_Heading>{children}</Style_Heading>;
};

export default Heading;

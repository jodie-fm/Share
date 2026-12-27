import React from 'react';
import styled from 'styled-components/native';
import LoadingIcon, { LoadingIconProps } from './LoadingIcon';

const Style_LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const Loading = ({ size = 'xl' }: LoadingIconProps) => {
  return (
    <Style_LoadingContainer>
      <LoadingIcon size={size} />
    </Style_LoadingContainer>
  );
};

export default Loading;

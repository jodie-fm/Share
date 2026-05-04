import React from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import Text from '../../shared/components/Text/Text';
import Button from '../../shared/components/Button/Button';

const Style_HomeContainer = styled.View`
  flex: 1;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
  `}
`;

const Style_Heading = styled.View`
  flex-direction: row;
  justify-content: space-between;
  ${({ theme }) => css`
    margin-bottom: ${theme.spacing.xl.px};
  `}
`;

const Home = () => {
  const { t } = useTranslation();
  return (
    <Style_HomeContainer>
      <Style_Heading>
        <Text fontSize="xxl" fontWeight="bold">
          {t('home')}
        </Text>
        <Button icon="rotate" isLoading isDisabled>
          {t('refresh')}
        </Button>
      </Style_Heading>
    </Style_HomeContainer>
  );
};

export default Home;

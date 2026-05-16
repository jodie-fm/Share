import React from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import Text from '../../shared/components/Text/Text';
import Button from '../../shared/components/Button/Button';
import Card from '../../shared/components/Card/Card';
import Heading from '../../shared/components/Heading/Heading';

const Style_Content = styled.View`
  flex: 1;
  flex-direction: column;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `}
`;

const Style_Row = styled.View`
  flex: 1;
  flex-direction: row;
  flex-wrap: wrap;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `};
`;

const Style_SmallCardContainer = styled.View`
  flex: 0.25;
`;

const Style_LargeCardContainer = styled.View`
  flex: 0.75;
`;

const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      <Heading>
        <Text fontSize="xxl" fontWeight="bold">
          {t('home')}
        </Text>
        <Button icon="rotate">{t('refresh')}</Button>
      </Heading>
      <Style_Content>
        <Style_Row>
          <Style_SmallCardContainer>
            <Card>
              <Text fontSize="l" fontWeight="bold">
                {t('recentActivities')}
              </Text>
            </Card>
          </Style_SmallCardContainer>
          <Style_LargeCardContainer>
            <Card>
              <Text fontSize="l" fontWeight="bold">
                {t('tasks')}
              </Text>
            </Card>
          </Style_LargeCardContainer>
        </Style_Row>
        <Style_Row>
          <Style_LargeCardContainer>
            <Card />
          </Style_LargeCardContainer>
          <Style_SmallCardContainer>
            <Card>
              <Text fontSize="l" fontWeight="bold">
                {t('pinnedFiles')}
              </Text>
            </Card>
          </Style_SmallCardContainer>
        </Style_Row>
      </Style_Content>
    </>
  );
};

export default Home;

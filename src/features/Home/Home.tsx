import React from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import Text from '../../shared/components/Text/Text';
import Button from '../../shared/components/Button/Button';
import Card from '../../shared/components/Card/Card';
import Icon from '../../shared/components/Icon/Icon';

const Style_HomeContainer = styled.View`
  flex: 1;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
    gap: ${theme.spacing.m.px};
  `}
`;

const Style_Heading = styled.View`
  flex-direction: row;
  justify-content: space-between;
  ${({ theme }) => css`
    padding-bottom: ${theme.spacing.xl.px};
  `}
`;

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

const Style_UploadCardContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
    margin: ${theme.spacing.m.px};
    gap: ${theme.spacing.xs.px};
    border: 3px dashed ${theme.colors.c01_10};
    border-radius: ${theme.spacing.xs.px};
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
            <Card>
              <Style_UploadCardContainer>
                <Icon icon="cloud-upload" size="xxl" color="c01" />
                <Text fontSize="s" fontWeight="bold" color="c01_60">
                  {t('quickUpload')}
                </Text>
              </Style_UploadCardContainer>
            </Card>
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
    </Style_HomeContainer>
  );
};

export default Home;

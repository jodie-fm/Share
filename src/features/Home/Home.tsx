import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import Text from '../../shared/components/Text/Text';
import Heading from '../../shared/components/Heading/Heading';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Icon from '../../shared/components/Icon/Icon';

const Style_Content = styled.View`
  flex: 1;
  flex-direction: column;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `}
`;

const Style_Row = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content:center;
  align-items: center;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `};
`;

const Home = () => {
  const [transferMode, setTransferMode] = useState<'local' | 'remote'>('local');
  const { t } = useTranslation();

  return (
    <>
      <Heading>
        <Text fontSize="xxl" fontWeight="bold">
          {t('home')}
        </Text>
        <ButtonBar
          buttons={[
            {
              icon: 'desktop',
              children: t('local'),
              type: transferMode === 'local' ? 'primary' : 'transparent',
              onPress: () => setTransferMode('local'),
            },
            {
              icon: 'globe',
              children: t('remote'),
              type: transferMode === 'remote' ? 'primary' : 'transparent',
              onPress: () => setTransferMode('remote'),
            },
          ]}
        />
      </Heading>
      <Style_Content>
        <Style_Row>
          <Icon icon="upload" size="xxl" color="c01" />
          <Text fontSize="xxl" fontWeight="bold">
            {t('sendFiles')}
          </Text>
        </Style_Row>
      </Style_Content>
    </>
  );
};

export default Home;

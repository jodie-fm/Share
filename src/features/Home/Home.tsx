import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import Text from '../../shared/components/Text/Text';
import Heading from '../../shared/components/Heading/Heading';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Icon from '../../shared/components/Icon/Icon';
import Logo from '../../shared/components/Logo/Logo';
import { View } from 'react-native';
import Card from '../../shared/components/Card/Card';

const Style_Content = styled.View`
  flex: 1;
  flex-direction: column;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `}
`;

const Style_Row = styled.View`
  flex: 0.7;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `};
`;
const Style_CardRow = styled.View`
  flex: 0.3;
  flex-direction: column;
  ${({ theme }) => css`
    gap: ${theme.spacing.m.px};
  `};
`;

const Home = () => {
  const [transferMode, setTransferMode] = useState<'local' | 'remote'>('local');
  const [commMode, setCommMode] = useState<'send' | 'receive'>('send');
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
          <Logo />
          <ButtonBar
            buttons={[
              {
                icon: 'upload',
                children: t('sendFiles'),
                type: commMode === 'send' ? 'primary' : 'transparent',
                onPress: () => setCommMode('send'),
              },
              {
                icon: 'download',
                children: t('receiveFiles'),
                type: commMode === 'receive' ? 'primary' : 'transparent',
                onPress: () => setCommMode('receive'),
              },
            ]}
          />
        </Style_Row>
        <Style_CardRow>
          <Text fontSize="l" fontWeight="bold">
            {t('recentActivities')}
          </Text>
          <Card isFullWidth>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: 8,
                  borderRadius: 8,
                }}
              >
                <Icon icon="image" color="c01" size="m" />
              </View>
              <View style={{ gap: 4 }}>
                <Text fontSize="l" fontWeight="bold">
                  Datei001.png
                </Text>
                <Text fontSize="s" color="c01_30">
                  Empfänger: MacBook Pro • Erfolgreich
                </Text>
              </View>
            </View>
          </Card>
          <Card isFullWidth>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: 8,
                  borderRadius: 8,
                }}
              >
                <Icon icon="image" color="c01" size="m" />
              </View>
              <View style={{ gap: 4 }}>
                <Text fontSize="l" fontWeight="bold">
                  Datei002.png
                </Text>
                <Text fontSize="s" color="c01_30">
                  Empfänger: iPhone 14 • Wird übertragen...
                </Text>
              </View>
            </View>
          </Card>
        </Style_CardRow>
      </Style_Content>
    </>
  );
};

export default Home;

import React, { ComponentProps, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Logo from '../../shared/components/Logo/Logo';
import Button from '../../shared/components/Button/Button';
import { openPicker } from '@share/file-picker';
import { Service, useZeroconf } from 'react-native-zeroconf';
import Card from '../../shared/components/Card/Card';
import Text from '../../shared/components/Text/Text';
import { Easing, useAnimatedValue, Animated, Platform, View, FlatList } from 'react-native';
import useBreakpoint from '../../shared/hooks/useBreakpoint';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type HomeProps = {
  /** The host name of the current device, if available */
  myHost: string | undefined;
};

const Style_Content = styled.View<{ $breakpoint: boolean }>`
  position: relative;
  flex: 1;
  ${({ $breakpoint: $breakpoint }) =>
    $breakpoint
      ? css`
          flex-direction: row;
        `
      : css`
          flex-direction: column;
        `}
`;

const Style_LogoContainer = styled(Animated.View)`
  height: 100%;
  width: 100%;
  /* width: 100%; */
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  align-self: center;
  /* max-height: 800px; */
  min-height: 100px;
  min-width: 300px;
  overflow: hidden;
  ${({ theme }) => css`
    gap: ${theme.spacing.xl.px};
  `};
`;

const Style_Actions = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  ${({ theme }) => css`
    gap: ${theme.spacing.xs.px};
  `}
`;

const Style_Devices = styled(Animated.View)<{ $breakpoint: boolean }>`
  align-self: center;
  ${({ theme, $breakpoint }) => css`
    gap: ${theme.spacing.m.px};
    ${!$breakpoint &&
    css`
      width: 100%;
      max-width: 350px;
    `}
  `}
`;

const Style_CardContainer = styled.View`
  flex: 1;
  max-height: 400px;
`;

const osIconMap: Record<typeof Platform.OS, IconProp> = {
  ios: ['fab','apple'],
  android: ['fab','android'],
  windows: ['fab','windows'],
  macos: ['fab','apple'],
  web: 'earth-america'
}

const Home = ({ myHost }: HomeProps) => {
  const { t } = useTranslation();
  const { mBreakpoint } = useBreakpoint();
  const [transferMode, setTransferMode] = useState<'local' | 'remote'>('local');
  const [mode, setMode] =
    useState<ComponentProps<typeof Logo>['state']>('idle');
    const [targetIp, setTargetIp] = useState<Service['ipv4'][number]>();
  const isScanningEnabled = mode === 'awaiting' && !targetIp;
  const { services, stop, restart, isScanning } = useZeroconf({ enabled: isScanningEnabled });
  const devicesAnimatedValue = useAnimatedValue(0);

  const initiateFileSelection = async () => {
    if (mode !== 'idle') return;

    const files = await openPicker();
    if (files.length > 0) {
      console.log(files);
      setMode('awaiting');
    } else {
      setMode('idle');
    }
  };

  useEffect(() => {
    Animated.timing(devicesAnimatedValue, {
      toValue: isScanningEnabled ? 1 : 0,
      duration: 500,
      easing: Easing.bezier(0.4, 0, 0.4, 1),
      useNativeDriver: false,
    }).start(({finished}) => {
      if(finished && targetIp) {
        setMode('indefinite')
      }
    });
  }, [isScanningEnabled, targetIp]);

  useEffect(() => {
    console.debug(services)
  }, [services]);

  useEffect(() => {
    if(!isScanning) return;
    setTimeout(stop, 10000)
  }, [isScanning]);

  return (
    <>
      {myHost && (
        <Text color="c01_30" fontSize="xs" align="center">
          {t('exposedAs', { host: myHost })}
        </Text>
      )}
      <Style_Content $breakpoint={mBreakpoint}>
        <Style_LogoContainer>
          <Logo onPress={initiateFileSelection} state={mode} />
        </Style_LogoContainer>
        <Style_Devices
          $breakpoint={mBreakpoint}
          style={{
            opacity: devicesAnimatedValue,
            [mBreakpoint ? 'width' : 'height']:
              devicesAnimatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 350],
              }),
          }}
        >
          <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: "center"}}>
          <Text fontSize="s" color="c01_30" isSingleLine align="center" lineHeight='m'>
            {t('selectDevice', 'Wähle ein Gerät aus')}
          </Text>
          <Button icon="rotate" type='outline' onPress={restart} isLoading={isScanning} isDisabled={isScanning} />
          </View>
          <Style_CardContainer>
            <Card isFullHeight type="outline">
            <FlatList
              data={services}
              keyExtractor={(item) => item.host}
              renderItem={({item}) => (
                <Button
                  icon={item.txt?.os !== undefined ? osIconMap[item.txt.os as typeof Platform.OS] : 'question'}
                  type="transparent"
                  onPress={() => setTargetIp(item.ipv4[0])}
                  isFullWidth
                >
                  {item.host}
                </Button>)}
            />
            </Card>
          </Style_CardContainer>
        </Style_Devices>
      </Style_Content>
      <Style_Actions>
        <ButtonBar
          isDisabled={mode === 'indefinite'}
          buttons={[
            {
              icon: 'wifi',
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
            { isSeparator: true },
            {
              icon: 'history',
              type: 'transparent',
              onPress: () => {},
            },
          ]}
        />
      </Style_Actions>
    </>
  );
};

export default Home;

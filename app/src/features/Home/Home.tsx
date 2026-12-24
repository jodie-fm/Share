import React, {
  ComponentProps,
  useEffect,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import styled, { css } from 'styled-components/native';
import ButtonBar from '../../shared/components/ButtonBar/ButtonBar';
import Logo from '../../shared/components/Logo/Logo';
import Button from '../../shared/components/Button/Button';
import { openPicker } from '@share/file-picker';
import { useZeroconf } from 'react-native-zeroconf';
import Card from '../../shared/components/Card/Card';
import Text from '../../shared/components/Text/Text';
import { Easing, useAnimatedValue, Animated } from 'react-native';

const Style_Content = styled.View`
  position: relative;
  flex: 1;
  flex-direction: row;
  ${({ theme }) => css`
  `}
`;

const Style_LogoContainer = styled(Animated.View)`
flex:1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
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

const Style_Devices = styled(Animated.View)`
  align-self: flex-end;
  overflow: hidden;
  ${({ theme }) => css`
    gap: ${theme.spacing.xs.px};
  `}
`;

const Home = () => {
  const [transferMode, setTransferMode] = useState<'local' | 'remote'>('local');
  const [mode, setMode] =
    useState<ComponentProps<typeof Logo>['state']>('idle');
  const isScanningEnabled = mode === 'indefinite';
  const { services } = useZeroconf({ enabled: isScanningEnabled });
  const devicesAnimatedValue = useAnimatedValue(0);
  const { t } = useTranslation();

  const initiateFileSelection = async () => {
    if (mode === 'indefinite') return;
    setMode('awaiting');

    const files = await openPicker();
    if (files.length > 0) {
      console.log(files);
      setMode('indefinite');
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
    }).start();
  }, [isScanningEnabled]);

  return (
    <>
      <Style_Content>
        <Style_LogoContainer
        >
          <Logo onPress={initiateFileSelection} state={mode} />
        </Style_LogoContainer>
        <Style_Devices
          style={{
            opacity: devicesAnimatedValue,
            width: devicesAnimatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 250],
            })
          }}
        >
          <Card isFullHeight>
            <Text fontSize="m">{t('lists')}</Text>
            {services.map(service => (
              <Button key={service.host} onPress={() => console.log(service.host)} isFullWidth>
                {service.host}
              </Button>
            ))}
          </Card>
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
          ]}
        />
        <Button icon="history" type="transparent" />
      </Style_Actions>
    </>
  );
};

export default Home;

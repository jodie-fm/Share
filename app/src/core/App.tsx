import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  NavigationProvider,
  useNavigation,
} from '../shared/contexts/NavigationContext';
import styled, { css, ThemeProvider } from 'styled-components/native';
import Home from '../features/Home/Home';
import { I18nextProvider } from 'react-i18next';
import i18n from './config/i18n';
import { theme as _theme } from '../shared/assets/styles/theme';
import NavigationBar from '../shared/components/NavigationBar/NavigationBar';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { AppRoutes } from '../shared/constants/AppRoutes';
import Zeroconf from 'react-native-zeroconf';
import {
  LayoutChangeEvent,
  Platform,
  StatusBar,
  useColorScheme,
} from 'react-native';
import { AppProvider } from '../shared/contexts/AppContext';

const Style_App = styled.View`
  flex-direction: row;
  flex: 1;
  ${({ theme }) => css`
    background-color: ${theme.colors.background};
  `}
`;

const Style_Route = styled.View`
  flex: 1;
  flex-direction: column;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
    gap: ${theme.spacing.m.px};
  `}
`;

library.add(fab, far, fas);
const zeroconf = new Zeroconf();

function App() {
  const [myHost, setMyHost] = useState<string>();
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    const serviceName = 'Share';
    let name: string | undefined;
    let cancelled = false;

    if (!cancelled) {
      zeroconf
        .publishService({
          type: 'http',
          protocol: 'tcp',
          name: serviceName,
          port: 8080,
          txt: {
            os: Platform.OS,
          },
        })
        .then(service => {
          name = service.name;
          console.debug(`Advertised as ${service.host} (${service.name})`);
          if (cancelled)
            zeroconf
              .unpublishService(service.name)
              .then(() => {
                console.debug(`Unpublished service ${name}`);
              })
              .catch(() => {});
          setMyHost(service.host);
        })
        .catch(error => console.warn(error));
    }

    return () => {
      cancelled = true;
        zeroconf.unpublishService(name || serviceName);
        console.debug(`Unpublished service ${name || serviceName}`);
      zeroconf.removeDeviceListeners();
    };
  }, []);

  return (
    <ThemeProvider theme={_theme}>
      <I18nextProvider i18n={i18n}>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <NavigationProvider
            defaultRoute={AppRoutes.HOME}
            routes={{
              [AppRoutes.HOME]: <Home myHost={myHost} />,
            }}
          >
            <AppContent />
          </NavigationProvider>
        </SafeAreaProvider>
      </I18nextProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const [appLayout, setAppLayout] =
    useState<LayoutChangeEvent['nativeEvent']['layout']>();
  const { Route } = useNavigation();

  return (
    <AppProvider appLayout={appLayout}>
      <Style_App onLayout={d => setAppLayout(d.nativeEvent.layout)}>
        <NavigationBar />
        <Style_Route>
          <Route />
        </Style_Route>
      </Style_App>
    </AppProvider>
  );
}

export default App;

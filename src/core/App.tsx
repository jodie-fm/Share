/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, useColorScheme } from 'react-native';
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
import Tasks from '../features/Tasks/Tasks';

const Style_App = styled.View`
  flex-direction: row;
  flex: 1;
  ${({ theme }) => css`
    background-color: ${theme.colors.background};
  `}
`;

const Style_Route = styled.View`
  flex: 1;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
    gap: ${theme.spacing.m.px};
  `}
`;

library.add(fab, far, fas);

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <ThemeProvider theme={_theme}>
      <I18nextProvider i18n={i18n}>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <NavigationProvider
            defaultRoute={AppRoutes.HOME}
            routes={{
              [AppRoutes.HOME]: <Home />,
              [AppRoutes.TASKS]: <Tasks />,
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
  const { Route } = useNavigation();
  //const safeAreaInsets = useSafeAreaInsets();

  return (
    <Style_App>
      <NavigationBar />
      <Style_Route>
        <Route />
      </Style_Route>
    </Style_App>
  );
}

export default App;

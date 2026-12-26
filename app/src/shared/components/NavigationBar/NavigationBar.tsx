import React, { useState } from 'react';
import styled, { css } from 'styled-components/native';
import Text from '../Text/Text';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import { useNavigation } from '../../contexts/NavigationContext';
import { AppRoutes } from '../../constants/AppRoutes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExtendedIconProp } from '../Icon/Icon';

const Style_NavigationBar = styled.View<{ $isCollapsed: boolean }>`
  border-right-width: 1px;
  ${({ theme, $isCollapsed }) => css`
    border-color: ${theme.colors.c01_10};
    background-color: ${theme.colors.c01_03};
    ${!$isCollapsed &&
    css`
      width: 25%;
      max-width: 300px;
      min-width: 200px;
    `}
  `}
`;

const Style_Branding = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px} ${theme.spacing.m.px};
  `}
`;

const Style_Navigation = styled.View`
  flex: 1;
`;

const Style_NavigationArea = styled.View`
  ${({ theme }) => css`
    padding: ${theme.spacing.m.px};
    gap: ${theme.spacing.xs.px};
  `}
`;

const Style_BottomNavigation = styled(Style_NavigationArea)`
  margin-top: auto;
`;

const Style_Seperator = styled.View<{ $isMtAuto?: boolean }>`
  height: 1px;
  ${({ theme, $isMtAuto }) => css`
    background-color: ${theme.colors.c01_10};
    /* margin: ${theme.spacing.xs.px} 0; */
    ${$isMtAuto &&
    css`
      margin-top: auto;
    `}
  `}
`;

const NavigationBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const { currentRouteName, navigate } = useNavigation();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const onClickRoute = (route: string) => {
    console.debug('Navigate to', route);
    navigate(route);
  };

  const routeButton = (
    route: string,
    icon: ExtendedIconProp,
    children: React.ReactNode,
  ) => (
    <Button
      icon={icon}
      type={currentRouteName === route ? 'primary' : 'transparent'}
      onPress={() => onClickRoute(route)}
      isFullWidth
    >
      {!isCollapsed && children}
    </Button>
  );

  return (
    <Style_NavigationBar
      $isCollapsed={isCollapsed}
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingBottom: insets.bottom,
      }}
    >
      <Style_Branding>
        {!isCollapsed && (
          <Text fontSize="xxl" color="c01_60" fontWeight={100}>
            {t('appName').toLowerCase()}
          </Text>
        )}
        <Button
          type="transparent"
          icon={isCollapsed ? 'sidebar-right' : 'sidebar-left'}
          onPress={() => setIsCollapsed(!isCollapsed)}
        />
      </Style_Branding>
      <Style_Seperator />
      <Style_Navigation>
        <Style_NavigationArea>
          {routeButton(AppRoutes.HOME, 'home', t('home'))}
        </Style_NavigationArea>
        <Style_BottomNavigation>
          {routeButton(AppRoutes.SETTINGS, 'cog', t('settings', 'Einstellungen'))}
        </Style_BottomNavigation>
      </Style_Navigation>
    </Style_NavigationBar>
  );
};

export default NavigationBar;

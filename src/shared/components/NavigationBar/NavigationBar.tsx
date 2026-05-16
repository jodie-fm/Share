import React, { useState } from 'react';
import styled, { css } from 'styled-components/native';
import Text from '../Text/Text';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import { useNavigation } from '../../contexts/NavigationContext';
import { AppRoutes } from '../../constants/AppRoutes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon, { ExtendedIconProp } from '../Icon/Icon';
import { View } from 'react-native';

const Style_NavigationBar = styled.View`
  flex: 0.25;
  max-width: 300px;
  min-width: 250px;
  border-right-width: 1px;
  ${({ theme }) => css`
    border-color: ${theme.colors.c01_10};
    background-color: ${theme.colors.c01_03};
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
  ${({ theme }) => css`
    padding: ${theme.spacing.m.px};
    gap: ${theme.spacing.xl.px};
  `}
`;

const Style_NavigationArea = styled.View`
  ${({ theme }) => css`
    gap: ${theme.spacing.xs.px};
  `}
`;

const Style_UploadCardContainer = styled.View`
  align-items: center;
  justify-content: center;
  margin-top: auto;
  ${({ theme }) => css`
    padding: ${theme.spacing.xl.px};
    gap: ${theme.spacing.s.px};
    border: 3px dashed ${theme.colors.c01_10};
    border-radius: ${theme.spacing.xs.px};
  `}
`;

const NavigationBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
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
      {children}
    </Button>
  );

  return (
    <Style_NavigationBar
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingBottom: insets.bottom,
      }}
    >
      <Style_Branding>
        <Text fontSize="xxl" color="c01_60" fontWeight={100}>
          {t('appName').toLowerCase()}
        </Text>
        <Button
          type="transparent"
          icon={isCollapsed ? 'sidebar-right' : 'sidebar-left'}
          onPress={() => setIsCollapsed(!isCollapsed)}
        />
      </Style_Branding>
      <Style_Navigation>
        <View style={{ flexDirection: 'row' }}>
          {routeButton(AppRoutes.HOME, ['far', 'home'], t('home'))}
        </View>
        <Style_NavigationArea>
          <Text color="c01_30" fontSize="xs">
            {t('workspace').toUpperCase()}
          </Text>
          {routeButton(AppRoutes.TASKS, 'tasks', t('tasks'))}
          {routeButton(AppRoutes.LISTS, 'list', t('lists'))}
          {routeButton(AppRoutes.FILES, ['far', 'file'], t('files'))}
        </Style_NavigationArea>
        <Style_UploadCardContainer>
          <Icon icon="cloud-upload" size="xl" color="c01" />
          <Text fontSize="s" fontWeight="bold" color="c01_60">
            {t('quickUpload')}
          </Text>
        </Style_UploadCardContainer>
      </Style_Navigation>
    </Style_NavigationBar>
  );
};

export default NavigationBar;

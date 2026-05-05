import React, { useState } from 'react';
import styled, { css } from 'styled-components/native';
import Text from '../Text/Text';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import { useNavigation } from '../../contexts/NavigationContext';
import { AppRoutes } from '../../constants/AppRoutes';
import InsetShadow from '../InsetShadow/InsetShadow';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Style_NavigationBar = styled.View`
  height: 100%;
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
  flex-direction: column;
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

const Style_SwitchContainer = styled.View`
  position: relative;
  flex-direction: row;
  overflow: hidden;
  ${({ theme }) => css`
    background-color: ${theme.colors.background};
    border-radius: ${theme.spacing.m.px};
    border-width: 1px;
    border-color: ${theme.colors.c01_10};
  `}
`;

const Style_SwitchContent = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  ${({ theme }) => css`
    padding: ${theme.spacing.xs.px};
    gap: ${theme.spacing.xs.px};
  `}
`;

const NavigationBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { currentRouteName } = useNavigation();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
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
        <Button
          type={currentRouteName === AppRoutes.HOME ? 'primary' : 'transparent'}
          icon={['far', 'home']}
          isFullWidth
        >
          {t('home')}
        </Button>
        <Style_NavigationArea>
          <Text color="c01_30" fontSize="xs">
            {t('areas').toUpperCase()}
          </Text>
          <Style_SwitchContainer>
            <InsetShadow top={false} isFullWidth>
              <Style_SwitchContent>
                <Button icon="globe" isFullWidth>
                  {t('shared')}
                </Button>
                <Button icon={['far', 'user']} type="transparent" isFullWidth>
                  {t('personal')}
                </Button>
              </Style_SwitchContent>
            </InsetShadow>
          </Style_SwitchContainer>
        </Style_NavigationArea>

        <Style_NavigationArea>
          <Text color="c01_30" fontSize="xs">
            {t('workspace').toUpperCase()}
          </Text>
          <Button icon="tasks" type="transparent" isFullWidth>
            {t('tasks')}
          </Button>
          <Button icon={['far', 'file']} type="transparent" isFullWidth>
            {t('files')}
          </Button>
        </Style_NavigationArea>
      </Style_Navigation>
    </Style_NavigationBar>
  );
};

export default NavigationBar;

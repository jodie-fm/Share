import RNInsetShadow, {
  InsetShadowProps,
} from '@wave909/react-native-inset-shadow';
import { PropsWithChildren } from 'react';
import { Platform } from 'react-native';
import styled, { css, toStyleSheet } from 'styled-components/native';

type StyleInsetShadowProps = {
  $isFullWidth: boolean;
};

const Style_InsetShadow = styled(RNInsetShadow).attrs<StyleInsetShadowProps>(
  ({ theme, top, bottom, $isFullWidth }) => {
    const offset = 2;
    return {
      shadowColor: theme.colors.c01,
      shadowRadius: 4,
      shadowOpacity: 0.15,
      shadowOffset: top ? offset : -offset,
      bottom,
      left: false,
      right: false,
      backgroundColor: 'transparent',
      containerStyle: toStyleSheet(css`
        ${$isFullWidth &&
        css`
          flex: 1;
        `}
        ${top &&
        css`
          inset: -1px;
        `}
      `),
    };
  },
)``;

const InsetShadow = ({
  children,
  top = true,
  isFullWidth = false,
}: PropsWithChildren<Pick<InsetShadowProps, 'top'>> & {
  isFullWidth?: boolean;
}) =>
  Platform.OS === 'windows' ? (
    <Style_InsetShadow top={top} bottom={!top} $isFullWidth={isFullWidth}>
      {children}
    </Style_InsetShadow>
  ) : (
    <>{children}</>
  );

export default InsetShadow;

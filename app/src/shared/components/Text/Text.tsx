import React, { PropsWithChildren } from 'react';
import styled, { css, DefaultTheme } from 'styled-components/native';

type TextProps = PropsWithChildren<{
  /** The color of the text */
  color?: keyof DefaultTheme['colors'];
  /** The font size of the text */
  fontSize: keyof DefaultTheme['fontSizes'];
  /** The line height of the text (in case the alignment needs adjustment) */
  lineHeight?: TextProps['fontSize'];
  fontWeight?: 'normal' | 'bold' | number;
}>;

type StyleTextProps = {
  $fontSize: TextProps['fontSize'];
  $lineHeight: TextProps['lineHeight'];
  $color: NonNullable<TextProps['color']>;
  $fontWeight: NonNullable<TextProps['fontWeight']>;
};

const Style_Text = styled.Text<StyleTextProps>`
  ${({ theme, $fontSize, $lineHeight, $color, $fontWeight }) => css`
    color: ${theme.colors[$color]};
    font-size: ${theme.fontSizes[$fontSize].px};
    line-height: ${theme.fontSizes[$lineHeight || $fontSize].px};
    font-weight: ${$fontWeight};
  `}
`;

const Text = ({
  children,
  lineHeight,
  fontSize = 's',
  fontWeight = 'normal',
  color = 'c01',
}: TextProps) => {
  return (
    <Style_Text
      $color={color}
      $fontSize={fontSize}
      $fontWeight={fontWeight}
      $lineHeight={lineHeight}
    >
      {children}
    </Style_Text>
  );
};

export default Text;

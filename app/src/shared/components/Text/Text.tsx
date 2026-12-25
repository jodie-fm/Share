import React, { PropsWithChildren } from 'react';
import styled, { css, DefaultTheme } from 'styled-components/native';

type TextProps = PropsWithChildren<{
  /** The color of the text */
  color?: keyof DefaultTheme['colors'];
  /** The text alignment */
  align?: 'left' | 'center' | 'right';
  /** The font size of the text */
  fontSize: keyof DefaultTheme['fontSizes'];
  /** The line height of the text (in case the alignment needs adjustment) */
  lineHeight?: TextProps['fontSize'];
  /** The text font weight */
  fontWeight?: 'normal' | 'bold' | number;
  /** Whether the text should be transformed to uppercase */
  isUppercase?: boolean;
  /** Whether the text should be displayed as a single line */
  isSingleLine?: boolean;
}>;

type StyleTextProps = {
  $fontSize: TextProps['fontSize'];
  $lineHeight: TextProps['lineHeight'];
  $color: NonNullable<TextProps['color']>;
  $fontWeight: NonNullable<TextProps['fontWeight']>;
  $isUppercase: NonNullable<TextProps['isUppercase']>;
  $align: NonNullable<TextProps['align']>;
};

const Style_Text = styled.Text<StyleTextProps>`
  ${({
    theme,
    $fontSize,
    $lineHeight,
    $color,
    $fontWeight,
    $isUppercase,
    $align,
  }) => css`
    color: ${theme.colors[$color]};
    font-size: ${theme.fontSizes[$fontSize].px};
    line-height: ${theme.fontSizes[$lineHeight || $fontSize].px};
    font-weight: ${$fontWeight};
    text-transform: ${$isUppercase ? 'uppercase' : 'none'};
    text-align: ${$align}; 
  `}
`;

const Text = ({
  children,
  lineHeight,
  fontSize = 's',
  fontWeight = 'normal',
  color = 'c01',
  isUppercase = false,
  isSingleLine = false,
  align = 'left',
}: TextProps) => {
  return (
    <Style_Text
      $color={color}
      $fontSize={fontSize}
      $fontWeight={fontWeight}
      $lineHeight={lineHeight}
      $isUppercase={isUppercase}
      $align={align}
      ellipsizeMode={isSingleLine ? 'tail' : undefined}
      numberOfLines={isSingleLine ? 1 : undefined}
    >
      {children}
    </Style_Text>
  );
};

export default Text;

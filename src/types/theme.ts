/**
 * Theme Configuration Types
 * Defines the structure for the design system
 */

export interface ColorPalette {
  primary: ColorScale;
  neutral: ColorScale;
  navy: {
    800: string;
    900: string;
  };
  accent: {
    blue: string;
    yellow: string;
    red: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}

export interface ColorScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface TypographySystem {
  fontFamilies: {
    heading: string;
    body: string;
    mono: string;
  };
  fontSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
    '6xl': string;
  };
  fontWeights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

export interface AnimationConfig {
  durations: {
    fast: number;
    normal: number;
    slow: number;
  };
  easings: {
    easeIn: string;
    easeOut: string;
    easeInOut: string;
  };
}

export interface Breakpoints {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}

export interface ThemeConfig {
  colors: ColorPalette;
  typography: TypographySystem;
  breakpoints: Breakpoints;
  animations: AnimationConfig;
}

/**
 * ACG Cosmos 主题配色方案
 * Anime-themed color palette with light/dark mode support
 */

export const theme = {
  light: {
    name: 'Light',
    colors: {
      // Primary colors
      primary: '#FFB7C5',      // 樱花粉 - Sakura Pink
      secondary: '#89CFF0',    // 天空蓝 - Sky Blue

      // Background colors
      bg: '#FFF5F7',           // 淡粉白 - Light Pink White
      card: '#FFFFFF',         // 纯白卡片

      // Text colors
      text: '#4A4A4A',         // 主文字
      textSecondary: '#7A7A7A', // 次要文字

      // Border & Shadow
      border: '#FFE4E8',       // 淡粉边框
      shadowCard: '0 4px 20px rgba(255, 183, 197, 0.15)',

      // Accent
      accent: '#FF9EAF',       // 强调色
      success: '#90EE90',      // 成功
      warning: '#FFD700',      // 警告
      error: '#FF6B6B',        // 错误
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      // Primary colors
      primary: '#FFB7C5',      // 樱花粉 - Sakura Pink
      secondary: '#7EC8E3',    // 深海蓝 - Deep Sea Blue

      // Background colors
      bg: '#1A1A2E',           // 深紫蓝 - Deep Purple Blue
      card: '#252542',         // 卡片深色

      // Text colors
      text: '#E8E8E8',         // 主文字
      textSecondary: '#A0A0A0', // 次要文字

      // Border & Shadow
      border: '#3D3D5C',       // 深色边框
      shadowCard: '0 4px 20px rgba(0, 0, 0, 0.3)',

      // Accent
      accent: '#FFB7C5',       // 强调色
      success: '#98FB98',      // 成功
      warning: '#FFD700',      // 警告
      error: '#FF6B6B',        // 错误
    }
  }
}

// CSS 变量导出（用于动态注入）
export const cssVariables = {
  light: `
    --color-primary: #FFB7C5;
    --color-secondary: #89CFF0;
    --color-bg: #FFF5F7;
    --color-card: #FFFFFF;
    --color-text: #4A4A4A;
    --color-text-secondary: #7A7A7A;
    --color-border: #FFE4E8;
    --shadow-card: 0 4px 20px rgba(255, 183, 197, 0.15);
  `,
  dark: `
    --color-primary: #FFB7C5;
    --color-secondary: #7EC8E3;
    --color-bg: #1A1A2E;
    --color-card: #252542;
    --color-text: #E8E8E8;
    --color-text-secondary: #A0A0A0;
    --color-border: #3D3D5C;
    --shadow-card: 0 4px 20px rgba(0, 0, 0, 0.3);
  `
}

// 渐变方案
export const gradients = {
  primary: 'linear-gradient(135deg, #FFB7C5, #89CFF0)',
  secondary: 'linear-gradient(135deg, #89CFF0, #FFB7C5)',
  warm: 'linear-gradient(135deg, #FFB7C5, #FFC0CB)',
  cool: 'linear-gradient(135deg, #89CFF0, #B0E0E6)',
  dark: 'linear-gradient(135deg, #1A1A2E, #252542)',
  sunset: 'linear-gradient(135deg, #FFB7C5, #FFD700)',
  aurora: 'linear-gradient(135deg, #FFB7C5, #89CFF0, #B0E0E6)',
}

// 字体配置
export const fonts = {
  heading: "'M PLUS Rounded 1c', 'Nunito', sans-serif",
  body: "'Noto Sans SC', 'Quicksand', sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
}

// 间距系统 (8px base)
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
  xxxl: '64px',
}

// 圆角系统
export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
}

// 动画配置
export const animations = {
  fast: '0.15s ease',
  normal: '0.3s ease',
  slow: '0.5s ease',
  bounce: '0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
}

// 阴影配置
export const shadows = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.08)',
  md: '0 4px 16px rgba(0, 0, 0, 0.1)',
  lg: '0 8px 32px rgba(0, 0, 0, 0.15)',
  glow: '0 0 20px rgba(255, 183, 197, 0.4)',
  glowStrong: '0 0 40px rgba(255, 183, 197, 0.6)',
}

// 响应式断点
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  xxl: '1536px',
}

// 断点 mixin (CSS)
export const mediaQueries = {
  sm: '@media (min-width: 640px)',
  md: '@media (min-width: 768px)',
  lg: '@media (min-width: 1024px)',
  xl: '@media (min-width: 1280px)',
  xxl: '@media (min-width: 1536px)',
}

// 导出默认配置
export default {
  theme,
  cssVariables,
  gradients,
  fonts,
  spacing,
  borderRadius,
  animations,
  shadows,
  breakpoints,
  mediaQueries,
}
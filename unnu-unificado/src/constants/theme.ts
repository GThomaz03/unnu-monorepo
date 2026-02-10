// ============================================
// THEME - Constantes de tema e estilo
// ============================================

export const COLORS = {
  primary: {
    DEFAULT: '#C9E567', // Base Lime
    light: '#DDEFA0',   // Light Lime
    dark: '#B5DB2E',    // Rich Lime
  },
  secondary: {
    DEFAULT: '#503A88', // Deep Purple
    light: '#6046A3',   // Light Purple
    dark: '#402E6D',    // Dark Purple
  },
  dark: '#0e0e0e',
  surface: '#ffffff',
  background: '#f6f6f6',
  gray: {
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
  }
} as const;

export const BREAKPOINTS = {
  mobile: '640px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
} as const;

export const LAYOUT = {
  maxWidth: '28rem', // 448px - max-w-md
  navHeight: '80px',
  navHeightMobile: '80px',
} as const;


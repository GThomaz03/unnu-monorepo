// ============================================
// DESIGN SYSTEM - Tokens de design centralizados
// ============================================

/**
 * Sistema de Design Unnu
 * 
 * Este arquivo contém todos os tokens de design que devem ser
 * usados consistentemente em toda a aplicação.
 */

// ============================================
// CORES
// ============================================

export const colors = {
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
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  success: {
    DEFAULT: '#10b981',
    light: '#d1fae5',
    dark: '#059669',
  },
  warning: {
    DEFAULT: '#f59e0b',
    light: '#fef3c7',
    dark: '#d97706',
  },
  error: {
    DEFAULT: '#ef4444',
    light: '#fee2e2',
    dark: '#dc2626',
  },
  info: {
    DEFAULT: '#3b82f6',
    light: '#dbeafe',
    dark: '#2563eb',
  },
} as const;

// ============================================
// TIPOGRAFIA
// ============================================

export const typography = {
  fontFamily: {
    sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    mono: ['Monaco', 'Menlo', 'monospace'],
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
} as const;

// ============================================
// ESPAÇAMENTO
// ============================================

export const spacing = {
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
  24: '6rem',    // 96px
} as const;

// ============================================
// BORDAS
// ============================================

export const borderRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  DEFAULT: '0.25rem', // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
} as const;

// ============================================
// SOMBRAS
// ============================================

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  none: 'none',
} as const;

// ============================================
// BREAKPOINTS
// ============================================

export const breakpoints = {
  xs: '320px',   // iPhone SE
  sm: '375px',   // iPhone 12/13/14
  md: '414px',   // iPhone 14 Pro Max
  lg: '428px',   // iPhone 14 Plus
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
  '2xl': '1920px',
} as const;

// ============================================
// LAYOUT
// ============================================

export const layout = {
  maxWidth: {
    mobile: '28rem',  // 448px
    tablet: '48rem',  // 768px
    desktop: '80rem', // 1280px
  },
  navHeight: {
    mobile: '80px',
    desktop: '64px',
  },
  touchTarget: {
    min: '44px', // Apple HIG / Material Design
    recommended: '48px',
  },
} as const;

// ============================================
// ANIMAÇÕES
// ============================================

export const animations = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// ============================================
// Z-INDEX
// ============================================

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  nav: 50,
} as const;

// ============================================
// HELPERS
// ============================================

/**
 * Retorna classes Tailwind para um componente baseado no design system
 */
export const getComponentClasses = {
  button: {
    base: 'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    size: {
      sm: 'h-10 px-4 text-sm',
      md: 'h-12 px-6 text-base',
      lg: 'h-14 px-8 text-lg',
    },
    variant: {
      primary: 'bg-primary text-dark hover:bg-primary-dark focus:ring-primary',
      secondary: 'bg-secondary text-white hover:bg-secondary-light focus:ring-secondary',
      outline: 'border-2 border-gray-200 bg-transparent text-dark hover:bg-gray-50',
      ghost: 'bg-transparent text-gray-600 hover:bg-gray-100',
    },
  },
  input: {
    base: 'w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors',
    withIcon: 'pl-11',
  },
  card: {
    base: 'bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden',
    interactive: 'cursor-pointer active:scale-[0.98] transition-transform',
  },
} as const;

// ============================================
// EXPORT DEFAULT
// ============================================

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  breakpoints,
  layout,
  animations,
  zIndex,
  getComponentClasses,
};


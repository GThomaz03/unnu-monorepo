// ============================================
// THEMES - Sistema de temas para White Label
// ============================================

import { colors as defaultColors } from './design-system';

/**
 * Interface para definição de tema
 */
export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
    secondary: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
    dark: string;
    surface: string;
    background: string;
    gray: {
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
    };
    success: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
    warning: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
    error: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
    info: {
      DEFAULT: string;
      light: string;
      dark: string;
    };
  };
  branding: {
    logo?: string;
    name: string;
    favicon?: string;
  };
  customizations?: {
    borderRadius?: {
      sm: string;
      DEFAULT: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      full: string;
    };
    fontFamily?: {
      sans: string[];
    };
  };
}

/**
 * Tema padrão Unnu
 */
export const defaultTheme: Theme = {
  id: 'unnu-default',
  name: 'Unnu Default',
  colors: defaultColors,
  branding: {
    name: 'Unnu',
    logo: '/logo.svg',
    favicon: '/favicon.ico',
  },
};

/**
 * Temas pré-configurados
 */
export const themes: Record<string, Theme> = {
  'unnu-default': defaultTheme,
  
  // Exemplo: Tema corporativo azul
  'corporate-blue': {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    colors: {
      primary: {
        DEFAULT: '#3B82F6', // Blue
        light: '#93C5FD',
        dark: '#2563EB',
      },
      secondary: {
        DEFAULT: '#1E40AF', // Dark Blue
        light: '#3B82F6',
        dark: '#1E3A8A',
      },
      dark: '#0F172A',
      surface: '#FFFFFF',
      background: '#F8FAFC',
      gray: defaultColors.gray,
      success: defaultColors.success,
      warning: defaultColors.warning,
      error: defaultColors.error,
      info: defaultColors.info,
    },
    branding: {
      name: 'Corporate',
      logo: '/logo-corporate.svg',
      favicon: '/favicon-corporate.ico',
    },
  },
  
  // Exemplo: Tema verde corporativo
  'corporate-green': {
    id: 'corporate-green',
    name: 'Corporate Green',
    colors: {
      primary: {
        DEFAULT: '#10B981', // Green
        light: '#6EE7B7',
        dark: '#059669',
      },
      secondary: {
        DEFAULT: '#047857', // Dark Green
        light: '#10B981',
        dark: '#065F46',
      },
      dark: '#064E3B',
      surface: '#FFFFFF',
      background: '#F0FDF4',
      gray: defaultColors.gray,
      success: defaultColors.success,
      warning: defaultColors.warning,
      error: defaultColors.error,
      info: defaultColors.info,
    },
    branding: {
      name: 'EcoCorp',
      logo: '/logo-eco.svg',
      favicon: '/favicon-eco.ico',
    },
  },
};

/**
 * Função para criar tema customizado
 */
export const createCustomTheme = (
  id: string,
  name: string,
  primaryColor: string,
  secondaryColor: string,
  branding?: Partial<Theme['branding']>
): Theme => {
  // Helper para gerar variações de cor
  const lighten = (color: string, amount: number): string => {
    // Implementação simplificada - em produção usar biblioteca como 'color'
    return color; // Placeholder
  };
  
  const darken = (color: string, amount: number): string => {
    // Implementação simplificada - em produção usar biblioteca como 'color'
    return color; // Placeholder
  };

  return {
    id,
    name,
    colors: {
      primary: {
        DEFAULT: primaryColor,
        light: lighten(primaryColor, 20),
        dark: darken(primaryColor, 20),
      },
      secondary: {
        DEFAULT: secondaryColor,
        light: lighten(secondaryColor, 20),
        dark: darken(secondaryColor, 20),
      },
      dark: '#0e0e0e',
      surface: '#ffffff',
      background: '#f6f6f6',
      gray: defaultColors.gray,
      success: defaultColors.success,
      warning: defaultColors.warning,
      error: defaultColors.error,
      info: defaultColors.info,
    },
    branding: {
      name: branding?.name || name,
      logo: branding?.logo,
      favicon: branding?.favicon,
    },
  };
};

/**
 * Função para obter tema por ID
 */
export const getTheme = (themeId: string): Theme => {
  return themes[themeId] || defaultTheme;
};

/**
 * Função para aplicar tema ao DOM (CSS Variables)
 */
export const applyTheme = (theme: Theme): void => {
  const root = document.documentElement;
  
  // Aplicar cores como CSS variables
  root.style.setProperty('--color-primary', theme.colors.primary.DEFAULT);
  root.style.setProperty('--color-primary-light', theme.colors.primary.light);
  root.style.setProperty('--color-primary-dark', theme.colors.primary.dark);
  
  root.style.setProperty('--color-secondary', theme.colors.secondary.DEFAULT);
  root.style.setProperty('--color-secondary-light', theme.colors.secondary.light);
  root.style.setProperty('--color-secondary-dark', theme.colors.secondary.dark);
  
  root.style.setProperty('--color-dark', theme.colors.dark);
  root.style.setProperty('--color-surface', theme.colors.surface);
  root.style.setProperty('--color-background', theme.colors.background);
  
  // Aplicar branding
  if (theme.branding.logo) {
    root.style.setProperty('--brand-logo', `url(${theme.branding.logo})`);
  }
  
  // Atualizar título da página
  document.title = theme.branding.name;
  
  // Atualizar favicon
  if (theme.branding.favicon) {
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (link) {
      link.href = theme.branding.favicon;
    }
  }
};

/**
 * Função para obter tema atual do storage
 */
export const getStoredTheme = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('unnu_theme_id');
};

/**
 * Função para salvar tema no storage
 */
export const saveTheme = (themeId: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('unnu_theme_id', themeId);
};

/**
 * Função para inicializar tema na aplicação
 */
export const initializeTheme = (themeId?: string): Theme => {
  const storedThemeId = themeId || getStoredTheme() || 'unnu-default';
  const theme = getTheme(storedThemeId);
  applyTheme(theme);
  if (!themeId) {
    saveTheme(storedThemeId);
  }
  return theme;
};


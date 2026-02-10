// ============================================
// ThemeProvider - Provider de tema para a aplicação
// ============================================

import React, { createContext, useContext, ReactNode } from 'react';
import { useTheme } from '../hooks/useTheme';
import { Theme } from '../styles/themes';

interface ThemeContextType {
  theme: Theme;
  themeId: string;
  setTheme: (themeId: string) => void;
  availableThemes: Array<{ id: string; name: string }>;
  isActiveTheme: (themeId: string) => boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialThemeId?: string;
}

/**
 * Provider de tema para toda a aplicação
 * 
 * @example
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ 
  children, 
  initialThemeId 
}) => {
  const themeHook = useTheme();

  // Aplicar tema inicial se fornecido
  React.useEffect(() => {
    if (initialThemeId && initialThemeId !== themeHook.themeId) {
      themeHook.setTheme(initialThemeId);
    }
  }, [initialThemeId]);

  return (
    <ThemeContext.Provider value={themeHook}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook para usar o tema no contexto
 * 
 * @example
 * const { theme, setTheme } = useThemeContext();
 */
export const useThemeContext = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within ThemeProvider');
  }
  return context;
};


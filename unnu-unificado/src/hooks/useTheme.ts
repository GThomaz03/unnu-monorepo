// ============================================
// useTheme - Hook para gerenciar temas
// ============================================

import { useState, useEffect, useCallback } from 'react';
import { Theme, getTheme, applyTheme, saveTheme, getStoredTheme, initializeTheme } from '../styles/themes';

/**
 * Hook para gerenciar tema da aplicação
 * 
 * @example
 * const { theme, setTheme, availableThemes } = useTheme();
 */
export const useTheme = () => {
  const [currentThemeId, setCurrentThemeId] = useState<string>(() => {
    return getStoredTheme() || 'unnu-default';
  });
  
  const [theme, setThemeState] = useState<Theme>(() => {
    return getTheme(currentThemeId);
  });

  // Inicializar tema na montagem
  useEffect(() => {
    initializeTheme(currentThemeId);
  }, []);

  /**
   * Muda o tema da aplicação
   */
  const setTheme = useCallback((themeId: string) => {
    const newTheme = getTheme(themeId);
    applyTheme(newTheme);
    saveTheme(themeId);
    setCurrentThemeId(themeId);
    setThemeState(newTheme);
  }, []);

  /**
   * Lista de temas disponíveis
   */
  const availableThemes = [
    { id: 'unnu-default', name: 'Unnu Default' },
    { id: 'corporate-blue', name: 'Corporate Blue' },
    { id: 'corporate-green', name: 'Corporate Green' },
  ];

  /**
   * Verifica se um tema está ativo
   */
  const isActiveTheme = useCallback((themeId: string) => {
    return currentThemeId === themeId;
  }, [currentThemeId]);

  return {
    theme,
    themeId: currentThemeId,
    setTheme,
    availableThemes,
    isActiveTheme,
  };
};


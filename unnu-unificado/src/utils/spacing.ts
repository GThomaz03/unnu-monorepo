// ============================================
// SPACING - Utilitários de espaçamento padronizados
// ============================================

/**
 * Sistema de espaçamento baseado em 4px
 * 
 * Use estas constantes para garantir consistência
 * em toda a aplicação.
 */
export const SPACING = {
  /** 4px - Espaçamento mínimo */
  xs: '1',
  /** 8px - Espaçamento pequeno */
  sm: '2',
  /** 12px - Espaçamento médio-pequeno */
  md: '3',
  /** 16px - Espaçamento padrão */
  base: '4',
  /** 20px - Espaçamento médio */
  lg: '5',
  /** 24px - Espaçamento grande */
  xl: '6',
  /** 32px - Espaçamento extra grande */
  '2xl': '8',
  /** 40px - Espaçamento muito grande */
  '3xl': '10',
  /** 48px - Espaçamento máximo */
  '4xl': '12',
} as const;

/**
 * Helper para gerar classes de padding
 * 
 * @example
 * getPadding('base') // 'p-4'
 * getPadding('base', 'xl') // 'px-4 py-6'
 */
export const getPadding = (
  vertical: keyof typeof SPACING = 'base',
  horizontal?: keyof typeof SPACING
): string => {
  if (horizontal) {
    return `px-${SPACING[horizontal]} py-${SPACING[vertical]}`;
  }
  return `p-${SPACING[vertical]}`;
};

/**
 * Helper para gerar classes de margin
 * 
 * @example
 * getMargin('xl') // 'm-6'
 * getMargin('base', 'xl') // 'mx-4 my-6'
 */
export const getMargin = (
  vertical: keyof typeof SPACING = 'base',
  horizontal?: keyof typeof SPACING
): string => {
  if (horizontal) {
    return `mx-${SPACING[horizontal]} my-${SPACING[vertical]}`;
  }
  return `m-${SPACING[vertical]}`;
};

/**
 * Helper para gerar classes de gap
 * 
 * @example
 * getGap('base') // 'gap-4'
 */
export const getGap = (size: keyof typeof SPACING = 'base'): string => {
  return `gap-${SPACING[size]}`;
};


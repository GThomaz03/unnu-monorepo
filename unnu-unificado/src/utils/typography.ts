// ============================================
// TYPOGRAPHY - Utilitários de tipografia padronizados
// ============================================

/**
 * Escala tipográfica padronizada
 * 
 * Use estas constantes ao invés de valores arbitrários
 * como text-[10px] ou text-[9px]
 */
export const FONT_SIZE = {
  /** 12px - Texto muito pequeno (labels, badges) */
  xs: 'xs',
  /** 14px - Texto pequeno (descrições, metadados) */
  sm: 'sm',
  /** 16px - Texto padrão (corpo) */
  base: 'base',
  /** 18px - Texto médio (subtítulos) */
  lg: 'lg',
  /** 20px - Texto grande (títulos pequenos) */
  xl: 'xl',
  /** 24px - Título médio */
  '2xl': '2xl',
  /** 30px - Título grande */
  '3xl': '3xl',
  /** 36px - Título extra grande */
  '4xl': '4xl',
} as const;

/**
 * Pesos de fonte padronizados
 */
export const FONT_WEIGHT = {
  light: 'font-light',      // 300
  normal: 'font-normal',     // 400
  medium: 'font-medium',     // 500
  semibold: 'font-semibold', // 600
  bold: 'font-bold',         // 700
  extrabold: 'font-extrabold', // 800
  black: 'font-black',       // 900
} as const;

/**
 * Line heights padronizados
 */
export const LINE_HEIGHT = {
  tight: 'leading-tight',    // 1.25
  snug: 'leading-snug',      // 1.375
  normal: 'leading-normal',  // 1.5
  relaxed: 'leading-relaxed', // 1.625
  loose: 'leading-loose',    // 2
} as const;

/**
 * Helper para gerar classes de texto completas
 * 
 * @example
 * getTextClasses('sm', 'semibold', 'normal') 
 * // 'text-sm font-semibold leading-normal'
 */
export const getTextClasses = (
  size: keyof typeof FONT_SIZE = 'base',
  weight?: keyof typeof FONT_WEIGHT,
  lineHeight?: keyof typeof LINE_HEIGHT
): string => {
  const classes = [`text-${FONT_SIZE[size]}`];
  
  if (weight) {
    classes.push(FONT_WEIGHT[weight]);
  }
  
  if (lineHeight) {
    classes.push(LINE_HEIGHT[lineHeight]);
  }
  
  return classes.join(' ');
};

/**
 * Mapeamento de tamanhos antigos para novos
 * 
 * Use para migração gradual
 */
export const SIZE_MIGRATION = {
  'text-[8px]': 'text-xs',   // 8px -> 12px (melhor legibilidade)
  'text-[9px]': 'text-xs',    // 9px -> 12px
  'text-[10px]': 'text-xs',   // 10px -> 12px
  'text-[11px]': 'text-xs',   // 11px -> 12px
  'text-[13px]': 'text-sm',   // 13px -> 14px
  'text-[15px]': 'text-base', // 15px -> 16px
} as const;


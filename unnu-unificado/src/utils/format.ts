// ============================================
// FORMAT - Funções de formatação
// ============================================

/**
 * Formata valores monetários
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

/**
 * Formata datas
 */
export const formatDate = (date: string): string => {
  // Implementar formatação de data conforme necessário
  return date;
};

/**
 * Formata horários
 */
export const formatTime = (time: string): string => {
  return time;
};

/**
 * Trunca texto com ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Capitaliza primeira letra
 */
export const capitalize = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};


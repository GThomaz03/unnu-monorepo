// ============================================
// LOADING - Componente de loading padronizado
// ============================================

import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
  /** Tamanho do spinner */
  size?: 'sm' | 'md' | 'lg';
  /** Texto opcional abaixo do spinner */
  text?: string;
  /** Cor do spinner */
  color?: 'primary' | 'secondary' | 'gray';
  /** Full screen overlay */
  fullScreen?: boolean;
  /** Inline loading (sem overlay) */
  inline?: boolean;
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 32,
};

const colorMap = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  gray: 'text-gray-400',
};

/**
 * Componente de loading padronizado
 * 
 * @example
 * <Loading />
 * <Loading size="lg" text="Carregando..." />
 * <Loading fullScreen />
 */
export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  text,
  color = 'primary',
  fullScreen = false,
  inline = false,
}) => {
  const spinner = (
    <div className={`flex flex-col items-center justify-center ${inline ? '' : 'py-12'}`}>
      <Loader2 
        size={sizeMap[size]} 
        className={`animate-spin ${colorMap[color]}`}
      />
      {text && (
        <p className={`mt-4 text-${size === 'sm' ? 'xs' : 'sm'} text-gray-500 font-medium`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return spinner;
};

/**
 * Loading inline simples (apenas spinner)
 */
export const LoadingSpinner: React.FC<{ 
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'gray';
}> = ({ size = 'md', color = 'primary' }) => (
  <Loader2 
    size={sizeMap[size]} 
    className={`animate-spin ${colorMap[color]}`}
  />
);

/**
 * Skeleton loader para conteúdo
 */
export const Skeleton: React.FC<{
  width?: string;
  height?: string;
  className?: string;
}> = ({ width = 'w-full', height = 'h-4', className = '' }) => (
  <div 
    className={`${width} ${height} bg-gray-200 rounded-lg animate-pulse ${className}`}
    aria-label="Carregando..."
  />
);


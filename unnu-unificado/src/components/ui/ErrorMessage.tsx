// ============================================
// ERROR MESSAGE - Componente de erro padronizado
// ============================================

import React from 'react';
import { AlertCircle, X } from 'lucide-react';

interface ErrorMessageProps {
  /** Mensagem de erro */
  message: string;
  /** Título opcional */
  title?: string;
  /** Callback para fechar */
  onClose?: () => void;
  /** Variante do erro */
  variant?: 'default' | 'inline' | 'banner';
  /** Tamanho */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Componente de mensagem de erro padronizado
 * 
 * @example
 * <ErrorMessage message="Erro ao carregar dados" />
 * <ErrorMessage message="Erro" title="Ops!" variant="banner" onClose={() => {}} />
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  title,
  onClose,
  variant = 'default',
  size = 'md',
}) => {
  const baseClasses = 'flex items-start gap-3 text-error bg-error-light border border-error/20 rounded-xl';
  
  const sizeClasses = {
    sm: 'p-3 text-xs',
    md: 'p-4 text-sm',
    lg: 'p-6 text-base',
  };

  const content = (
    <>
      <AlertCircle 
        size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} 
        className="text-error shrink-0 mt-0.5"
      />
      <div className="flex-1">
        {title && (
          <h4 className={`font-bold text-error mb-1 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
            {title}
          </h4>
        )}
        <p className={`text-error ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
          {message}
        </p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-error/60 hover:text-error transition-colors shrink-0"
          aria-label="Fechar"
        >
          <X size={size === 'sm' ? 16 : 20} />
        </button>
      )}
    </>
  );

  if (variant === 'banner') {
    return (
      <div className={`${baseClasses} ${sizeClasses[size]} sticky top-0 z-40 shadow-md`}>
        {content}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`${baseClasses} ${sizeClasses[size]}`}>
        {content}
      </div>
    );
  }

  // Default: Card style
  return (
    <div className={`${baseClasses} ${sizeClasses[size]} shadow-sm`}>
      {content}
    </div>
  );
};

/**
 * Empty state padronizado
 */
export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
    {icon && <div className="mb-4 text-gray-300">{icon}</div>}
    <h3 className="text-lg font-bold text-gray-600 mb-2">{title}</h3>
    {description && (
      <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
    )}
    {action && <div>{action}</div>}
  </div>
);


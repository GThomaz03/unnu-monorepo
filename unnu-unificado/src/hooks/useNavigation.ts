// ============================================
// useNavigation - Hook para navegação
// ============================================

import { useCallback } from 'react';
import { ViewState } from '../types';

interface UseNavigationProps {
    setView: (view: ViewState) => void;
}

export const useNavigation = ({ setView }: UseNavigationProps) => {
    const navigateTo = useCallback((view: ViewState) => {
        setView(view);
    }, [setView]);

    const goBack = useCallback((fallbackView: ViewState) => {
        // Em uma implementação real, usaríamos history API
        setView(fallbackView);
    }, [setView]);

    return {
        navigateTo,
        goBack,
    };
};


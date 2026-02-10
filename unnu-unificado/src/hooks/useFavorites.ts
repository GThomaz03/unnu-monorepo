// ============================================
// useFavorites - Hook para gerenciar favoritos
// ============================================

import { useCallback } from 'react';
import { Role } from '../types';

interface UseFavoritesProps {
  favoriteIds: string[];
  setFavoriteIds: (ids: string[]) => void;
  role: Role;
}

export const useFavorites = ({ favoriteIds, setFavoriteIds, role }: UseFavoritesProps) => {
  const toggleFavorite = useCallback((id: string) => {
    if (role === 'guest') return false;
    
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter(fid => fid !== id));
      return false;
    } else {
      setFavoriteIds([...favoriteIds, id]);
      return true;
    }
  }, [favoriteIds, setFavoriteIds, role]);

  const isFavorite = useCallback((id: string) => {
    return favoriteIds.includes(id);
  }, [favoriteIds]);

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, [setFavoriteIds]);

  return {
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoriteIds,
  };
};


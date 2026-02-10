// ============================================
// useAuth - Hook para autenticação
// ============================================

import { useCallback } from 'react';
import { Role, ViewState } from '../types';

interface UseAuthProps {
  role: Role;
  setRole: (role: Role) => void;
  setView: (view: ViewState) => void;
  setHasOrganizerProfile: (has: boolean) => void;
}

export const useAuth = ({ role, setRole, setView, setHasOrganizerProfile }: UseAuthProps) => {
  const login = useCallback((r: Role) => {
    setRole(r);
    if (r === 'organizer') {
      setHasOrganizerProfile(true);
      setView('organizer_dashboard');
    } else {
      setView('attendee_home');
    }
  }, [setRole, setView, setHasOrganizerProfile]);

  const logout = useCallback(() => {
    setRole('guest');
    setView('auth');
  }, [setRole, setView]);

  const switchRole = useCallback((targetRole: Role, hasOrganizerProfile: boolean) => {
    if (targetRole === 'organizer') {
      if (hasOrganizerProfile) {
        setRole('organizer');
        setView('organizer_dashboard');
      } else {
        setView('organizer_profile_edit');
      }
    } else {
      setRole('guest');
      setView('attendee_home');
    }
  }, [setRole, setView]);

  const isAuthenticated = role !== 'guest';
  const isOrganizer = role === 'organizer';
  const isAttendee = role === 'attendee';

  return {
    login,
    logout,
    switchRole,
    isAuthenticated,
    isOrganizer,
    isAttendee,
    role,
  };
};


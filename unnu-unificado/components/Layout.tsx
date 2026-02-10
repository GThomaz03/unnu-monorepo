import React from 'react';
import { ViewState, Role } from '../types';
import { Home, Ticket, Users, User, Heart, LayoutDashboard, Calendar, ScanLine, DollarSign } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  role: Role;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const NavItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
  activeColorClass: string;
}> = ({ icon, label, isActive, onClick, activeColorClass }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] space-y-1 transition-colors touch-manipulation ${isActive ? `${activeColorClass} font-black` : 'text-gray-400 hover:text-gray-600 active:opacity-70'}`}
    aria-label={label}
  >
    <div className={`transition-transform duration-200 ${isActive ? '-translate-y-1' : ''}`}>
      {icon}
    </div>
    <span className={`text-xs font-bold ${isActive ? 'opacity-100' : 'opacity-0'} transition-opacity absolute bottom-2`}>
      {label}
    </span>
  </button>
);

export const AppLayout: React.FC<LayoutProps> = ({ children, role, currentView, onChangeView }) => {
  const hideNav = [
    'splash', 
    'auth', 
    'register',
    'event_details', 
    'attendee_ticket_qrcode',
    'attendee_post_event',
    'attendee_checkout',
    'attendee_purchase_success',
    'attendee_chat',
    'organizer_scanner',
    'organizer_create_guided',
  ].includes(currentView);

  // Define a cor ativa baseada no perfil: Roxo para Organizador, Verde Unnu (Dark) para Participante/Visitante
  const activeColorClass = role === 'organizer' ? 'text-secondary' : 'text-primary-dark';

  return (
    <div className="min-h-screen w-full bg-gray-100 flex justify-center safe-area-inset overflow-x-hidden">
      <div className="w-full max-w-md bg-background min-h-screen relative shadow-2xl overflow-hidden flex flex-col mx-auto">
        <main className={`flex-1 overflow-y-auto no-scrollbar scroll-smooth ${!hideNav ? 'pb-[90px] pb-safe' : ''}`}>
          {children}
        </main>

        {!hideNav && (
          <nav className="h-[80px] bg-white/95 backdrop-blur-md border-t border-gray-100 flex items-center justify-around px-2 pb-2 pb-safe fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 rounded-t-2xl shadow-[0_-5px_20px_rgba(0,0,0,0.03)] safe-area-inset-bottom">
            {role === 'organizer' ? (
              <>
                <NavItem 
                  icon={<LayoutDashboard size={24} />} 
                  label="Dash" 
                  isActive={currentView === 'organizer_dashboard'} 
                  onClick={() => onChangeView('organizer_dashboard')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<Calendar size={24} />} 
                  label="Eventos" 
                  isActive={currentView === 'organizer_events' || currentView === 'organizer_event_detail'} 
                  onClick={() => onChangeView('organizer_events')} 
                  activeColorClass={activeColorClass}
                />
                <div className="relative -top-6">
                    <button 
                        onClick={() => onChangeView('organizer_scanner')}
                        className="w-14 h-14 min-w-[56px] min-h-[56px] bg-secondary rounded-full flex items-center justify-center text-white shadow-lg shadow-secondary/40 active:scale-95 transition-transform touch-manipulation"
                        aria-label="Scanner"
                    >
                        <ScanLine size={24} />
                    </button>
                </div>
                <NavItem 
                  icon={<DollarSign size={24} />} 
                  label="Finanças" 
                  isActive={currentView === 'organizer_finance'} 
                  onClick={() => onChangeView('organizer_finance')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<User size={24} />} 
                  label="Perfil" 
                  isActive={currentView === 'organizer_profile' || currentView === 'organizer_profile_edit'} 
                  onClick={() => onChangeView('organizer_profile')} 
                  activeColorClass={activeColorClass}
                />
              </>
            ) : (
              <>
                <NavItem 
                  icon={<Home size={24} />} 
                  label="Início" 
                  isActive={currentView === 'attendee_home'} 
                  onClick={() => onChangeView('attendee_home')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<Heart size={24} />} 
                  label="Favoritos" 
                  isActive={currentView === 'attendee_profile_favorites'} 
                  onClick={() => onChangeView('attendee_profile_favorites')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<Ticket size={24} />} 
                  label="Carteira" 
                  isActive={currentView === 'attendee_wallet' || currentView === 'attendee_ticket_dashboard'} 
                  onClick={() => onChangeView('attendee_wallet')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<Users size={24} />} 
                  label="Network" 
                  isActive={['attendee_networking_menu', 'attendee_networking_event_list', 'attendee_networking_setup', 'attendee_networking_discovery', 'attendee_networking_chats', 'attendee_chat'].includes(currentView)} 
                  onClick={() => onChangeView('attendee_networking_event_list')} 
                  activeColorClass={activeColorClass}
                />
                <NavItem 
                  icon={<User size={24} />} 
                  label="Perfil" 
                  isActive={['attendee_profile', 'attendee_profile_edit', 'attendee_profile_payment', 'attendee_profile_settings'].includes(currentView)} 
                  onClick={() => onChangeView('attendee_profile')} 
                  activeColorClass={activeColorClass}
                />
              </>
            )}
          </nav>
        )}
      </div>
    </div>
  );
};


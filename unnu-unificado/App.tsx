
import React, { useState } from 'react';
import { ViewState, Role, Event, Ticket, Coupon } from './types';
import { AppLayout } from './components/Layout';
import { SplashScreen, LoginScreen, RegisterScreen } from './views/Auth';
import { 
  AttendeeHome, EventDetails, AttendeeProfile, ProfileEdit, ProfilePayment, 
  ProfileFavorites, ProfileSettings, Wallet, TicketDetail, TicketQRCode, 
  AttendeePostEvent, NetworkingSetup, NetworkingEventList, NetworkingLocked, 
  NetworkingMenu, NetworkingDiscovery, MatchesList, ChatView, Checkout, 
  PurchaseSuccessScreen, OrganizerPublicProfile, AuthRequiredBlocker
} from './views/Attendee';
import { 
  OrganizerDashboard, OrganizerGuide, OrganizerCreateEvent, OrganizerEventsList, 
  OrganizerEventDetail, OrganizerNotifications, OrganizerScanner, 
  OrganizerCheckinList, OrganizerFinance, OrganizerProfile, OrganizerProfileEdit, 
  OrganizerTeam, OrganizerPayouts, OrganizerSettings, OrganizerCheckinEventSelect,
  OrganizerGuidedCreation, OrganizerPublicProfileEditor, OrganizerCreateModeSelect,
  OrganizerCouponsList, OrganizerCouponEditor
} from './views/Organizer';
import { MOCK_TICKETS, MOCK_EVENTS } from './services/mockData';
import { isNetworkingOpen } from './views/attendee/SharedAttendee';

// Interface for persisted home state
export interface AttendeeHomeState {
    viewMode: 'initial' | 'results';
    query: string;
    filteredEvents: Event[];
    conversation: {role: 'user' | 'ai', text: string}[];
}

export const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('splash');
  const [role, setRole] = useState<Role>('guest');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [networkingEventId, setNetworkingEventId] = useState<string | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [organizerName, setOrganizerName] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [setupEventIds, setSetupEventIds] = useState<string[]>([]);
  const [hasOrganizerProfile, setHasOrganizerProfile] = useState(false);
  
  const [attendeeHomeState, setAttendeeHomeState] = useState<AttendeeHomeState>({
      viewMode: 'initial',
      query: '',
      filteredEvents: [],
      conversation: []
  });

  const handleLogin = (r: Role) => {
    setRole(r);
    if (r === 'organizer') {
        setHasOrganizerProfile(true);
        setView('organizer_dashboard');
    } else {
        setView('attendee_home');
    }
  };

  const handleToggleFavorite = (id: string) => {
    if (role === 'guest') return;
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter(fid => fid !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  const handleSwitchRole = (targetRole: Role) => {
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
  };

  const getNetworkingEventTitle = () => {
      const ev = MOCK_EVENTS.find(e => e.id === networkingEventId);
      return ev ? ev.title : '';
  };

  const renderContent = () => {
    switch (view) {
      case 'splash':
        return <SplashScreen onFinish={() => setView('attendee_home')} />;
      case 'auth':
        return <LoginScreen onLogin={handleLogin} onRegister={() => setView('register')} />;
      case 'register':
        return <RegisterScreen onFinish={(r) => handleLogin(r)} onBack={() => setView('auth')} />;
      
      // ATTENDEE VIEWS
      case 'attendee_home':
        return <AttendeeHome 
          onEventClick={(e) => { setSelectedEvent(e); setView('event_details'); }} 
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          isLoggedIn={role !== 'guest'}
          homeState={attendeeHomeState}
          setHomeState={setAttendeeHomeState}
        />;
      
      case 'event_details':
        return selectedEvent ? (
          <EventDetails 
            event={selectedEvent} 
            onBack={() => setView('attendee_home')}
            onBuy={() => setView('attendee_checkout')}
            isFavorite={favoriteIds.includes(selectedEvent.id)}
            onToggleFavorite={handleToggleFavorite}
            onOrganizerClick={() => { setOrganizerName(selectedEvent.organizerName); setView('attendee_organizer_profile'); }}
          />
        ) : null;

      case 'attendee_organizer_profile':
          return organizerName ? (
              <OrganizerPublicProfile 
                  organizerName={organizerName} 
                  onBack={() => setView('event_details')} 
                  onEventClick={(e) => { setSelectedEvent(e); setView('event_details'); }}
              />
          ) : null;

      case 'attendee_checkout':
          if (role === 'guest') return <AuthRequiredBlocker onLogin={() => setView('auth')} />;
          return selectedEvent ? (
              <Checkout 
                  event={selectedEvent} 
                  onCancel={() => setView('event_details')}
                  onConfirm={() => setView('attendee_purchase_success')}
              />
          ) : null;
      
      case 'attendee_purchase_success':
          return <PurchaseSuccessScreen onNavigateToWallet={() => setView('attendee_wallet')} />;

      case 'attendee_wallet':
          return <Wallet 
              tickets={role === 'guest' ? [] : MOCK_TICKETS} 
              onViewTicket={(t) => { setSelectedTicket(t); setView('attendee_ticket_dashboard'); }}
              onViewPostEvent={(e) => { setSelectedEvent(e); setView('attendee_post_event'); }}
              onEventDetails={(e) => { setSelectedEvent(e); setView('event_details'); }}
          />;

      case 'attendee_ticket_dashboard':
          return selectedTicket ? (
              <TicketDetail 
                  ticket={selectedTicket} 
                  onBack={() => setView('attendee_wallet')}
                  onViewQRCode={() => setView('attendee_ticket_qrcode')}
              />
          ) : null;
      
      case 'attendee_ticket_qrcode':
          return selectedTicket ? (
              <TicketQRCode 
                  ticket={selectedTicket} 
                  onBack={() => setView('attendee_ticket_dashboard')}
              />
          ) : null;

      case 'attendee_post_event':
          return selectedEvent ? (
              <AttendeePostEvent event={selectedEvent} onBack={() => setView('attendee_wallet')} />
          ) : null;

      case 'attendee_networking_event_list':
          if (role === 'guest') return <AuthRequiredBlocker onLogin={() => setView('auth')} />;
          return <NetworkingEventList 
                    onSelectEvent={(id, isOpen) => { 
                        setNetworkingEventId(id);
                        if (setupEventIds.includes(id)) {
                            setView(isOpen ? 'attendee_networking_menu' : 'attendee_networking_locked');
                        } else {
                            setView('attendee_networking_setup');
                        }
                    }} 
                    setupEventIds={setupEventIds}
                 />;

      case 'attendee_networking_setup':
          if (role === 'guest') return <AuthRequiredBlocker onLogin={() => setView('auth')} />;
          return <NetworkingSetup 
                    eventTitle={getNetworkingEventTitle()}
                    onComplete={() => { 
                        if(networkingEventId && !setupEventIds.includes(networkingEventId)) {
                            setSetupEventIds([...setupEventIds, networkingEventId]);
                        }
                        // Verificar se networking está aberto após salvar perfil
                        const event = MOCK_EVENTS.find(e => e.id === networkingEventId);
                        if (event) {
                            const isOpen = isNetworkingOpen(event.date);
                            setView(isOpen ? 'attendee_networking_menu' : 'attendee_networking_locked');
                        } else {
                            setView('attendee_networking_event_list');
                        }
                    }} 
                 />;

      case 'attendee_networking_locked':
          return networkingEventId ? (
              <NetworkingLocked eventId={networkingEventId} onBack={() => setView('attendee_networking_event_list')} />
          ) : null;

      case 'attendee_networking_menu':
          return networkingEventId ? (
              <NetworkingMenu 
                  eventId={networkingEventId}
                  onSelectDiscover={() => setView('attendee_networking_discovery')}
                  onSelectChat={() => setView('attendee_networking_chats')}
                  onBack={() => setView('attendee_networking_event_list')}
                  onProfileEdit={() => setView('attendee_networking_setup')}
              />
          ) : null;

      case 'attendee_networking_discovery':
          return networkingEventId ? (
              <NetworkingDiscovery 
                  eventId={networkingEventId} 
                  onMatch={() => {}} 
                  onBack={() => setView('attendee_networking_menu')}
              />
          ) : null;

      case 'attendee_networking_chats':
          return (
              <MatchesList 
                  onSelectChat={(id) => { setChatId(id); setView('attendee_chat'); }}
                  onBack={() => setView('attendee_networking_menu')}
                  onDiscoverMore={() => setView('attendee_networking_discovery')}
              />
          );

      case 'attendee_chat':
          return chatId ? (
              <ChatView chatId={chatId} onBack={() => setView('attendee_networking_chats')} />
          ) : null;

      case 'attendee_profile':
          return <AttendeeProfile 
                    onLogout={() => { setRole('guest'); setView('auth'); }} 
                    onNavigate={(v) => setView(v === 'edit' ? 'attendee_profile_edit' : v === 'payment' ? 'attendee_profile_payment' : v === 'settings' ? 'attendee_profile_settings' : 'attendee_profile_favorites')}
                    isLoggedIn={role !== 'guest'}
                    onLoginRedirect={() => setView('auth')}
                    hasOrganizerProfile={hasOrganizerProfile}
                    onSwitchToOrganizer={() => handleSwitchRole('organizer')}
                    onBecomeOrganizer={() => { setView('auth'); }}
                 />;
      case 'attendee_profile_edit': 
          return <ProfileEdit 
                    onBack={() => setView('attendee_profile')} 
                    onSave={() => setView('attendee_home')}
                 />;
      case 'attendee_profile_payment': return <ProfilePayment onBack={() => setView('attendee_profile')} />;
      case 'attendee_profile_favorites': 
          if (role === 'guest') return <AuthRequiredBlocker onLogin={() => setView('auth')} />;
          return <ProfileFavorites favoriteIds={favoriteIds} onBack={() => setView('attendee_profile')} onEventClick={(e) => { setSelectedEvent(e); setView('event_details'); }} onToggleFavorite={handleToggleFavorite} />;
      case 'attendee_profile_settings': return <ProfileSettings onBack={() => setView('attendee_profile')} />;

      // ORGANIZER VIEWS
      case 'organizer_dashboard': return <OrganizerDashboard />;
      case 'organizer_guide': return <OrganizerGuide onBack={() => setView('organizer_dashboard')} onCreate={() => setView('organizer_create_mode_select')} />;
      case 'organizer_create_mode_select': return <OrganizerCreateModeSelect onBack={() => setView('organizer_events')} onConfirm={(mode) => setView(mode === 'manual' ? 'organizer_create_event' : 'organizer_create_guided')} />;
      case 'organizer_create_event': return <OrganizerCreateEvent onCancel={() => setView('organizer_events')} initialEvent={selectedEvent} />;
      case 'organizer_create_guided': return <OrganizerGuidedCreation onCancel={() => setView('organizer_events')} onFinish={() => setView('organizer_events')} />;
      case 'organizer_scanner': return <OrganizerScanner onManualCheckin={() => setView('organizer_checkin_select_event')} onBack={() => setView('organizer_dashboard')} />;
      case 'organizer_checkin_select_event': return <OrganizerCheckinEventSelect onSelect={(e) => { setSelectedEvent(e); setView('organizer_checkin_list'); }} onBack={() => setView('organizer_scanner')} />;
      case 'organizer_checkin_list': return <OrganizerCheckinList event={selectedEvent} onBack={() => setView('organizer_checkin_select_event')} />;
      case 'organizer_events': return <OrganizerEventsList 
                                        onSelectEvent={(e) => { setSelectedEvent(e); setView('organizer_event_detail'); }} 
                                        onCreate={() => { setSelectedEvent(null); setView('organizer_create_mode_select'); }}
                                        onGuide={() => setView('organizer_create_guided')}
                                      />;
      case 'organizer_event_detail': return selectedEvent ? <OrganizerEventDetail event={selectedEvent} onBack={() => setView('organizer_events')} onEdit={() => setView('organizer_create_event')} onCheckin={() => setView('organizer_scanner')} onParticipantList={() => setView('organizer_checkin_list')} onNotifications={() => setView('organizer_event_notifications')} onEditMaterials={() => setView('organizer_create_event')} /> : null;
      case 'organizer_event_notifications': return selectedEvent ? <OrganizerNotifications event={selectedEvent} onBack={() => setView('organizer_event_detail')} /> : null;
      case 'organizer_finance': return <OrganizerFinance />;
      case 'organizer_profile': 
        return <OrganizerProfile 
                  onLogout={() => { setRole('guest'); setView('auth'); }} 
                  onNavigate={(v) => {
                      if (v === 'public_profile') setView('organizer_profile_public');
                      else if (v === 'edit') setView('organizer_profile_edit');
                      else if (v === 'team') setView('organizer_profile_team');
                      else if (v === 'payouts') setView('organizer_profile_payouts');
                      else if (v === 'coupons') setView('organizer_coupons');
                      else setView('organizer_profile_settings');
                  }} 
                  onSwitchToAttendee={() => handleSwitchRole('attendee')}
                  hasAttendeeProfile={role === 'attendee'}
                  onBecomeAttendee={() => {
                      setRole('attendee');
                      setView('attendee_home');
                  }}
               />;
      case 'organizer_profile_public': return <OrganizerPublicProfileEditor onBack={() => setView('organizer_profile')} />;
      case 'organizer_profile_edit': 
        return <OrganizerProfileEdit 
                  onBack={() => hasOrganizerProfile ? setView('organizer_profile') : setView('attendee_home')} 
                  onSave={() => {
                      setHasOrganizerProfile(true);
                      setRole('organizer');
                      setView('organizer_dashboard');
                  }}
               />;
      case 'organizer_profile_team': return <OrganizerTeam onBack={() => setView('organizer_profile')} />;
      case 'organizer_profile_payouts': return <OrganizerPayouts onBack={() => setView('organizer_profile')} />;
      case 'organizer_profile_settings': return <OrganizerSettings onBack={() => setView('organizer_profile')} />;
      case 'organizer_coupons': 
          return <OrganizerCouponsList 
                    onBack={() => setView('organizer_profile')} 
                    onEdit={(coupon) => { setSelectedCoupon(coupon); setView('organizer_coupon_edit'); }}
                 />;
      case 'organizer_coupon_edit':
          return <OrganizerCouponEditor 
                    onBack={() => setView('organizer_coupons')}
                    coupon={selectedCoupon}
                 />;
      
      default:
        return <LoginScreen onLogin={handleLogin} onRegister={() => setView('register')} />;
    }
  };

  return (
    <AppLayout role={role} currentView={view} onChangeView={setView}>
      {renderContent()}
    </AppLayout>
  );
};


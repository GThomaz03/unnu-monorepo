// ============================================
// TYPES - Definições de tipos centralizadas
// ============================================

export type Role = 'guest' | 'attendee' | 'organizer';

export type ViewState = 
  // Common
  | 'splash'
  | 'auth'
  | 'register'
  
  // Attendee
  | 'attendee_home'
  | 'attendee_explore'
  | 'event_details'
  | 'attendee_organizer_profile'
  | 'attendee_checkout'
  | 'attendee_purchase_success'
  | 'attendee_wallet'
  | 'attendee_ticket_dashboard'
  | 'attendee_ticket_qrcode'
  | 'attendee_post_event'
  | 'attendee_networking_setup'
  | 'attendee_networking_event_list'
  | 'attendee_networking_menu'
  | 'attendee_networking_discovery'
  | 'attendee_networking_chats'
  | 'attendee_networking_locked'
  | 'attendee_chat'
  | 'attendee_profile'
  | 'attendee_profile_edit'
  | 'attendee_profile_payment'
  | 'attendee_profile_favorites'
  | 'attendee_profile_settings'
  
  // Organizer
  | 'organizer_dashboard'
  | 'organizer_guide'
  | 'organizer_events'
  | 'organizer_event_detail'
  | 'organizer_event_notifications'
  | 'organizer_create_mode_select'
  | 'organizer_create_event'
  | 'organizer_create_guided'
  | 'organizer_scanner'
  | 'organizer_checkin_select_event'
  | 'organizer_checkin_list'
  | 'organizer_finance'
  | 'organizer_profile'
  | 'organizer_profile_public'
  | 'organizer_profile_edit'
  | 'organizer_profile_team'
  | 'organizer_profile_payouts'
  | 'organizer_profile_settings'
  | 'organizer_coupons'
  | 'organizer_coupon_edit';

// ============================================
// INTERFACES - Modelos de dados
// ============================================

export interface NotificationSchedule {
  id: string;
  time: string;
  message: string;
  status: 'pending' | 'sent';
  type: 'unnu' | 'manual'; // Tipo: padrão da unnu ou manual do organizador
  ticketTierId?: string; // ID do tipo de ingresso (apenas para manuais)
  date?: string; // Data completa (YYYY-MM-DD) para agendamento
  createdAt?: string; // Data de criação
}

export interface Material {
    title: string;
    type: 'pdf' | 'video' | 'link';
    size?: string;
    url?: string;
}

export interface EventCustomization {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
}

export interface EventBenefit {
    id: string;
    label: string;
}

export interface TicketTier {
    id: string;
    title: string;
    batch: string;
    price: number;
    description?: string;
    includedBenefits: string[];
    status: 'available' | 'sold_out' | 'closed';
}

export interface EventDayConfig {
    date: string;
    startTime: string;
    endTime: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  daysConfig?: EventDayConfig[];
  time: string;
  location: string;
  description: string;
  category: string;
  tags?: string[];
  targetAudience?: string;
  price: number;
  image: string;
  organizerName: string;
  organizerId?: string;
  attendeesCount: number;
  isNetworkingEnabled: boolean;
  status?: 'active' | 'past' | 'draft';
  isRecommended?: boolean;
  publishDate?: string;
  
  // Event Type & Visibility
  eventType?: 'presencial' | 'online' | 'hibrido';
  visibility?: 'public' | 'private';
  privatePassword?: string;
  privateInviteList?: string[]; // Lista de emails ou telefones autorizados
  privateShareLink?: string; // Link de compartilhamento único para eventos privados
  
  // Online Event Info
  onlinePlatform?: string; // Zoom, Google Meet, Teams, etc.
  onlineLink?: string; // Link da plataforma
  onlineAccessInstructions?: string; // Instruções de acesso
  
  // Ticket Structure
  benefits?: EventBenefit[];
  ticketTiers?: TicketTier[];
  
  // Event Details
  venueType?: 'indoor' | 'outdoor';
  accessMethod?: string;
  weatherForecast?: { temp: string; condition: string; icon: 'sun' | 'cloud' | 'rain' };
  schedule?: { time: string; title: string; speaker?: string; date?: string }[];
  locationUrl?: string;
  
  // Support Info
  supportWhatsapp?: string;
  supportEmail?: string;
  supportHours?: string;
  
  // Content & Branding
  preEventMaterials?: Material[];
  postEventMaterials?: Material[];
  customization?: EventCustomization;

  // Organizer Management
  scheduledNotifications?: NotificationSchedule[];
}

export interface Ticket {
  id: string;
  eventId: string;
  eventTitle: string;
  holderName: string;
  type: string;
  qrCodeData: string;
  status: 'valid' | 'used' | 'expired';
  date: string;
}

export interface Invoice {
    id: string;
    amount: number;
    status: 'paid' | 'pending';
    date: string;
    event: string;
}

export interface Coupon {
    id: string;
    code: string;
    type: 'percentage' | 'fixed';
    value: number;
    status: 'active' | 'inactive' | 'expired';
    usageCount: number;
    maxUsage?: number;
    limitByCpf: boolean;
    validUntil?: string;
    applicableTicketIds: string[];
}

export interface NetworkingProfile {
    id: string;
    name: string;
    role: string;
    company: string;
    lookingFor: string;
    offering: string;
    bio: string;
    tags: string[];
    image?: string;
    allowDirectMessages: boolean;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
    isMe: boolean;
}

export type MatchStatus = 'like' | 'pass' | 'none';

// ============================================
// STATE INTERFACES
// ============================================

export interface AttendeeHomeState {
    viewMode: 'initial' | 'results';
    query: string;
    filteredEvents: Event[];
    conversation: {role: 'user' | 'ai', text: string}[];
}

export interface AppState {
    view: ViewState;
    role: Role;
    selectedEvent: Event | null;
    selectedTicket: Ticket | null;
    selectedCoupon: Coupon | null;
    networkingEventId: string | null;
    chatId: string | null;
    organizerName: string | null;
    favoriteIds: string[];
    setupEventIds: string[];
    hasOrganizerProfile: boolean;
    attendeeHomeState: AttendeeHomeState;
}


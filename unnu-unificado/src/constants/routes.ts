// ============================================
// ROUTES - Constantes de rotas da aplicação
// ============================================

export const ROUTES = {
    // Common
    SPLASH: 'splash' as const,
    AUTH: 'auth' as const,
    REGISTER: 'register' as const,

    // Attendee
    ATTENDEE: {
        HOME: 'attendee_home' as const,
        EXPLORE: 'attendee_explore' as const,
        EVENT_DETAILS: 'event_details' as const,
        ORGANIZER_PROFILE: 'attendee_organizer_profile' as const,
        CHECKOUT: 'attendee_checkout' as const,
        PURCHASE_SUCCESS: 'attendee_purchase_success' as const,
        WALLET: 'attendee_wallet' as const,
        TICKET_DASHBOARD: 'attendee_ticket_dashboard' as const,
        TICKET_QRCODE: 'attendee_ticket_qrcode' as const,
        POST_EVENT: 'attendee_post_event' as const,
        NETWORKING: {
            SETUP: 'attendee_networking_setup' as const,
            EVENT_LIST: 'attendee_networking_event_list' as const,
            MENU: 'attendee_networking_menu' as const,
            DISCOVERY: 'attendee_networking_discovery' as const,
            CHATS: 'attendee_networking_chats' as const,
            LOCKED: 'attendee_networking_locked' as const,
            CHAT: 'attendee_chat' as const,
        },
        PROFILE: {
            MAIN: 'attendee_profile' as const,
            EDIT: 'attendee_profile_edit' as const,
            PAYMENT: 'attendee_profile_payment' as const,
            FAVORITES: 'attendee_profile_favorites' as const,
            SETTINGS: 'attendee_profile_settings' as const,
        },
    },

    // Organizer
    ORGANIZER: {
        DASHBOARD: 'organizer_dashboard' as const,
        GUIDE: 'organizer_guide' as const,
        EVENTS: 'organizer_events' as const,
        EVENT_DETAIL: 'organizer_event_detail' as const,
        EVENT_NOTIFICATIONS: 'organizer_event_notifications' as const,
        CREATE_MODE_SELECT: 'organizer_create_mode_select' as const,
        CREATE_EVENT: 'organizer_create_event' as const,
        CREATE_GUIDED: 'organizer_create_guided' as const,
        SCANNER: 'organizer_scanner' as const,
        CHECKIN_SELECT_EVENT: 'organizer_checkin_select_event' as const,
        CHECKIN_LIST: 'organizer_checkin_list' as const,
        FINANCE: 'organizer_finance' as const,
        PROFILE: {
            MAIN: 'organizer_profile' as const,
            PUBLIC: 'organizer_profile_public' as const,
            EDIT: 'organizer_profile_edit' as const,
            TEAM: 'organizer_profile_team' as const,
            PAYOUTS: 'organizer_profile_payouts' as const,
            SETTINGS: 'organizer_profile_settings' as const,
        },
        COUPONS: {
            LIST: 'organizer_coupons' as const,
            EDIT: 'organizer_coupon_edit' as const,
        },
    },
} as const;


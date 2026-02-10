
import { Event, Ticket, NetworkingProfile, ChatMessage, Invoice, Coupon } from '../types';

// Mock do perfil do usuário atual (participante logado)
export const MOCK_CURRENT_USER = {
    name: 'Carlos Silva',
    email: 'carlos.silva@email.com',
    role: 'Desenvolvedor Senior',
    company: 'Tech Solutions',
    bio: 'Desenvolvedor apaixonado por tecnologia e inovação.'
};

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'FinTech Revolution Summit',
    date: '15 Ago', // Data próxima (simulando que é hoje ou amanhã no contexto do mock)
    time: '09:00 - 18:00',
    location: 'Centro de Convenções Rebouças',
    description: 'O maior encontro de tecnologias financeiras da América Latina. Descubra as tendências de Open Finance e criptoativos.',
    category: 'Congresso',
    price: 350,
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=2070&auto=format&fit=crop',
    organizerName: 'Future Finance Group',
    organizerId: 'org1',
    attendeesCount: 1240,
    isNetworkingEnabled: true,
    status: 'active',
    isRecommended: true,
    
    // Ticket Structure
    benefits: [
        { id: 'b1', label: 'Acesso a todas as palestras' },
        { id: 'b2', label: 'Certificado Digital' },
        { id: 'b3', label: 'Kit de Boas-vindas (Ecobag + Caderno)' },
        { id: 'b4', label: 'Acesso ao Lounge VIP com Coffee Break' },
        { id: 'b5', label: 'Jantar exclusivo com palestrantes' },
        { id: 'b6', label: 'Gravação das palestras pós-evento' }
    ],
    ticketTiers: [
        // LOTE 1 (ESGOTADOS)
        { 
            id: 't1_l1', 
            title: 'Standard', 
            batch: 'Lote 1', 
            price: 350, 
            description: 'Acesso completo ao conteúdo.', 
            includedBenefits: ['b1', 'b2'],
            status: 'sold_out'
        },
        { 
            id: 't2_l1', 
            title: 'Premium', 
            batch: 'Lote 1', 
            price: 750, 
            description: 'Experiência completa com kit.', 
            includedBenefits: ['b1', 'b2', 'b3', 'b6'],
            status: 'sold_out'
        },
        { 
            id: 't3_l1', 
            title: 'VIP Experience', 
            batch: 'Lote 1', 
            price: 1200, 
            description: 'Networking exclusivo e jantar.', 
            includedBenefits: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'],
            status: 'sold_out'
        },
        // LOTE 2 (VIGENTE)
        { 
            id: 't1_l2', 
            title: 'Standard', 
            batch: 'Lote 2', 
            price: 450, 
            description: 'Acesso completo ao conteúdo.', 
            includedBenefits: ['b1', 'b2'],
            status: 'available'
        },
        { 
            id: 't2_l2', 
            title: 'Premium', 
            batch: 'Lote 2', 
            price: 890, 
            description: 'Experiência completa com kit.', 
            includedBenefits: ['b1', 'b2', 'b3', 'b6'],
            status: 'available'
        }
    ],

    // Detailed Info
    venueType: 'indoor',
    accessMethod: 'Credenciamento no Térreo (Doc com foto)',
    weatherForecast: { temp: '22°C', condition: 'Parcialmente Nublado', icon: 'cloud' },
    locationUrl: 'https://maps.google.com',
    schedule: [
        { time: '08:00', title: 'Credenciamento & Welcome Coffee' },
        { time: '09:00', title: 'Abertura: O Futuro do Dinheiro', speaker: 'Roberto Campos' },
        { time: '10:30', title: 'Painel: Open Finance na Prática', speaker: 'Ana Silva & Team' },
        { time: '12:00', title: 'Almoço de Networking' },
        { time: '14:00', title: 'Workshop: Blockchain para Negócios' }
    ],
    preEventMaterials: [
        { title: 'Guia do Participante.pdf', type: 'pdf', size: '2.4 MB' },
        { title: 'Mapa do Evento.pdf', type: 'pdf', size: '1.1 MB' },
        { title: 'Como chegar (Vídeo)', type: 'video' }
    ],
    scheduledNotifications: [
        { id: 'n1', time: '08:55', date: '2024-08-15', message: 'A Abertura começará em 5 minutos no Palco Principal.', status: 'pending', type: 'unnu' },
        { id: 'n2', time: '11:55', date: '2024-08-15', message: 'O almoço será servido no Espaço Gourmet.', status: 'pending', type: 'unnu' },
        { id: 'n3', time: '09:00', date: '2024-08-10', message: 'Lembrete: FinTech Revolution Summit começa em 5 dias! Prepare-se para uma experiência incrível.', status: 'sent', type: 'manual', ticketTierId: 't1_l2', createdAt: '2024-08-05T10:00:00Z' },
        { id: 'n4', time: '10:00', date: '2024-08-13', message: 'Últimos dias para garantir seu ingresso no Lote 2! Não perca esta oportunidade.', status: 'pending', type: 'manual', ticketTierId: 't1_l2', createdAt: '2024-08-10T10:00:00Z' }
    ],
    eventType: 'presencial',
    visibility: 'public',
    supportWhatsapp: '5511999999999',
    supportEmail: 'suporte@fintechsummit.com',
    supportHours: 'Seg a Sex, 09h às 18h',
    publishDate: '2024-07-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Workshop: Liderança Humanizada',
    date: '30 Dez', // Data distante (para testar bloqueio)
    time: '19:00 - 22:00',
    location: 'WeWork Paulista',
    description: 'Aprenda a liderar equipes com empatia e alta performance. Dinâmicas práticas e networking qualificado.',
    category: 'Workshop',
    price: 150,
    image: 'https://images.unsplash.com/photo-1544531696-60c35eb253c9?q=80&w=2074&auto=format&fit=crop',
    organizerName: 'EducaCorp',
    organizerId: 'org2',
    attendeesCount: 45,
    isNetworkingEnabled: true,
    status: 'active',
    isRecommended: true,
    venueType: 'indoor',
    accessMethod: 'Catraca com QR Code',
    weatherForecast: { temp: '19°C', condition: 'Noite Limpa', icon: 'sun' },
    ticketTiers: [
        { 
            id: 't_w1', title: 'Inscrição Única', batch: 'Lote Final', price: 150, 
            includedBenefits: ['b1', 'b2'], status: 'available' 
        }
    ],
    benefits: [
        { id: 'b1', label: 'Material Didático' },
        { id: 'b2', label: 'Certificado Impresso' }
    ],
    eventType: 'presencial',
    visibility: 'public',
    schedule: [
        { time: '19:00', title: 'Abertura e Apresentações', speaker: 'Maria Santos' },
        { time: '19:30', title: 'Dinâmica: Liderança Emocional', speaker: 'João Silva' },
        { time: '21:00', title: 'Networking e Encerramento', speaker: 'Equipe EducaCorp' }
    ],
    supportWhatsapp: '5511888888888',
    supportEmail: 'contato@educacorp.com',
    publishDate: '2024-11-01T00:00:00Z'
  },
  {
    id: '3',
    title: 'Startups & Coffee Morning',
    date: '22 Ago',
    time: '08:30 - 10:30',
    location: 'Coffee Lab',
    description: 'Encontro casual para fundadores e investidores. Café incluso no ingresso.',
    category: 'Encontro',
    price: 30,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
    organizerName: 'Unnu Community',
    organizerId: 'org3',
    attendeesCount: 20,
    isNetworkingEnabled: false,
    status: 'active',
    venueType: 'indoor',
    accessMethod: 'Lista na entrada'
  },
  {
    id: '4',
    title: 'Python Brasil 2023 (Passado)',
    date: '10 Jan',
    time: '09:00 - 18:00',
    location: 'Online',
    description: 'Evento da comunidade Python.',
    category: 'Congresso',
    price: 100,
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2031&auto=format&fit=crop',
    organizerName: 'PyBR',
    organizerId: 'org4',
    attendeesCount: 500,
    isNetworkingEnabled: true,
    status: 'past',
    eventType: 'online',
    visibility: 'public',
    onlinePlatform: 'Zoom',
    onlineLink: 'https://zoom.us/j/pythonbrasil2023',
    onlineAccessInstructions: 'Acesse o link 10 minutos antes. Use seu nome completo para identificação.',
    postEventMaterials: [
        { title: 'Gravações do Palco Principal', type: 'video', size: '2.4 GB' },
        { title: 'Slides dos Palestrantes', type: 'pdf', size: '150 MB' },
        { title: 'Fotos do Evento', type: 'link' }
    ],
    schedule: [
        { time: '09:00', title: 'Abertura', speaker: 'Comunidade PyBR' },
        { time: '10:00', title: 'Keynote: Python 3.12', speaker: 'Guido van Rossum' },
        { time: '14:00', title: 'Workshop: Async Python', speaker: 'Luciano Ramalho' }
    ]
  },
  {
    id: '5',
    title: 'Design Systems Conference',
    date: '05 Set',
    time: '10:00 - 19:00',
    location: 'Auditório Ibirapuera',
    description: 'Um dia inteiro dedicado a design systems, tokens e consistência visual.',
    category: 'Conferência',
    price: 290,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
    organizerName: 'UX BR',
    organizerId: 'org5',
    attendeesCount: 300,
    isNetworkingEnabled: true,
    status: 'active',
    isRecommended: true
  },
  {
    id: '6',
    title: 'Tech Week SP 2024',
    date: '15-17 Ago',
    time: '09:00', // Apenas horário de início
    location: 'Expo Center Norte',
    description: 'Três dias de imersão total em tecnologia, inovação e desenvolvimento de carreira. O maior festival tech do ano.',
    category: 'Festival',
    price: 890,
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
    organizerName: 'Tech Week Org',
    organizerId: 'org6',
    attendeesCount: 5400,
    isNetworkingEnabled: true,
    status: 'active',
    isRecommended: true,
    venueType: 'indoor',
    accessMethod: 'Pulseira RFID',
    weatherForecast: { temp: '25°C', condition: 'Ensolarado', icon: 'sun' },
    ticketTiers: [{ id: 't_tw1', title: 'Full Pass', batch: 'Lote 3', price: 890, includedBenefits: [], status: 'available' }],
    schedule: [
        // Dia 1
        { date: '15 Ago', time: '09:00', title: 'Credenciamento & Welcome Kit' },
        { date: '15 Ago', time: '10:30', title: 'Keynote: O Futuro da IA', speaker: 'Dr. Alan Turing Neto' },
        { date: '15 Ago', time: '14:00', title: 'Painel: Carreira Dev em 2025', speaker: 'Tech Recruiters' },
        // Dia 2
        { date: '16 Ago', time: '09:00', title: 'Abertura dos Portões' },
        { date: '16 Ago', time: '10:00', title: 'Workshop: React 19', speaker: 'Dan Abramov (Holograma)' },
        { date: '16 Ago', time: '16:00', title: 'Hackathon: Início', speaker: 'Comunidade Open Source' },
        // Dia 3
        { date: '17 Ago', time: '11:00', title: 'Demo Day Startups' },
        { date: '17 Ago', time: '15:00', title: 'Premiação Hackathon' },
        { date: '17 Ago', time: '18:00', title: 'Show de Encerramento', speaker: 'DJ Code' }
    ],
    preEventMaterials: [
        { title: 'Mapa do Festival', type: 'pdf', size: '5MB' },
        { title: 'Line-up Completo', type: 'link' }
    ],
    eventType: 'presencial',
    visibility: 'public',
    publishDate: '2024-06-01T00:00:00Z'
  },
  // Evento Online
  {
    id: '7',
    title: 'Masterclass: Inteligência Artificial para Negócios',
    date: '25 Ago',
    time: '19:00 - 21:30',
    location: 'Online - Zoom',
    description: 'Aprenda como aplicar IA no seu negócio de forma prática e estratégica. Cases reais e implementação imediata.',
    category: 'Masterclass',
    price: 199,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop',
    organizerName: 'AI Business Academy',
    organizerId: 'org7',
    attendeesCount: 320,
    isNetworkingEnabled: false,
    status: 'active',
    isRecommended: true,
    eventType: 'online',
    visibility: 'public',
    onlinePlatform: 'Zoom',
    onlineLink: 'https://zoom.us/j/ai-business-masterclass',
    onlineAccessInstructions: 'Acesse 15 minutos antes. Use seu nome completo. O link será enviado por email 1 hora antes.',
    ticketTiers: [
        { id: 't_ai1', title: 'Participante', batch: 'Lote Único', price: 199, includedBenefits: [], status: 'available' },
        { id: 't_ai2', title: 'Participante + Material', batch: 'Lote Único', price: 249, includedBenefits: ['b_ai1'], status: 'available' }
    ],
    benefits: [
        { id: 'b_ai1', label: 'Material Completo em PDF' },
        { id: 'b_ai2', label: 'Gravação da Masterclass' },
        { id: 'b_ai3', label: 'Certificado Digital' }
    ],
    schedule: [
        { time: '19:00', title: 'Abertura e Introdução', speaker: 'Dr. Carlos AI' },
        { time: '19:30', title: 'IA na Prática: Cases Reais', speaker: 'Ana Tech' },
        { time: '20:30', title: 'Workshop: Implementação', speaker: 'Equipe AI Academy' },
        { time: '21:15', title: 'Q&A e Encerramento', speaker: 'Dr. Carlos AI' }
    ],
    preEventMaterials: [
        { title: 'Checklist Pré-Evento.pdf', type: 'pdf', size: '1.2 MB' },
        { title: 'Como usar o Zoom (Vídeo)', type: 'video' }
    ],
    supportWhatsapp: '5511777777777',
    supportEmail: 'suporte@aibusiness.com',
    publishDate: '2024-07-15T00:00:00Z'
  },
  // Evento Híbrido
  {
    id: '8',
    title: 'Conferência de Marketing Digital 2024',
    date: '20-21 Set',
    time: '09:00 - 18:00',
    location: 'Centro de Eventos São Paulo + Online',
    description: 'A maior conferência de marketing digital do Brasil. Participe presencialmente ou online. Conteúdo exclusivo para ambos os formatos.',
    category: 'Conferência',
    price: 450,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    organizerName: 'Marketing Brasil',
    organizerId: 'org8',
    attendeesCount: 850,
    isNetworkingEnabled: true,
    status: 'active',
    isRecommended: true,
    eventType: 'hibrido',
    visibility: 'public',
    onlinePlatform: 'Google Meet',
    onlineLink: 'https://meet.google.com/marketing-digital-2024',
    onlineAccessInstructions: 'Participantes online receberão link exclusivo. Acesso liberado 30 minutos antes.',
    ticketTiers: [
        { id: 't_md1', title: 'Presencial', batch: 'Lote 2', price: 450, includedBenefits: ['b_md1', 'b_md2', 'b_md3'], status: 'available' },
        { id: 't_md2', title: 'Online', batch: 'Lote 2', price: 250, includedBenefits: ['b_md2', 'b_md3'], status: 'available' },
        { id: 't_md3', title: 'Presencial VIP', batch: 'Lote 2', price: 750, includedBenefits: ['b_md1', 'b_md2', 'b_md3', 'b_md4'], status: 'available' }
    ],
    benefits: [
        { id: 'b_md1', label: 'Coffee Break e Almoço' },
        { id: 'b_md2', label: 'Gravações Completas' },
        { id: 'b_md3', label: 'Material Exclusivo' },
        { id: 'b_md4', label: 'Networking VIP' }
    ],
    schedule: [
        { date: '20 Set', time: '09:00', title: 'Credenciamento', speaker: 'Equipe' },
        { date: '20 Set', time: '10:00', title: 'Keynote: O Futuro do Marketing', speaker: 'Roberto Digital' },
        { date: '20 Set', time: '14:00', title: 'Workshop: SEO Avançado', speaker: 'Maria SEO' },
        { date: '21 Set', time: '09:00', title: 'Abertura Dia 2', speaker: 'Equipe' },
        { date: '21 Set', time: '10:30', title: 'Painel: Redes Sociais', speaker: 'Painel de Especialistas' }
    ],
    venueType: 'indoor',
    accessMethod: 'Credenciamento com QR Code',
    publishDate: '2024-08-01T00:00:00Z'
  },
  // Evento Privado
  {
    id: '9',
    title: 'Exclusivo: Mentoria com Investidores',
    date: '28 Ago',
    time: '14:00 - 17:00',
    location: 'Escritório Premium - Av. Paulista',
    description: 'Evento exclusivo para startups selecionadas. Mentoria individual com investidores anjo e venture capital.',
    category: 'Mentoria',
    price: 0,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop',
    organizerName: 'Startup Angels',
    organizerId: 'org9',
    attendeesCount: 15,
    isNetworkingEnabled: true,
    status: 'active',
    eventType: 'presencial',
    visibility: 'private',
    privatePassword: 'ANGELS2024',
    privateInviteList: [
        'startup1@email.com',
        'startup2@email.com',
        '5511999999999'
    ],
    ticketTiers: [
        { id: 't_ment1', title: 'Participante Selecionado', batch: 'Lote Único', price: 0, includedBenefits: ['b_ment1'], status: 'available' }
    ],
    benefits: [
        { id: 'b_ment1', label: 'Mentoria Individual 30min' },
        { id: 'b_ment2', label: 'Networking Exclusivo' }
    ],
    schedule: [
        { time: '14:00', title: 'Recepção e Apresentações', speaker: 'Equipe Startup Angels' },
        { time: '14:30', title: 'Rodadas de Mentoria', speaker: 'Investidores Convidados' },
        { time: '16:30', title: 'Networking e Encerramento', speaker: 'Equipe' }
    ],
    supportEmail: 'contato@startupangels.com',
    publishDate: '2024-08-01T00:00:00Z'
  },
  // Evento Rascunho
  {
    id: '10',
    title: 'Workshop: Design Thinking na Prática',
    date: '15 Out',
    time: '09:00 - 13:00',
    location: 'Espaço Inovação',
    description: 'Aprenda a aplicar Design Thinking em projetos reais. Workshop hands-on com metodologia completa.',
    category: 'Workshop',
    price: 180,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    organizerName: 'Design Academy',
    organizerId: 'org10',
    attendeesCount: 0,
    isNetworkingEnabled: false,
    status: 'draft',
    eventType: 'presencial',
    visibility: 'public',
    ticketTiers: [
        { id: 't_dt1', title: 'Participante', batch: 'Lote 1', price: 180, includedBenefits: [], status: 'available' }
    ],
    publishDate: '2024-09-15T00:00:00Z'
  }
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 't1',
    eventId: '1',
    eventTitle: 'FinTech Revolution Summit',
    holderName: 'Carlos Silva',
    type: 'Premium',
    qrCodeData: 'unnu-ticket-123456',
    status: 'valid',
    date: '15 Ago 2024'
  },
  {
    id: 't2',
    eventId: '4',
    eventTitle: 'Python Brasil 2023',
    holderName: 'Carlos Silva',
    type: 'Standard',
    qrCodeData: 'unnu-ticket-past-123',
    status: 'used',
    date: '10 Jan 2024'
  },
  {
    id: 't3',
    eventId: '6',
    eventTitle: 'Tech Week SP 2024',
    holderName: 'Carlos Silva',
    type: 'Full Pass',
    qrCodeData: 'unnu-ticket-techweek-007',
    status: 'valid',
    date: '15-17 Ago'
  },
  {
    id: 't4',
    eventId: '5',
    eventTitle: 'Design Systems Conference',
    holderName: 'Carlos Silva',
    type: 'Standard',
    qrCodeData: 'unnu-ticket-design-456',
    status: 'valid',
    date: '05 Set 2024'
  },
  {
    id: 't5',
    eventId: '7',
    eventTitle: 'Masterclass: Inteligência Artificial para Negócios',
    holderName: 'Carlos Silva',
    type: 'Participante + Material',
    qrCodeData: 'unnu-ticket-ai-789',
    status: 'valid',
    date: '25 Ago 2024'
  },
  {
    id: 't6',
    eventId: '8',
    eventTitle: 'Conferência de Marketing Digital 2024',
    holderName: 'Carlos Silva',
    type: 'Presencial',
    qrCodeData: 'unnu-ticket-marketing-321',
    status: 'valid',
    date: '20-21 Set 2024'
  },
  {
    id: 't7',
    eventId: '2',
    eventTitle: 'Workshop: Liderança Humanizada',
    holderName: 'Carlos Silva',
    type: 'Inscrição Única',
    qrCodeData: 'unnu-ticket-lideranca-654',
    status: 'valid',
    date: '30 Dez 2024'
  }
];

export const MOCK_PROFILES: NetworkingProfile[] = [
  {
    id: 'p1',
    name: 'Ana Souza',
    role: 'CTO',
    company: 'TechFlow',
    lookingFor: 'Parcerias estratégicas em Cloud Computing',
    offering: 'Consultoria de arquitetura de software',
    bio: 'Apaixonada por tecnologia e escalabilidade. 10+ anos liderando times de engenharia.',
    tags: ['Tech', 'Cloud', 'SaaS'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p2',
    name: 'Roberto Mendes',
    role: 'Investidor Anjo',
    company: 'Capital Angels',
    lookingFor: 'Startups em Early Stage',
    offering: 'Mentoria e Smart Money',
    bio: 'Busco empreendedores com brilho nos olhos. Já investi em 50+ startups.',
    tags: ['Investimento', 'Fintech', 'Startup'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: true // Permite mensagens sem match
  },
  {
    id: 'p3',
    name: 'Juliana Paiva',
    role: 'Head de Marketing',
    company: 'Growth.io',
    lookingFor: 'Ferramentas de automação',
    offering: 'Estratégias de Growth Hacking',
    bio: 'Transformo dados em campanhas criativas. Especialista em performance marketing.',
    tags: ['Marketing', 'Growth', 'Data'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p4',
    name: 'Fernando Costa',
    role: 'Founder & CEO',
    company: 'DevTools Inc',
    lookingFor: 'Desenvolvedores talentosos',
    offering: 'Oportunidades de carreira em tech',
    bio: 'Construindo ferramentas para desenvolvedores. Sempre aberto a conversas sobre inovação.',
    tags: ['Tech', 'Dev', 'Startup', 'Carreira'],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: true
  },
  {
    id: 'p5',
    name: 'Mariana Lima',
    role: 'Product Manager',
    company: 'Fintech Solutions',
    lookingFor: 'Parceiros de produto',
    offering: 'Mentoria em Product Management',
    bio: 'Product Manager com foco em fintech. Ajudo times a construir produtos que as pessoas amam.',
    tags: ['Produto', 'Fintech', 'UX', 'Agile'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2076&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p6',
    name: 'Rafael Santos',
    role: 'Data Scientist',
    company: 'AI Analytics',
    lookingFor: 'Projetos de Machine Learning',
    offering: 'Consultoria em Data Science',
    bio: 'Data Scientist especializado em ML. Transformo dados em insights acionáveis.',
    tags: ['Data Science', 'ML', 'IA', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p7',
    name: 'Patricia Alves',
    role: 'UX Designer',
    company: 'Design Studio',
    lookingFor: 'Projetos desafiadores',
    offering: 'Design de interfaces e UX Research',
    bio: 'UX Designer apaixonada por criar experiências memoráveis. Especialista em design systems.',
    tags: ['Design', 'UX', 'UI', 'Design Systems'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2076&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p8',
    name: 'Lucas Oliveira',
    role: 'Venture Partner',
    company: 'Tech Ventures',
    lookingFor: 'Startups Series A',
    offering: 'Investimento e conexões',
    bio: 'Venture Partner focado em B2B SaaS. Ajudo startups a escalar.',
    tags: ['Investimento', 'Venture', 'SaaS', 'B2B'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: true
  },
  {
    id: 'p9',
    name: 'Camila Rodrigues',
    role: 'DevOps Engineer',
    company: 'CloudScale',
    lookingFor: 'Oportunidades de colaboração',
    offering: 'Expertise em infraestrutura cloud',
    bio: 'DevOps Engineer especializada em AWS e Kubernetes. Automatizo tudo que é possível.',
    tags: ['DevOps', 'Cloud', 'AWS', 'Kubernetes'],
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: false
  },
  {
    id: 'p10',
    name: 'Bruno Ferreira',
    role: 'Blockchain Developer',
    company: 'Crypto Labs',
    lookingFor: 'Projetos Web3',
    offering: 'Desenvolvimento de smart contracts',
    bio: 'Blockchain developer focado em DeFi e NFTs. Construindo o futuro da web descentralizada.',
    tags: ['Blockchain', 'Web3', 'DeFi', 'NFT'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2070&auto=format&fit=crop',
    allowDirectMessages: false
  }
];

export const MOCK_CHATS: Record<string, ChatMessage[]> = {
    'p1': [
        { id: '1', senderId: 'p1', text: 'Oi! Vi que você trabalha com Cloud.', timestamp: '10:00', isMe: false },
        { id: '2', senderId: 'me', text: 'Olá Ana! Sim, estou buscando novas parcerias.', timestamp: '10:05', isMe: true },
        { id: '3', senderId: 'p1', text: 'Que ótimo! Vamos marcar um café no intervalo?', timestamp: '10:06', isMe: false },
        { id: '4', senderId: 'me', text: 'Perfeito! Te encontro no coffee break às 12h?', timestamp: '10:10', isMe: true },
        { id: '5', senderId: 'p1', text: 'Combinado! Até lá! 👋', timestamp: '10:11', isMe: false }
    ],
    'p2': [
        { id: '1', senderId: 'p2', text: 'Olá! Vi seu perfil e fiquei interessado. Você tem uma startup?', timestamp: '14:30', isMe: false },
        { id: '2', senderId: 'me', text: 'Oi Roberto! Sim, estou desenvolvendo uma solução em fintech.', timestamp: '14:35', isMe: true },
        { id: '3', senderId: 'p2', text: 'Excelente! Fintech é minha área. Podemos conversar mais sobre?', timestamp: '14:36', isMe: false },
        { id: '4', senderId: 'me', text: 'Claro! Adoraria uma mentoria. Quando seria melhor?', timestamp: '14:40', isMe: true },
        { id: '5', senderId: 'p2', text: 'Que tal amanhã às 15h? Posso fazer uma call rápida.', timestamp: '14:42', isMe: false }
    ],
    'p4': [
        { id: '1', senderId: 'me', text: 'Oi Fernando! Vi que você está contratando desenvolvedores.', timestamp: '09:15', isMe: true },
        { id: '2', senderId: 'p4', text: 'Olá! Sim, estamos sempre em busca de talentos. Qual sua stack?', timestamp: '09:20', isMe: false },
        { id: '3', senderId: 'me', text: 'Trabalho principalmente com React e Node.js. 5 anos de experiência.', timestamp: '09:22', isMe: true },
        { id: '4', senderId: 'p4', text: 'Perfeito! Nossa stack é exatamente essa. Quer trocar um papo?', timestamp: '09:25', isMe: false }
    ],
    'p5': [
        { id: '1', senderId: 'p5', text: 'Oi! Vi que você tem interesse em Product Management.', timestamp: '11:00', isMe: false },
        { id: '2', senderId: 'me', text: 'Olá Mariana! Sim, estou pensando em migrar para PM.', timestamp: '11:05', isMe: true },
        { id: '3', senderId: 'p5', text: 'Que legal! Posso te ajudar com algumas dicas. Já trabalha com produtos?', timestamp: '11:06', isMe: false },
        { id: '4', senderId: 'me', text: 'Ainda não, mas tenho experiência técnica. Queria entender melhor o dia a dia.', timestamp: '11:10', isMe: true },
        { id: '5', senderId: 'p5', text: 'Perfeito! Vamos conversar no networking do evento?', timestamp: '11:12', isMe: false }
    ],
    'p8': [
        { id: '1', senderId: 'p8', text: 'Olá! Vi seu perfil e fiquei curioso sobre seu projeto.', timestamp: '16:00', isMe: false },
        { id: '2', senderId: 'me', text: 'Oi Lucas! Obrigado pelo interesse. Posso te contar mais sobre.', timestamp: '16:05', isMe: true },
        { id: '3', senderId: 'p8', text: 'Excelente! Estamos sempre procurando oportunidades interessantes.', timestamp: '16:06', isMe: false }
    ]
};

// Matches (likes mútuos)
export const MOCK_MATCHES: Record<string, 'like' | 'pass' | 'none'> = {
    'p1': 'like', // Match mútuo
    'p2': 'like', // Match mútuo
    'p3': 'pass', // Passou
    'p4': 'like', // Match mútuo
    'p5': 'like', // Match mútuo
    'p6': 'none', // Ainda não avaliou
    'p7': 'pass', // Passou
    'p8': 'like', // Match mútuo
    'p9': 'none', // Ainda não avaliou
    'p10': 'none' // Ainda não avaliou
};

export const MOCK_INVOICES: Invoice[] = [
    { id: 'inv_001', amount: 4500.00, status: 'paid', date: '16 Ago 2024', event: 'FinTech Revolution Summit' },
    { id: 'inv_002', amount: 1250.00, status: 'pending', date: '21 Ago 2024', event: 'Workshop: Liderança Humanizada' },
    { id: 'inv_003', amount: 8900.00, status: 'paid', date: '10 Ago 2024', event: 'Tech Week SP 2024' },
    { id: 'inv_004', amount: 3200.00, status: 'paid', date: '20 Ago 2024', event: 'Masterclass: Inteligência Artificial' },
    { id: 'inv_005', amount: 1800.00, status: 'pending', date: '15 Set 2024', event: 'Conferência de Marketing Digital' },
    { id: 'inv_006', amount: 2900.00, status: 'paid', date: '01 Set 2024', event: 'Design Systems Conference' }
];

// Cupons para organizadores
export const MOCK_COUPONS: Coupon[] = [
    {
        id: 'c1',
        code: 'BLACKFRIDAY2024',
        type: 'percentage',
        value: 20,
        status: 'active',
        usageCount: 45,
        maxUsage: 100,
        limitByCpf: true,
        validUntil: '2024-12-31',
        applicableTicketIds: ['t1_l2', 't2_l2']
    },
    {
        id: 'c2',
        code: 'PRIMEIROS50',
        type: 'fixed',
        value: 50,
        status: 'active',
        usageCount: 12,
        maxUsage: 50,
        limitByCpf: true,
        validUntil: '2024-08-20',
        applicableTicketIds: ['t_ai1', 't_ai2']
    },
    {
        id: 'c3',
        code: 'AMIGO20',
        type: 'percentage',
        value: 20,
        status: 'active',
        usageCount: 8,
        maxUsage: undefined,
        limitByCpf: false,
        validUntil: undefined,
        applicableTicketIds: []
    },
    {
        id: 'c4',
        code: 'EXPIRED2023',
        type: 'percentage',
        value: 15,
        status: 'expired',
        usageCount: 30,
        maxUsage: 50,
        limitByCpf: true,
        validUntil: '2023-12-31',
        applicableTicketIds: []
    }
];


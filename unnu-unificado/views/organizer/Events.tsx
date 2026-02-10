
import React, { useState, useRef, useEffect } from 'react';
import { Header, Button, Input, Badge } from '../../components/Common';
import { 
    Plus, Edit3, Compass, Users, DollarSign, ChevronRight, 
    ImageIcon, FileText, Download, QrCode, X, Video, 
    Link as LinkIcon, CheckCircle, Paperclip, Trash2, 
    Copy, AlertCircle, Smartphone, Eye, Lightbulb, 
    SkipForward, ArrowRight, ArrowLeft, HelpCircle, 
    Calendar, MapPin, Target, Check, ClipboardList, Info,
    Clock, CalendarOff, Star, Rocket, Globe, Lock, 
    Monitor, Building2, Mail, UserPlus
} from 'lucide-react';
import { MOCK_EVENTS } from '../../services/mockData';
import { Event, Material, Ticket, TicketTier, EventDayConfig } from '../../types';
import { EventDetails, TicketDetail, AttendeePostEvent } from '../Attendee';
import { EventCreationWizard } from './EventCreationWizard';

// --- Create Mode Selection Component ---
export const OrganizerCreateModeSelect: React.FC<{ onBack: () => void, onConfirm: (mode: 'manual' | 'guided') => void }> = ({ onBack, onConfirm }) => {
    const [selected, setSelected] = useState<'manual' | 'guided' | null>(null);

    return (
        <div className="h-full bg-gray-50 flex flex-col">
            <div className="flex-shrink-0 px-6 pt-6 pb-3">
                <button onClick={onBack} className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-dark mb-4 active:scale-95 transition-transform">
                <ArrowLeft size={20} />
            </button>

                <h1 className="text-2xl font-black text-dark tracking-tight leading-tight mb-1">Como você gostaria de criar o seu evento?</h1>
                <p className="text-xs text-gray-500 mb-4 font-medium">Escolha o modo que melhor se adapta à sua necessidade.</p>
            </div>

            <div className="flex-1 min-h-0 px-6">
                <div className="space-y-3 h-full flex flex-col justify-center">
                    <button 
                        onClick={() => setSelected('guided')}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all relative overflow-hidden group flex-shrink-0 ${selected === 'guided' ? 'border-secondary bg-secondary/5' : 'border-gray-200 bg-white'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${selected === 'guided' ? 'bg-secondary text-white' : 'bg-purple-100 text-secondary'}`}>
                                <Compass size={20} />
                            </div>
                            {selected === 'guided' && <div className="bg-secondary text-white rounded-full p-1 flex-shrink-0"><Check size={14}/></div>}
                        </div>
                        <h3 className="text-sm font-black text-dark mb-0.5">Criação Guiada pela unnu</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">Deixe a unnu guiar você passo a passo na criação de um evento otimizado para conversão.</p>
                    </button>

                    <button 
                        onClick={() => setSelected('manual')}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all relative overflow-hidden group flex-shrink-0 ${selected === 'manual' ? 'border-secondary bg-secondary/5' : 'border-gray-200 bg-white'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${selected === 'manual' ? 'bg-secondary text-white' : 'bg-gray-100 text-dark'}`}>
                                <Edit3 size={20} />
                            </div>
                            {selected === 'manual' && <div className="bg-secondary text-white rounded-full p-1 flex-shrink-0"><Check size={14}/></div>}
                        </div>
                        <h3 className="text-sm font-black text-dark mb-0.5">Criação Manual</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">Configure cada detalhe do seu evento do zero, com total controle sobre lotes e materiais.</p>
                    </button>
                </div>
            </div>

            <div className="flex-shrink-0 px-6 pb-6 pt-4">
            <Button 
                fullWidth 
                variant="secondary" 
                disabled={!selected} 
                onClick={() => selected && onConfirm(selected)}
                    className="shadow-xl shadow-secondary/20 h-12 font-black text-sm"
            >
                Confirmar e Prosseguir
            </Button>
            </div>
        </div>
    );
};

// --- Guided Creation Component Wrapper ---
export const OrganizerGuidedCreation: React.FC<{ onCancel: () => void, onFinish: () => void }> = ({ onCancel, onFinish }) => {
    return <EventCreationWizard onCancel={onCancel} onFinish={onFinish} />;
};

// --- Common Components ---
export const OrganizerEventsList: React.FC<{ 
    onSelectEvent: (e: Event) => void, 
    onCreate: () => void,
    onGuide: () => void
}> = ({ onSelectEvent, onCreate, onGuide }) => {
    const [filter, setFilter] = useState<'active' | 'draft' | 'past'>('active');
    
    const filteredEvents = MOCK_EVENTS.filter(e => {
        if (filter === 'active') return e.status === 'active';
        if (filter === 'past') return e.status === 'past';
        return e.status === 'draft';
    });
    
    const displayEvents = filter === 'draft' && filteredEvents.length === 0 ? [] : filteredEvents;

    return (
        <div className="min-h-screen bg-gray-50 pb-24 relative">
            <Header 
                title="Meus Eventos" 
                rightAction={
                    <button 
                        onClick={onCreate}
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-secondary text-white shadow-lg active:scale-95 transition-transform"
                    >
                        <Plus size={24} />
                    </button>
                }
            />
            <div className="p-6">
                <div className="flex p-1 bg-gray-200 rounded-xl mb-6">
                    {(['active', 'draft', 'past'] as const).map(f => (
                        <button 
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg capitalize transition-all ${filter === f ? 'bg-white shadow-sm text-dark' : 'text-gray-500'}`}
                        >
                            {f === 'active' ? 'Ativos' : f === 'draft' ? 'Rascunhos' : 'Passados'}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    {displayEvents.length > 0 ? displayEvents.map(event => (
                        <div key={event.id} onClick={() => onSelectEvent(event)} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex gap-4 active:scale-[0.98] transition-transform">
                            <img src={event.image} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-dark text-sm line-clamp-1">{event.title}</h4>
                                    {event.isRecommended && <Star size={12} className="text-secondary" />}
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{event.date} {event.endDate ? `até ${event.endDate}` : ''} • {event.time.split(' - ')[0]}</p>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-1 text-xs font-bold text-gray-600 bg-gray-50 px-2 py-0.5 rounded">
                                        <Users size={10} /> {event.attendeesCount}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                        <DollarSign size={10} /> R$ {(event.price * event.attendeesCount).toLocaleString('pt-BR')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-12 opacity-50">
                            <Calendar size={48} className="mx-auto mb-2 text-gray-300" />
                            <p className="text-sm font-bold text-gray-400">Nenhum evento encontrado</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const OrganizerGuide: React.FC<{ onBack: () => void, onCreate: () => void }> = ({ onBack, onCreate }) => {
    return (
        <div className="min-h-screen bg-white p-6 flex flex-col items-center justify-center text-center">
            <div className="w-32 h-32 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary animate-pulse">
                <Rocket size={48} />
            </div>
            <h2 className="text-2xl font-black text-dark mb-2">Vamos criar seu evento?</h2>
            <p className="text-gray-500 mb-8 max-w-xs">A unnu oferece ferramentas poderosas para você gerenciar desde a venda até o pós-evento.</p>
            <div className="space-y-3 w-full max-w-sm">
                <Button fullWidth onClick={onCreate}>Começar Agora</Button>
                <Button fullWidth variant="ghost" onClick={onBack}>Voltar ao Dashboard</Button>
            </div>
        </div>
    );
};

// Helper: Generate array of dates between start and end
const generateDateRange = (startDate: string, endDate: string): string[] => {
    if (!startDate || !endDate) return [startDate || ''];
    const dates: string[] = [];
    const current = new Date(startDate);
    const end = new Date(endDate);
    
    // Safety check to prevent infinite loops or huge arrays
    if (end < current) return [startDate];
    
    while (current <= end) {
        dates.push(current.toISOString().split('T')[0]);
        current.setDate(current.getDate() + 1);
    }
    return dates;
};

// --- Full Manual Creation Component ---
export const OrganizerCreateEvent: React.FC<{ onCancel: () => void, initialEvent?: Event | null }> = ({ onCancel, initialEvent }) => {
    const [step, setStep] = useState(1);
    const [showPreview, setShowPreview] = useState(false);
    const [previewMode, setPreviewMode] = useState<'details' | 'ticket' | 'post_event'>('details');
    const isEditMode = !!initialEvent;
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [noSchedule, setNoSchedule] = useState(false);
    
    // Multi-day & Timing Logic
    const [isMultiDay, setIsMultiDay] = useState(!!initialEvent?.endDate);
    const [applySameTime, setApplySameTime] = useState(true);
    const [scheduleDayTab, setScheduleDayTab] = useState(0); // Index of the selected day for schedule

    const [ticketBatches, setTicketBatches] = useState([
        { id: 'b1', title: 'Lote 1', isSingle: false, startDate: '', tickets: [{ id: 't1', title: '', price: 0, qty: 0, benefits: [] as string[] }] }
    ]);

    const [draftEvent, setDraftEvent] = useState<Partial<Event>>(initialEvent || {
        title: '',
        category: 'Geral',
        tags: [],
        targetAudience: '',
        date: '',
        endDate: '',
        time: '',
        daysConfig: [],
        location: '',
        description: '',
        price: 0,
        image: '',
        organizerName: 'Sua Organização',
        attendeesCount: 0,
        isNetworkingEnabled: false,
        customization: { primaryColor: '#503A88', backgroundColor: '#ffffff', textColor: '#0e0e0e' },
        preEventMaterials: [],
        postEventMaterials: [],
        schedule: [],
        supportWhatsapp: '',
        supportEmail: '',
        supportHours: '',
        publishDate: '',
        eventType: 'presencial',
        visibility: 'public',
        privatePassword: '',
        privateInviteList: [],
        onlinePlatform: '',
        onlineLink: '',
        onlineAccessInstructions: ''
    });

    const [newMaterial, setNewMaterial] = useState<Material>({ title: '', type: 'pdf', url: '' });
    const [newScheduleItem, setNewScheduleItem] = useState<{ time: string, title: string, speaker: string }>({ time: '', title: '', speaker: '' });
    const [customTag, setCustomTag] = useState('');
    const [benefitInputs, setBenefitInputs] = useState<Record<string, string>>({});

    const availableTags = ['Workshop', 'Palestra', 'Curso', 'Mentoria', 'Networking', 'Online', 'Presencial', 'Startups', 'Finanças', 'Tecnologia', 'Marketing', 'Saúde'];
    const allExistingBenefits: string[] = Array.from(new Set(ticketBatches.flatMap(b => b.tickets.flatMap(t => t.benefits))));

    const eventDays = React.useMemo(() => {
        if (!draftEvent.date) return [];
        if (!isMultiDay || !draftEvent.endDate) return [draftEvent.date];
        return generateDateRange(draftEvent.date, draftEvent.endDate);
    }, [draftEvent.date, draftEvent.endDate, isMultiDay]);

    // Initialize daysConfig when days change
    useEffect(() => {
        const currentConfig = draftEvent.daysConfig || [];
        const newConfig = eventDays.map(date => {
            const existing = currentConfig.find(c => c.date === date);
            return existing || { date, startTime: '', endTime: '' };
        });
        
        // If applySameTime is true, sync all to the first one (or keep as is if creating)
        if (applySameTime && newConfig.length > 0) {
            const first = newConfig[0];
            newConfig.forEach(c => { c.startTime = first.startTime; c.endTime = first.endTime; });
        }

        setDraftEvent(prev => ({ ...prev, daysConfig: newConfig }));
    }, [eventDays.length, applySameTime]);

    const updateDraft = (key: keyof Event, value: any) => {
        setDraftEvent(prev => ({ ...prev, [key]: value }));
    };

    const updateDayConfig = (index: number, field: 'startTime' | 'endTime', value: string) => {
        const newConfig = [...(draftEvent.daysConfig || [])];
        
        if (applySameTime) {
            // Update all
            newConfig.forEach(c => c[field] = value);
        } else {
            // Update specific
            if (newConfig[index]) newConfig[index][field] = value;
        }
        
        setDraftEvent(prev => ({ ...prev, daysConfig: newConfig }));
        
        // Update main display string (time)
        if (newConfig.length > 0) {
            const start = newConfig[0].startTime;
            const end = newConfig[0].endTime;
            if (start && end) updateDraft('time', `${start} - ${end}`);
        }
    };

    const toggleTag = (tag: string) => {
        const currentTags = draftEvent.tags || [];
        const newTags = currentTags.includes(tag) ? currentTags.filter(t => t !== tag) : [...currentTags, tag];
        updateDraft('tags', newTags);
        if (newTags.length > 0) updateDraft('category', newTags[0]);
    };

    const addCustomTag = () => {
        if (!customTag.trim()) return;
        toggleTag(customTag.trim());
        setCustomTag('');
    };

    const addMaterial = (period: 'pre' | 'post') => {
        if (!newMaterial.title || !newMaterial.url) return;
        const listKey = period === 'pre' ? 'preEventMaterials' : 'postEventMaterials';
        updateDraft(listKey, [...(draftEvent[listKey] || []), newMaterial]);
        setNewMaterial({ title: '', type: 'pdf', url: '' });
    };

    const removeMaterial = (period: 'pre' | 'post', idx: number) => {
        const listKey = period === 'pre' ? 'preEventMaterials' : 'postEventMaterials';
        updateDraft(listKey, (draftEvent[listKey] || []).filter((_, i) => i !== idx));
    };

    const addScheduleItem = () => {
        if (!newScheduleItem.time || !newScheduleItem.title) return;
        const currentSchedule = draftEvent.schedule || [];
        const selectedDate = eventDays[scheduleDayTab];
        
        const newItem = { ...newScheduleItem, date: selectedDate };
        
        const sortedSchedule = [...currentSchedule, newItem].sort((a,b) => a.time.localeCompare(b.time));
        updateDraft('schedule', sortedSchedule);
        setNewScheduleItem({ time: '', title: '', speaker: '' });
    };

    const removeScheduleItem = (idx: number) => {
        updateDraft('schedule', (draftEvent.schedule || []).filter((_, i) => i !== idx));
    }

    const addBatch = () => {
        const newBatchId = `b${ticketBatches.length + 1}`;
        setTicketBatches([...ticketBatches, { 
            id: newBatchId, 
            title: `Lote ${ticketBatches.length + 1}`, 
            isSingle: false, 
            startDate: '', // Data de virada do lote
            tickets: [{ id: `t${newBatchId}_1`, title: '', price: 0, qty: 0, benefits: [] as string[] }] 
        }]);
    };

    const updateBatchField = (batchIndex: number, field: string, value: any) => {
        const newBatches = [...ticketBatches];
        newBatches[batchIndex] = { ...newBatches[batchIndex], [field]: value };
        setTicketBatches(newBatches);
    };

    const addTicketToBatch = (batchIndex: number) => {
        const newBatches = [...ticketBatches];
        const batch = newBatches[batchIndex];
        batch.tickets.push({ id: `t${batch.id}_${batch.tickets.length + 1}`, title: '', price: 0, qty: 0, benefits: [] });
        setTicketBatches(newBatches);
    };

    const updateTicketField = (batchIndex: number, ticketIndex: number, field: string, value: any) => {
        const newBatches = [...ticketBatches];
        newBatches[batchIndex].tickets[ticketIndex] = { ...newBatches[batchIndex].tickets[ticketIndex], [field]: value };
        setTicketBatches(newBatches);
    };

    const removeTicket = (batchIndex: number, ticketIndex: number) => {
        const newBatches = [...ticketBatches];
        if (newBatches[batchIndex].tickets.length > 1) {
            newBatches[batchIndex].tickets = newBatches[batchIndex].tickets.filter((_, i) => i !== ticketIndex);
            setTicketBatches(newBatches);
        }
    };

    const removeBatch = (batchIndex: number) => {
        if(ticketBatches.length > 1) setTicketBatches(ticketBatches.filter((_, i) => i !== batchIndex));
    };

    const toggleBenefitToTicket = (batchIdx: number, ticketIdx: number, benefit: string) => {
        const newBatches = [...ticketBatches];
        const currentBenefits = newBatches[batchIdx].tickets[ticketIdx].benefits;
        if (currentBenefits.includes(benefit)) {
            newBatches[batchIdx].tickets[ticketIdx].benefits = currentBenefits.filter(b => b !== benefit);
        } else {
            newBatches[batchIdx].tickets[ticketIdx].benefits = [...currentBenefits, benefit];
        }
        setTicketBatches(newBatches);
    };

    const getPendingFields = (): string[] => {
        const pending: string[] = [];
        if (!draftEvent.title) pending.push('Nome do Evento');
        if (!draftEvent.image) pending.push('Imagem de Capa');
        if (!draftEvent.date) pending.push('Data de Início');
        if (isMultiDay && !draftEvent.endDate) pending.push('Data de Término');
        if (!draftEvent.daysConfig?.[0]?.startTime) pending.push('Horário de Início');
        
        // Validação condicional para local
        if ((draftEvent.eventType === 'presencial' || draftEvent.eventType === 'hibrido') && !draftEvent.location) {
            pending.push('Local / Endereço');
        }
        
        // Validação condicional para eventos online/híbrido
        if ((draftEvent.eventType === 'online' || draftEvent.eventType === 'hibrido')) {
            if (!draftEvent.onlineLink) pending.push('Link de Acesso Online');
            if (!draftEvent.onlinePlatform) pending.push('Plataforma Online');
        }
        
        if (!draftEvent.description) pending.push('Descrição');
        if (!draftEvent.publishDate) pending.push('Data de publicação');
        if (!draftEvent.supportWhatsapp && !draftEvent.supportEmail) pending.push('Canais de suporte');
        
        const hasValidTicket = ticketBatches.some(b => b.tickets.some(t => t.title && t.qty > 0));
        if (!hasValidTicket) pending.push('Pelo menos um ingresso válido');
        
        return pending;
    };

    const missingFields = getPendingFields();
    const canSaveDraft = true;

    if (showPreview) {
        const previewTiers: TicketTier[] = ticketBatches.flatMap(batch => 
            batch.tickets.map(t => ({
                id: t.id,
                title: t.title || 'Ingresso Sem Nome',
                batch: batch.isSingle ? '' : batch.title,
                price: t.price || 0,
                description: t.benefits.join(', '),
                includedBenefits: [],
                status: 'available'
            }))
        );

        const previewEventData: Event = {
            ...(draftEvent as Event),
            ticketTiers: previewTiers,
            title: draftEvent.title || 'Evento Sem Título',
            date: draftEvent.date || 'Data a definir',
            endDate: draftEvent.endDate,
            time: draftEvent.time || 'Horário a definir',
            location: draftEvent.location || 'Local a definir',
            image: draftEvent.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            organizerName: draftEvent.organizerName || 'Organizador',
            attendeesCount: 0,
            daysConfig: draftEvent.daysConfig || [],
        };

        const mockTicket: Ticket = {
            id: 'preview-ticket',
            eventId: 'preview',
            eventTitle: previewEventData.title,
            holderName: 'Nome do Participante',
            type: previewTiers[0]?.title || 'Ingresso Padrão',
            qrCodeData: 'preview',
            status: 'valid',
            date: previewEventData.date
        };

        const renderPreviewContent = () => {
            switch(previewMode) {
                case 'details': return <EventDetails event={previewEventData} onBack={() => setShowPreview(false)} isPreview={true} onBuy={() => {}} />;
                case 'ticket': return <TicketDetail ticket={mockTicket} onBack={() => setShowPreview(false)} onViewQRCode={() => {}} eventData={previewEventData} />;
                case 'post_event': return <AttendeePostEvent event={previewEventData} onBack={() => setShowPreview(false)} />;
            }
        };

        const getPreviewHelpText = () => {
            switch (previewMode) {
                case 'details': return 'Esta é a página de vendas que seus participantes verão.';
                case 'ticket': return 'Este é o ingresso digital que o participante recebe após a compra.';
                case 'post_event': return 'Esta área contém materiais exclusivos para quem foi ao evento.';
                default: return 'Visualização de prévia do evento.';
            }
        };

        return (
            <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in fade-in duration-300">
                {/* Diagonal Watermark */}
                <div className="absolute inset-0 pointer-events-none z-[105] flex items-center justify-center opacity-[0.04] overflow-hidden select-none">
                    <div className="text-dark font-black text-[12rem] -rotate-[35deg] whitespace-nowrap uppercase">
                        Rascunho Rascunho Rascunho
                    </div>
                </div>

                {/* Preview Control Bar Stack */}
                <div className="z-[120]">
                    <div className="bg-dark/95 backdrop-blur-md pt-8 pb-4 px-6 border-b border-white/10 shadow-lg relative z-20">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center text-white shadow-lg shadow-secondary/30">
                                    <Eye size={16} />
                                </div>
                                <div>
                                    <span className="block text-white text-xs font-black uppercase tracking-wider leading-none">Visão de Prévia</span>
                                    <span className="text-white/40 text-xs font-bold uppercase mt-0.5 block">Modo Rascunho unnu</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => setShowPreview(false)} 
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center transition-all active:scale-95"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        
                        <div className="bg-white/5 p-1 rounded-xl flex gap-1 shadow-inner border border-white/5">
                            <button 
                                onClick={() => setPreviewMode('details')} 
                                className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${previewMode === 'details' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Loja
                            </button>
                            <button 
                                onClick={() => setPreviewMode('ticket')} 
                                className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${previewMode === 'ticket' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Ingresso
                            </button>
                            <button 
                                onClick={() => setPreviewMode('post_event')} 
                                className={`flex-1 px-3 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${previewMode === 'post_event' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Pós-Evento
                            </button>
                        </div>
                    </div>
                    
                    {/* Purple Info Strip (Moved from bottom) */}
                    <div className="bg-secondary p-2 text-center relative z-10 shadow-md transition-all">
                        <p className="text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2">
                            <Info size={10} /> {getPreviewHelpText()}
                        </p>
                    </div>
                </div>

                {/* Content Container */}
                <div className="flex-1 overflow-y-auto no-scrollbar relative z-[110] bg-gray-50">
                    {renderPreviewContent()}
                </div>
                
                {/* Draft Footer Status (Styled like top strip) */}
                <div className="bg-secondary p-3 text-center z-[120] shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
                    <p className="text-white text-xs font-black uppercase tracking-[0.2em]">
                        Rascunho
                    </p>
                </div>
            </div>
        );
    }

    const hasSingleBatch = ticketBatches.some(b => b.isSingle);

    return (
        <div className="min-h-screen bg-background flex flex-col pt-12 pb-24">
            <div className="px-6 mb-6">
                 <div className="flex items-center justify-between mb-4">
                    <button onClick={onCancel} className="text-sm text-gray-500 font-semibold hover:text-gray-700 transition-colors">Cancelar</button>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setShowPreview(true)} className="p-2.5 bg-secondary/10 rounded-xl text-secondary hover:bg-secondary/20 transition-colors shadow-sm" title="Visualizar como Participante"><Eye size={18} /></button>
                        <div className="px-3 py-1.5 bg-secondary/10 rounded-lg">
                            <span className="text-xs font-bold text-secondary">Passo {step} de 7</span>
                    </div>
                 </div>
                 </div>
                 <h1 className="text-2xl font-black text-dark">{isEditMode ? 'Editar Evento' : 'Criar Novo Evento'}</h1>
            </div>

            <div className="flex-1 px-6">
                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Imagem de Capa</label>
                            <div className="h-48 w-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:border-secondary hover:bg-gradient-to-br hover:from-secondary/5 hover:to-secondary/10 transition-all relative overflow-hidden group shadow-sm" onClick={() => fileInputRef.current?.click()}>
                                {draftEvent.image ? (
                                    <>
                                        <img src={draftEvent.image} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-secondary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="bg-white px-4 py-2 rounded-xl shadow-lg">
                                                <span className="text-secondary font-bold text-sm flex items-center gap-2">
                                                    <ImageIcon size={16} />
                                                    Alterar Imagem
                                                </span>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-secondary/20 transition-colors">
                                            <ImageIcon size={32} className="text-secondary" />
                                        </div>
                                        <span className="text-sm font-bold text-gray-600">Toque para enviar imagem</span>
                                        <span className="text-xs text-gray-400 mt-1">Recomendado: 16:9 (1920x1080)</span>
                                    </>
                                )}
                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
                                    if(e.target.files?.[0]) updateDraft('image', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop')
                                }}/>
                            </div>
                        </div>

                        <Input label="Nome do Evento" placeholder="Ex: Masterclass de Vendas" defaultValue={draftEvent.title} onChange={e => updateDraft('title', e.target.value)} className="focus:!border-secondary focus:!ring-secondary" />
                        
                        {/* Tags and Audience inputs omitted for brevity, same as before */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Categorias (Tags)</label>
                            <div className="flex flex-wrap gap-2 mb-3">
                                {draftEvent.tags?.map(tag => (
                                    <span key={tag} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-secondary text-white shadow-sm">
                                        {tag}
                                        <button onClick={() => toggleTag(tag)} className="ml-2 hover:text-secondary-light transition-colors"><X size={12} /></button>
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-2 mb-3">
                                <input className="flex-1 bg-white border border-gray-200 text-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all" placeholder="Adicionar tag personalizada..." value={customTag} onChange={e => setCustomTag(e.target.value)} onKeyPress={e => e.key === 'Enter' && addCustomTag()}/>
                                <button onClick={addCustomTag} className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center text-white hover:bg-secondary-dark shadow-sm transition-all active:scale-95"><Plus size={20} /></button>
                            </div>
                            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                                {availableTags.map(tag => (
                                    <button key={tag} onClick={() => toggleTag(tag)} className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border-2 transition-all min-h-[44px] shadow-sm ${draftEvent.tags?.includes(tag) ? 'bg-secondary border-secondary text-white shadow-md' : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50 hover:text-secondary'}`}>{tag}</button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-baseline mb-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Público Alvo</label>
                                <span className={`text-xs font-bold ${draftEvent.targetAudience?.length === 60 ? 'text-red-500' : 'text-gray-400'}`}>{draftEvent.targetAudience?.length || 0}/60</span>
                            </div>
                            <input className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary transition-colors" placeholder="Ex: Para especialistas em consórcio." maxLength={60} value={draftEvent.targetAudience || ''} onChange={e => updateDraft('targetAudience', e.target.value)}/>
                        </div>

                        {/* Updated Date & Time Logic */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-2xl border border-gray-200 shadow-sm">
                            <div className="flex items-center gap-2 mb-4">
                                <input 
                                    type="checkbox" 
                                    id="multiDay"
                                    className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary"
                                    checked={isMultiDay}
                                    onChange={(e) => {
                                        setIsMultiDay(e.target.checked);
                                        if (!e.target.checked) updateDraft('endDate', '');
                                    }}
                                />
                                <label htmlFor="multiDay" className="text-sm font-medium text-dark cursor-pointer">
                                    Este evento dura mais de um dia?
                                </label>
                            </div>

                            <div className={`grid ${isMultiDay ? 'grid-cols-2' : 'grid-cols-1'} gap-4 mb-4`}>
                                 <Input 
                                    label={isMultiDay ? "Data de Início" : "Data do Evento"} 
                                    type="date" 
                                    defaultValue={draftEvent.date} 
                                    onChange={e => updateDraft('date', e.target.value)} 
                                    className="focus:!border-secondary focus:!ring-secondary bg-white" 
                                />
                                {isMultiDay && (
                                    <Input 
                                        label="Data de Término" 
                                        type="date" 
                                        defaultValue={draftEvent.endDate} 
                                        onChange={e => updateDraft('endDate', e.target.value)} 
                                        className="focus:!border-secondary focus:!ring-secondary bg-white" 
                                    />
                                )}
                            </div>

                            {/* Time Configuration */}
                            {draftEvent.date && (
                                <div>
                                    {isMultiDay && (
                                        <div className="flex items-center gap-2 mb-3">
                                            <input 
                                                type="checkbox" 
                                                id="sameTime"
                                                className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary"
                                                checked={applySameTime}
                                                onChange={(e) => setApplySameTime(e.target.checked)}
                                            />
                                            <label htmlFor="sameTime" className="text-xs font-bold text-gray-500 cursor-pointer uppercase">
                                                Mesmo horário para todos os dias
                                            </label>
                                        </div>
                                    )}

                                    {applySameTime ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input label="Hora de Início" type="time" value={draftEvent.daysConfig?.[0]?.startTime || ''} onChange={e => updateDayConfig(0, 'startTime', e.target.value)} className="bg-white focus:!border-secondary" />
                                            <Input label="Hora de Término" type="time" value={draftEvent.daysConfig?.[0]?.endTime || ''} onChange={e => updateDayConfig(0, 'endTime', e.target.value)} className="bg-white focus:!border-secondary" />
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {eventDays.map((day, idx) => (
                                                <div key={idx} className="flex gap-2 items-center bg-white p-2 rounded-lg border border-gray-200">
                                                    <div className="w-20 text-xs font-bold text-gray-500 text-center uppercase">
                                                        {new Date(day).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short'})}
                                                    </div>
                                                    <Input type="time" className="h-8 text-xs bg-gray-50" value={draftEvent.daysConfig?.[idx]?.startTime || ''} onChange={e => updateDayConfig(idx, 'startTime', e.target.value)} />
                                                    <span className="text-gray-400 text-xs">até</span>
                                                    <Input type="time" className="h-8 text-xs bg-gray-50" value={draftEvent.daysConfig?.[idx]?.endTime || ''} onChange={e => updateDayConfig(idx, 'endTime', e.target.value)} />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Tipo de Evento */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Tipo de Evento</label>
                            <div className="grid grid-cols-3 gap-2">
                                {(['presencial', 'online', 'hibrido'] as const).map(type => (
                                    <button
                                        key={type}
                                        onClick={() => updateDraft('eventType', type)}
                                        className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 min-h-[80px] ${
                                            draftEvent.eventType === type
                                                ? 'bg-secondary border-secondary text-white shadow-md'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50'
                                        }`}
                                    >
                                        {type === 'presencial' && <Building2 size={20} />}
                                        {type === 'online' && <Monitor size={20} />}
                                        {type === 'hibrido' && <Globe size={20} />}
                                        <span className="text-xs font-bold capitalize">{type === 'hibrido' ? 'Híbrido' : type}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Campos condicionais para eventos online/híbrido */}
                        {(draftEvent.eventType === 'online' || draftEvent.eventType === 'hibrido') && (
                            <div className="bg-secondary/5 p-4 rounded-xl border border-secondary/20 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="flex items-center gap-2 mb-2">
                                    <Monitor size={16} className="text-secondary" />
                                    <label className="text-xs font-bold text-secondary uppercase">Informações de Acesso Online</label>
                                </div>
                                
                                <Input
                                    label="Plataforma"
                                    placeholder="Ex: Zoom, Google Meet, Teams"
                                    value={draftEvent.onlinePlatform || ''}
                                    onChange={e => updateDraft('onlinePlatform', e.target.value)}
                                    className="bg-white focus:!border-secondary focus:!ring-secondary"
                                    icon={<Monitor size={16} />}
                                />
                                
                                <Input
                                    label="Link de Acesso"
                                    placeholder="https://..."
                                    value={draftEvent.onlineLink || ''}
                                    onChange={e => updateDraft('onlineLink', e.target.value)}
                                    className="bg-white focus:!border-secondary focus:!ring-secondary"
                                    icon={<LinkIcon size={16} />}
                                />
                                
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Instruções de Acesso</label>
                                    <textarea
                                        className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary h-24 text-sm"
                                        placeholder="Ex: Acesse o link 10 minutos antes. Use o nome completo para identificação."
                                        value={draftEvent.onlineAccessInstructions || ''}
                                        onChange={e => updateDraft('onlineAccessInstructions', e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Local - condicional para presencial/híbrido */}
                        {(draftEvent.eventType === 'presencial' || draftEvent.eventType === 'hibrido') && (
                            <Input 
                                label="Local / Endereço" 
                                placeholder={draftEvent.eventType === 'hibrido' ? "Endereço físico do evento" : "Endereço completo do evento"} 
                                defaultValue={draftEvent.location} 
                                onChange={e => updateDraft('location', e.target.value)} 
                                className="focus:!border-secondary focus:!ring-secondary"
                                icon={<MapPin size={16} />}
                            />
                        )}

                        {/* Visibilidade do Evento */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Visibilidade do Evento</label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => updateDraft('visibility', 'public')}
                                    className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 min-h-[60px] ${
                                        draftEvent.visibility === 'public'
                                            ? 'bg-secondary border-secondary text-white shadow-md'
                                            : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50'
                                    }`}
                                >
                                    <Globe size={18} />
                                    <span className="text-xs font-bold">Público</span>
                                </button>
                                <button
                                    onClick={() => updateDraft('visibility', 'private')}
                                    className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 min-h-[60px] ${
                                        draftEvent.visibility === 'private'
                                            ? 'bg-secondary border-secondary text-white shadow-md'
                                            : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50'
                                    }`}
                                >
                                    <Lock size={18} />
                                    <span className="text-xs font-bold">Privado</span>
                                </button>
                            </div>
                        </div>

                        {/* Campos condicionais para eventos privados */}
                        {draftEvent.visibility === 'private' && (
                            <div className="bg-secondary/5 p-4 rounded-xl border border-secondary/20 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="flex items-center gap-2 mb-2">
                                    <Lock size={16} className="text-secondary" />
                                    <label className="text-xs font-bold text-secondary uppercase">Configurações de Evento Privado</label>
                                </div>
                                
                                <Input
                                    label="Senha de Acesso (Opcional)"
                                    type="password"
                                    placeholder="Digite uma senha para o evento"
                                    value={draftEvent.privatePassword || ''}
                                    onChange={e => updateDraft('privatePassword', e.target.value)}
                                    className="bg-white focus:!border-secondary focus:!ring-secondary"
                                    icon={<Lock size={16} />}
                                />
                                
                                {/* Link de Compartilhamento */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Link de Compartilhamento</label>
                                    <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-2 mb-2">
                                        <input
                                            type="text"
                                            readOnly
                                            value={draftEvent.privateShareLink || `https://unnu.app/evento/${initialEvent?.id || 'novo'}/privado/${btoa(`${Date.now()}`).slice(0, 12)}`}
                                            className="flex-1 bg-transparent text-xs font-mono text-secondary focus:outline-none"
                                        />
                                        <button
                                            onClick={() => {
                                                const link = draftEvent.privateShareLink || `https://unnu.app/evento/${initialEvent?.id || 'novo'}/privado/${btoa(`${Date.now()}`).slice(0, 12)}`;
                                                navigator.clipboard.writeText(link);
                                                alert('Link copiado!');
                                            }}
                                            className="p-2 bg-secondary text-white rounded-lg hover:bg-secondary-dark transition-colors"
                                            title="Copiar link"
                                        >
                                            <Copy size={16} />
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-400">Apenas pessoas com este link poderão ver e comprar ingressos. O evento não aparecerá no app para quem não tiver o link.</p>
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Lista de Convidados (Opcional)</label>
                                    
                                    {/* Upload CSV */}
                                    <div className="mb-3">
                                        <input
                                            type="file"
                                            accept=".csv"
                                            id="csv-upload"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onload = (event) => {
                                                        const text = event.target?.result as string;
                                                        const lines = text.split('\n').filter(line => line.trim());
                                                        const emails: string[] = [];
                                                        lines.forEach((line, idx) => {
                                                            if (idx === 0) return; // Skip header
                                                            const [name, email] = line.split(',').map(s => s.trim());
                                                            if (email && email.includes('@')) {
                                                                emails.push(email);
                                                            }
                                                        });
                                                        if (emails.length > 0) {
                                                            const currentList = draftEvent.privateInviteList || [];
                                                            updateDraft('privateInviteList', [...currentList, ...emails]);
                                                            alert(`${emails.length} convidados importados do CSV!`);
                                                        }
                                                    };
                                                    reader.readAsText(file);
                                                }
                                            }}
                                        />
                                        <label
                                            htmlFor="csv-upload"
                                            className="flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors"
                                        >
                                            <Paperclip size={16} className="text-gray-400" />
                                            <span className="text-xs font-medium text-gray-600">Importar CSV (nome, email)</span>
                                        </label>
                                    </div>
                                    
                                    <div className="space-y-2 mb-2">
                                        {(draftEvent.privateInviteList || []).map((email, idx) => (
                                            <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200">
                                                <Mail size={14} className="text-gray-400" />
                                                <span className="text-sm flex-1">{email}</span>
                                                <button
                                                    onClick={() => {
                                                        const newList = (draftEvent.privateInviteList || []).filter((_, i) => i !== idx);
                                                        updateDraft('privateInviteList', newList);
                                                    }}
                                                    className="text-gray-300 hover:text-red-500 p-1"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="email"
                                            className="flex-1 bg-white border border-gray-200 text-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-secondary"
                                            placeholder="email@exemplo.com ou telefone"
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter') {
                                                    const input = e.target as HTMLInputElement;
                                                    if (input.value.trim()) {
                                                        const newList = [...(draftEvent.privateInviteList || []), input.value.trim()];
                                                        updateDraft('privateInviteList', newList);
                                                        input.value = '';
                                                    }
                                                }
                                            }}
                                        />
                                        <button
                                            onClick={(e) => {
                                                const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                                                if (input?.value.trim()) {
                                                    const newList = [...(draftEvent.privateInviteList || []), input.value.trim()];
                                                    updateDraft('privateInviteList', newList);
                                                    input.value = '';
                                                }
                                            }}
                                            className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white hover:bg-secondary-dark transition-colors"
                                        >
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2">Adicione emails ou telefones manualmente ou importe um CSV com colunas: nome, email</p>
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Descrição Detalhada</label>
                            <textarea className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary h-32" placeholder="Descreva seu evento..." defaultValue={draftEvent.description} onChange={e => updateDraft('description', e.target.value)}/>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-black text-dark mb-1">Cronograma</h3>
                                <p className="text-xs text-gray-500">Organize as atividades do seu evento</p>
                            </div>
                            <button 
                                onClick={() => {
                                    setNoSchedule(!noSchedule);
                                    if (!noSchedule) updateDraft('schedule', []);
                                }}
                                className={`text-xs font-semibold px-4 py-2 rounded-xl border-2 transition-all flex items-center gap-2 min-h-[44px] shadow-sm ${
                                    noSchedule 
                                        ? 'bg-secondary text-white border-secondary shadow-md' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-secondary/50'
                                }`}
                            >
                                {noSchedule ? <Check size={14}/> : <CalendarOff size={14}/>}
                                Sem cronograma
                            </button>
                        </div>
                        
                        {!noSchedule ? (
                            <>
                                <p className="text-xs text-gray-500 -mt-4 mb-4">Adicione as atividades principais do evento.</p>
                                
                                {isMultiDay && (
                                    <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 border-b border-gray-200 pb-1">
                                        {eventDays.map((day, idx) => (
                                            <button 
                                                key={day}
                                                onClick={() => setScheduleDayTab(idx)}
                                                className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-colors whitespace-nowrap ${scheduleDayTab === idx ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                            >
                                                Dia {idx + 1} ({new Date(day).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'})})
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-2xl border border-gray-200 mb-6 shadow-sm">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                                            <Plus size={16} className="text-white" />
                                        </div>
                                        <h4 className="text-sm font-bold text-dark">Nova Atividade {isMultiDay ? `- Dia ${new Date(eventDays[scheduleDayTab]).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'})}` : ''}</h4>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex gap-4">
                                            <div className="w-1/3">
                                                <Input type="time" label="Horário" value={newScheduleItem.time} onChange={e => setNewScheduleItem({...newScheduleItem, time: e.target.value})} className="focus:!border-secondary focus:!ring-secondary" />
                                            </div>
                                            <div className="flex-1">
                                                <Input label="Título da Atividade" placeholder="Ex: Credenciamento" value={newScheduleItem.title} onChange={e => setNewScheduleItem({...newScheduleItem, title: e.target.value})} className="focus:!border-secondary focus:!ring-secondary" />
                                            </div>
                                        </div>
                                        <Input label="Palestrante / Responsável (Opcional)" placeholder="Ex: João Silva" value={newScheduleItem.speaker} onChange={e => setNewScheduleItem({...newScheduleItem, speaker: e.target.value})} className="focus:!border-secondary focus:!ring-secondary" />
                                        <Button 
                                            fullWidth 
                                            variant="secondary" 
                                            onClick={addScheduleItem} 
                                            disabled={!newScheduleItem.time || !newScheduleItem.title} 
                                            className="h-12 text-sm font-bold shadow-md shadow-secondary/20 hover:shadow-lg hover:shadow-secondary/30 transition-all mt-2"
                                        >
                                            Adicionar ao Cronograma
                                        </Button>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 pl-2">Prévia do Cronograma</h4>
                                    <div className="relative pl-2">
                                        <div className="absolute left-[15px] top-2 bottom-6 w-0.5 bg-gray-200"></div>
                                        {draftEvent.schedule
                                            ?.filter(s => !isMultiDay || s.date === eventDays[scheduleDayTab])
                                            .map((item, idx) => (
                                            <div key={idx} className="relative pl-10 pb-6 group">
                                                <div className="absolute left-0 top-1 w-8 h-8 bg-white border-2 border-secondary rounded-full flex items-center justify-center z-10 shadow-sm">
                                                    <div className="w-2.5 h-2.5 bg-secondary rounded-full"></div>
                                                </div>
                                                <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm flex justify-between items-start transition-all hover:border-secondary/30">
                                                    <div>
                                                        <div className="text-xs font-black text-secondary mb-0.5">{item.time}</div>
                                                        <div className="text-sm font-bold text-dark">{item.title}</div>
                                                        {item.speaker && <div className="text-xs text-gray-500 mt-0.5">{item.speaker}</div>}
                                                    </div>
                                                    <button onClick={() => removeScheduleItem(draftEvent.schedule!.indexOf(item))} className="text-gray-300 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Remover item"><Trash2 size={16} /></button>
                                                </div>
                                            </div>
                                        ))}
                                        {(!draftEvent.schedule?.some(s => !isMultiDay || s.date === eventDays[scheduleDayTab])) && <div className="text-center py-8 text-gray-400 text-sm italic ml-8 border-2 border-dashed border-gray-100 rounded-xl">Nenhuma atividade neste dia.</div>}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="bg-gray-50 rounded-2xl p-12 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 opacity-60">
                                <CalendarOff size={48} className="text-gray-300 mb-4" />
                                <p className="text-sm font-bold text-gray-400 max-w-[200px]">Você optou por não exibir um cronograma para este evento.</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Steps 3, 4, 5, 6, 7 ... (unchanged content) */}
                {step === 3 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <h3 className="text-xl font-black text-dark mb-1">Materiais do Evento</h3>
                            <p className="text-xs text-gray-500">Adicione apostilas, vídeos ou links importantes para os participantes.</p>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-2xl border border-gray-200 mb-6 shadow-sm">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                                    <Plus size={16} className="text-white" />
                                </div>
                                <h4 className="text-sm font-bold text-dark">Novo Material</h4>
                            </div>
                            <div className="space-y-3">
                                <Input label="Título" placeholder="Ex: Apostila PDF" value={newMaterial.title} onChange={e => setNewMaterial({...newMaterial, title: e.target.value})} className="focus:!border-secondary focus:!ring-secondary" />
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Tipo de Conteúdo</label>
                                    <div className="flex gap-2 mb-3">
                                        {(['pdf', 'video', 'link'] as const).map(t => (
                                            <button key={t} onClick={() => setNewMaterial({...newMaterial, type: t, url: ''})} className={`flex-1 py-2 text-xs font-bold rounded-lg border capitalize ${newMaterial.type === t ? 'bg-white border-secondary text-secondary shadow-sm' : 'bg-transparent border-gray-200 text-gray-500'}`}>{t === 'link' ? 'Link Externo' : t}</button>
                                        ))}
                                    </div>
                                    <div className="animate-in fade-in duration-300">
                                        {newMaterial.type === 'pdf' ? (
                                            <div>
                                                <input type="file" accept="application/pdf" ref={fileInputRef} className="hidden" onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if(file) setNewMaterial({...newMaterial, url: file.name, size: (file.size/1024/1024).toFixed(1) + ' MB'})
                                                }}/>
                                                <div onClick={() => fileInputRef.current?.click()} className={`w-full h-12 border rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors ${newMaterial.url ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-300 hover:bg-gray-50 text-gray-500'}`}>
                                                    {newMaterial.url ? <><CheckCircle size={18} /> <span className="text-sm font-bold truncate px-2">{newMaterial.url}</span></> : <><Paperclip size={18} /> <span className="text-sm">Escolher PDF do Dispositivo</span></>}
                                                </div>
                                            </div>
                                        ) : (
                                            <Input label={newMaterial.type === 'video' ? "Link do Vídeo" : "URL de Destino"} placeholder="https://..." value={newMaterial.url} onChange={e => setNewMaterial({...newMaterial, url: e.target.value})} className="focus:!border-secondary focus:!ring-secondary" icon={newMaterial.type === 'video' ? <Video size={18}/> : <LinkIcon size={18}/>} />
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3 pt-2">
                                    <Button 
                                        onClick={() => addMaterial('pre')} 
                                        fullWidth 
                                        className="h-12 text-sm font-semibold border-gray-300 hover:border-secondary hover:text-secondary" 
                                        variant="outline" 
                                        disabled={!newMaterial.title || !newMaterial.url}
                                    >
                                        Adicionar ao Pré-evento
                                    </Button>
                                    <Button 
                                        onClick={() => addMaterial('post')} 
                                        fullWidth 
                                        className="h-12 text-sm font-bold shadow-md shadow-secondary/20 hover:shadow-lg hover:shadow-secondary/30 transition-all" 
                                        variant="secondary" 
                                        disabled={!newMaterial.title || !newMaterial.url}
                                    >
                                        Adicionar ao Pós-evento
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-sm text-dark mb-2">Pré-evento ({draftEvent.preEventMaterials?.length || 0})</h4>
                            <div className="space-y-2">
                                {draftEvent.preEventMaterials?.map((m, i) => (
                                    <div key={i} className="bg-white p-3 rounded-lg border border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-3">{m.type === 'video' ? <Video size={16} className="text-red-500"/> : <FileText size={16} className="text-blue-500"/>}<span className="text-sm">{m.title}</span></div>
                                        <button onClick={() => removeMaterial('pre', i)} className="text-gray-300 hover:text-red-500"><Trash2 size={16}/></button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-sm text-dark mb-2 mt-4">Pós-evento ({draftEvent.postEventMaterials?.length || 0})</h4>
                            <div className="space-y-2">
                                {draftEvent.postEventMaterials?.map((m, i) => (
                                    <div key={i} className="bg-white p-3 rounded-lg border border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-3"><Download size={16} className="text-purple-600"/><span className="text-sm">{m.title}</span></div>
                                        <button onClick={() => removeMaterial('post', i)} className="text-gray-300 hover:text-red-500"><Trash2 size={16}/></button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <h3 className="text-xl font-black text-dark mb-1">Lotes e Ingressos</h3>
                            <p className="text-xs text-gray-500">Crie os lotes de venda e adicione os tipos de ingresso disponíveis.</p>
                        </div>

                        {ticketBatches.map((batch, batchIndex) => (
                            <div key={batch.id} className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-2xl border border-gray-200 relative group shadow-sm">
                                <div className="mb-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <Input 
                                                label="Título do Lote" 
                                                placeholder="Ex: Lote Promocional" 
                                                value={batch.title} 
                                                onChange={(e) => updateBatchField(batchIndex, 'title', e.target.value)} 
                                                className="bg-white focus:!border-secondary focus:!ring-secondary" 
                                            />
                                    </div>
                                        {ticketBatches.length > 1 && (
                                            <button 
                                                onClick={() => removeBatch(batchIndex)} 
                                                className="ml-3 mt-7 text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18}/>
                                            </button>
                                        )}
                                    </div>
                                    
                                    {/* Data de Virada do Lote */}
                                    {batchIndex === 0 ? (
                                        <div className="bg-secondary/10 border-2 border-secondary/30 rounded-xl p-4 mb-3 shadow-sm">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                                                    <Calendar size={18} className="text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">Data de Publicação do Primeiro Lote</label>
                                                    <p className="text-sm text-dark font-black mt-1 mb-2">
                                                        {draftEvent.publishDate 
                                                            ? new Date(draftEvent.publishDate).toLocaleDateString('pt-BR', { 
                                                                day: '2-digit', 
                                                                month: 'long', 
                                                                year: 'numeric',
                                                                hour: '2-digit',
                                                                minute: '2-digit'
                                                            })
                                                            : 'A definir na etapa de publicação'
                                                        }
                                                    </p>
                                                    <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-white/60 rounded-lg px-2 py-1 inline-flex">
                                                        <Info size={12} />
                                                        <span>O primeiro lote sempre usa a data de publicação do evento</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="mb-3 bg-white p-4 rounded-xl border border-gray-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Calendar size={16} className="text-secondary" />
                                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                                    Data de Virada do Lote
                                                </label>
                                            </div>
                                            <Input
                                                type="datetime-local"
                                                placeholder="Quando este lote ficará disponível"
                                                value={batch.startDate || ''}
                                                onChange={(e) => updateBatchField(batchIndex, 'startDate', e.target.value)}
                                                className="bg-gray-50 focus:!border-secondary focus:!ring-secondary"
                                            />
                                            <div className="flex items-start gap-2 mt-2 text-xs text-gray-500 bg-gray-50 rounded-lg p-2">
                                                <Info size={12} className="text-gray-400 mt-0.5 flex-shrink-0" />
                                                <span>Deixe em branco para ativar manualmente ou defina uma data/hora específica para virada automática</span>
                                            </div>
                                        </div>
                                    )}
                                    
                                    {ticketBatches.length === 1 && (
                                        <label className="flex items-center gap-2 cursor-pointer mt-3">
                                            <input type="checkbox" className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary" checked={batch.isSingle} onChange={(e) => updateBatchField(batchIndex, 'isSingle', e.target.checked)} />
                                            <span className="text-xs text-gray-500 font-medium">Lote Único (Ocultar nome do lote no ingresso)</span>
                                        </label>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    {batch.tickets.map((ticket, ticketIndex) => {
                                        const ticketKey = `${batch.id}-${ticket.id}`;
                                        return (
                                            <div key={ticket.id} className="bg-white p-3 rounded-lg border border-gray-200 relative">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ingresso {ticketIndex + 1}</span>
                                                    {batch.tickets.length > 1 && <button onClick={() => removeTicket(batchIndex, ticketIndex)} className="text-gray-300 hover:text-red-500"><X size={14}/></button>}
                                                </div>
                                                <div className="space-y-3">
                                                    <Input placeholder="Nome (Ex: Inteira, VIP)" value={ticket.title} onChange={(e) => updateTicketField(batchIndex, ticketIndex, 'title', e.target.value)} className="h-10 text-sm focus:!border-secondary focus:!ring-secondary" />
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <Input type="number" placeholder="Qtd" value={ticket.qty || ''} onChange={(e) => updateTicketField(batchIndex, ticketIndex, 'qty', Number(e.target.value))} className="h-10 text-sm focus:!border-secondary focus:!ring-secondary" />
                                                        <Input type="number" placeholder="R$ 0,00" value={ticket.price || ''} onChange={(e) => updateTicketField(batchIndex, ticketIndex, 'price', Number(e.target.value))} className="h-10 text-sm focus:!border-secondary focus:!ring-secondary" />
                                                    </div>
                                                    <div>
                                                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5 pl-1">Benefícios inclusos</label>
                                                        <div className="flex flex-wrap gap-1.5 mb-2">
                                                            {ticket.benefits.map((benefit, bIdx) => (
                                                                <span key={benefit} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/10 text-secondary text-xs font-bold border border-secondary/20">
                                                                    {benefit} <button onClick={() => toggleBenefitToTicket(batchIndex, ticketIndex, benefit)}><X size={10}/></button>
                                                                </span>
                                                            ))}
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <input className="flex-1 h-9 bg-gray-50 border border-gray-200 rounded-lg px-3 text-xs focus:border-secondary outline-none transition-colors" placeholder="Novo benefício..." value={benefitInputs[ticketKey] || ''} onChange={e => setBenefitInputs({...benefitInputs, [ticketKey]: e.target.value})} onKeyPress={e => {
                                                                if (e.key === 'Enter' && benefitInputs[ticketKey]?.trim()) {
                                                                    toggleBenefitToTicket(batchIndex, ticketIndex, benefitInputs[ticketKey].trim());
                                                                    setBenefitInputs({...benefitInputs, [ticketKey]: ''});
                                                                }
                                                            }}/>
                                                            <button onClick={() => { if (benefitInputs[ticketKey]?.trim()) { toggleBenefitToTicket(batchIndex, ticketIndex, benefitInputs[ticketKey].trim()); setBenefitInputs({...benefitInputs, [ticketKey]: ''}); } }} className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-secondary"><Plus size={16}/></button>
                                                        </div>
                                                        {allExistingBenefits.length > 0 && (
                                                            <div className="mt-2">
                                                                <div className="text-[9px] text-gray-400 font-bold uppercase mb-1">Sugestões:</div>
                                                                <div className="flex flex-wrap gap-1">
                                                                    {allExistingBenefits.map(b => (
                                                                        <button key={b} onClick={() => toggleBenefitToTicket(batchIndex, ticketIndex, b)} disabled={ticket.benefits.includes(b)} className={`px-2 py-1 rounded text-[9px] font-bold border transition-colors ${ticket.benefits.includes(b) ? 'bg-gray-100 border-gray-100 text-gray-300' : 'bg-white border-gray-200 text-gray-500 hover:border-secondary hover:text-secondary'}`}>+ {b}</button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <button onClick={() => addTicketToBatch(batchIndex)} className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-400 font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"><Plus size={14} /> Adicionar Ingresso ao Lote</button>
                                </div>
                            </div>
                        ))}
                        {!hasSingleBatch && (
                            <button onClick={addBatch} className="w-full border border-gray-200 rounded-xl p-4 text-secondary font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm"><Copy size={16} /> Adicionar Novo Lote</button>
                        )}
                    </div>
                )}

                {step === 5 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <h3 className="text-xl font-black text-dark mb-1">Canais de Suporte</h3>
                            <p className="text-xs text-gray-500">Como os participantes podem entrar em contato com a sua equipe?</p>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 space-y-4 shadow-sm">
                            <Input label="WhatsApp para Suporte" placeholder="Ex: 5511999999999" value={draftEvent.supportWhatsapp} onChange={e => updateDraft('supportWhatsapp', e.target.value)} icon={<Smartphone size={18}/>} className="bg-white focus:!border-secondary focus:!ring-secondary" />
                            <Input label="Email de Suporte" placeholder="Ex: suporte@evento.com" value={draftEvent.supportEmail} onChange={e => updateDraft('supportEmail', e.target.value)} icon={<HelpCircle size={18}/>} className="bg-white focus:!border-secondary focus:!ring-secondary" />
                            <Input label="Horário de Atendimento" placeholder="Ex: Seg a Sex, 09h às 18h" value={draftEvent.supportHours} onChange={e => updateDraft('supportHours', e.target.value)} icon={<Clock size={18}/>} className="bg-white focus:!border-secondary focus:!ring-secondary" />
                        </div>
                    </div>
                )}

                {step === 6 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <h3 className="text-xl font-black text-dark mb-1">Agendamento de Publicação</h3>
                            <p className="text-xs text-gray-500">Defina quando o evento deixará de ser um rascunho e ficará visível ao público.</p>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 shadow-sm">
                            <Input 
                                type="datetime-local" 
                                label="Data e Hora de Publicação" 
                                value={draftEvent.publishDate} 
                                onChange={e => updateDraft('publishDate', e.target.value)} 
                                className="bg-white focus:!border-secondary focus:!ring-secondary"
                            />
                            <div className="mt-6 flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-blue-700 leading-relaxed font-medium">
                                    Todos os eventos criados são salvos como rascunhos. Eles serão publicados automaticamente apenas na data informada acima.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {step === 7 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 text-center pt-8">
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${missingFields.length === 0 ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>{missingFields.length === 0 ? <CheckCircle size={40} /> : <AlertCircle size={40} />}</div>
                        <h2 className="text-xl font-bold text-dark">{missingFields.length === 0 ? 'Tudo pronto!' : 'Quase lá...'}</h2>
                        
                        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm text-left">
                            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                                <h3 className="font-bold text-dark text-sm flex items-center gap-2"><ClipboardList size={18} className="text-secondary"/> Check-list unnu</h3>
                                <Badge variant={missingFields.length === 0 ? "outline" : "default"} className={missingFields.length === 0 ? "text-green-600 bg-green-50" : "text-orange-600 bg-orange-50"}>
                                    {missingFields.length === 0 ? "Tudo Pronto" : `${missingFields.length} pendências`}
                                </Badge>
                            </div>
                            <div className="p-5">
                                {missingFields.length > 0 ? (
                                    <ul className="space-y-3">
                                        {missingFields.map((field, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-sm text-gray-500">
                                                <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                                                    <X size={12} className="text-gray-400" />
                                                </div>
                                                {field}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="text-center py-4">
                                        <p className="text-sm font-bold text-green-700">Tudo preenchido! Seu evento está pronto para o lançamento.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="p-4 bg-secondary/5 border border-secondary/10 rounded-2xl text-left">
                            <div className="flex items-center gap-3 mb-2">
                                <Calendar size={18} className="text-secondary"/>
                                <span className="text-sm font-bold text-dark">Data de Publicação Programada</span>
                            </div>
                            <p className="text-sm font-black text-secondary ml-7">
                                {draftEvent.publishDate ? new Date(draftEvent.publishDate).toLocaleString('pt-BR') : "Não informada (salvo como rascunho permanente)"}
                            </p>
                        </div>

                        <div className="p-4 bg-gray-100 rounded-xl">
                            <p className="text-[11px] text-gray-500 leading-relaxed italic">
                                Todos os eventos são salvos em rascunho por padrão. Você poderá completar as informações pendentes a qualquer momento antes da data de publicação.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <div className="px-6 pt-4 pb-6 flex gap-3 border-t border-gray-100 bg-white">
                {step > 1 && (
                    <Button 
                        variant="outline" 
                        onClick={() => setStep(s => s - 1)} 
                        className="w-1/3 text-sm font-semibold border-gray-300 hover:border-secondary hover:text-secondary"
                    >
                        Voltar
                    </Button>
                )}
                {step < 7 ? (
                    <Button 
                        fullWidth 
                        onClick={() => setStep(s => s + 1)} 
                        variant="secondary" 
                        className="flex-1 h-12 font-bold shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 transition-all"
                    >
                        Continuar
                    </Button>
                ) : (
                    <div className="flex-1 flex flex-col gap-3">
                        <Button 
                            fullWidth 
                            onClick={onCancel} 
                            variant="secondary" 
                            disabled={!canSaveDraft} 
                            className="font-black h-14 shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 transition-all"
                        >
                            Salvar Rascunho
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

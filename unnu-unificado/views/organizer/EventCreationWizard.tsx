
import React, { useState, useRef, useEffect } from 'react';
import { Button, Input, Badge } from '../../components/Common';
import {
    ArrowLeft, ArrowRight, X, Image as ImageIcon, Edit3,
    Lightbulb, Zap, Plus, MapPin, Smartphone,
    Calendar, Clock, CheckCircle, Trash2,
    Copy, HelpCircle, Target, ClipboardList, Info, CalendarOff,
    Building2, Monitor, Globe, Lock, Mail, Link as LinkIcon,
    FileText, Download, Video, Paperclip
} from 'lucide-react';

import { Event, Material } from '../../types';

interface WizardProps {
    onCancel: () => void;
    onFinish: () => void;
}

// Helper: Generate array of dates between start and end
const generateDateRange = (startDate: string, endDate: string): string[] => {
    if (!startDate || !endDate) return [startDate || ''];
    const dates: string[] = [];
    const current = new Date(startDate);
    const end = new Date(endDate);

    // Safety check
    if (end < current) return [startDate];

    while (current <= end) {
        dates.push(current.toISOString().split('T')[0]);
        current.setDate(current.getDate() + 1);
    }
    return dates;
};

export const EventCreationWizard: React.FC<WizardProps> = ({ onCancel, onFinish }) => {
    const [step, setStep] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const materialFileInputRef = useRef<HTMLInputElement>(null);
    const csvInputRef = useRef<HTMLInputElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [noSchedule, setNoSchedule] = useState(false);

    // Auxiliary State for Multi-day Logic in Wizard
    const [isMultiDay, setIsMultiDay] = useState(false);
    const [applySameTime, setApplySameTime] = useState(true);
    const [scheduleDayTab, setScheduleDayTab] = useState(0);

    // Scroll to top of content area on step change
    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTo(0, 0);
        }
    }, [step]);

    // --- State Management ---
    const [draftEvent, setDraftEvent] = useState<Partial<Event>>({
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
        isNetworkingEnabled: true,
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
        privateShareLink: `https://unnu.app/evento/novo/privado/${btoa(`${Date.now()}`).slice(0, 12)}`,
        onlinePlatform: '',
        onlineLink: '',
        onlineAccessInstructions: ''
    });

    // --- Auxiliary States ---
    const [ticketBatches, setTicketBatches] = useState([
        { id: 'b1', title: 'Lote 1', isSingle: false, startDate: '', tickets: [{ id: 't1', title: '', price: 0, qty: 0, benefits: [] as string[] }] }
    ]);
    const [newMaterial, setNewMaterial] = useState<Material>({ title: '', type: 'pdf', url: '' });
    const [newScheduleItem, setNewScheduleItem] = useState<{ time: string, title: string, speaker: string }>({ time: '', title: '', speaker: '' });
    const [customTag, setCustomTag] = useState('');
    const [benefitInputs, setBenefitInputs] = useState<Record<string, string>>({});

    const availableTags = ['Workshop', 'Palestra', 'Curso', 'Mentoria', 'Networking', 'Online', 'Presencial', 'Startups', 'Finanças', 'Tecnologia', 'Marketing'];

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

    // --- Logic Helpers ---
    const updateDraft = (key: keyof Event, value: any) => {
        setDraftEvent(prev => ({ ...prev, [key]: value }));
    };

    const updateDayConfig = (index: number, field: 'startTime' | 'endTime', value: string) => {
        const newConfig = [...(draftEvent.daysConfig || [])];
        if (applySameTime) {
            newConfig.forEach(c => c[field] = value);
        } else {
            if (newConfig[index]) newConfig[index][field] = value;
        }
        setDraftEvent(prev => ({ ...prev, daysConfig: newConfig }));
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

    const addScheduleItem = () => {
        if (!newScheduleItem.time || !newScheduleItem.title) return;
        const currentSchedule = draftEvent.schedule || [];
        const selectedDate = eventDays[scheduleDayTab];

        const newItem = { ...newScheduleItem, date: selectedDate };

        const sortedSchedule = [...currentSchedule, newItem].sort((a, b) => a.time.localeCompare(b.time));
        updateDraft('schedule', sortedSchedule);
        setNewScheduleItem({ time: '', title: '', speaker: '' });
    };

    const removeScheduleItem = (idx: number) => {
        updateDraft('schedule', (draftEvent.schedule || []).filter((_, i) => i !== idx));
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

    const addBatch = () => {
        const newId = `b${ticketBatches.length + 1}`;
        setTicketBatches([...ticketBatches, { id: newId, title: `Lote ${ticketBatches.length + 1}`, isSingle: false, startDate: '', tickets: [{ id: `t${newId}_1`, title: '', price: 0, qty: 0, benefits: [] }] }]);
    };

    const updateBatchField = (idx: number, field: string, val: any) => {
        const copy = [...ticketBatches];
        copy[idx] = { ...copy[idx], [field]: val };
        setTicketBatches(copy);
    };

    const addTicketToBatch = (batchIdx: number) => {
        const copy = [...ticketBatches];
        copy[batchIdx].tickets.push({ id: `t_${Date.now()}`, title: '', price: 0, qty: 0, benefits: [] });
        setTicketBatches(copy);
    };

    const updateTicketField = (batchIdx: number, tIdx: number, field: string, val: any) => {
        const copy = [...ticketBatches];
        copy[batchIdx].tickets[tIdx] = { ...copy[batchIdx].tickets[tIdx], [field]: val };
        setTicketBatches(copy);
    };

    const removeTicket = (batchIdx: number, tIdx: number) => {
        const copy = [...ticketBatches];
        if (copy[batchIdx].tickets.length > 1) {
            copy[batchIdx].tickets = copy[batchIdx].tickets.filter((_, i) => i !== tIdx);
            setTicketBatches(copy);
        }
    };

    const removeBatch = (batchIdx: number) => {
        if (ticketBatches.length > 1) setTicketBatches(ticketBatches.filter((_, i) => i !== batchIdx));
    };

    const toggleBenefitToTicket = (batchIdx: number, ticketIdx: number, benefit: string) => {
        const copy = [...ticketBatches];
        const ticket = copy[batchIdx].tickets[ticketIdx];
        if (ticket.benefits.includes(benefit)) {
            ticket.benefits = ticket.benefits.filter(b => b !== benefit);
        } else {
            ticket.benefits = [...ticket.benefits, benefit];
        }
        setTicketBatches(copy);
    };

    const getPendingFields = (): string[] => {
        const pending: string[] = [];
        if (!draftEvent.image) pending.push("Imagem de capa");
        if (!draftEvent.title) pending.push("Título do evento");
        if (!draftEvent.tags || draftEvent.tags.length === 0) pending.push("Categorias (tags)");
        if (!draftEvent.targetAudience) pending.push("Público alvo");
        if (!draftEvent.date) pending.push("Data do evento");
        if (isMultiDay && !draftEvent.endDate) pending.push("Data de término");
        if (!draftEvent.daysConfig?.[0]?.startTime) pending.push('Horário de Início');
        if (!draftEvent.location) pending.push("Localização");
        if (!draftEvent.description) pending.push("Descrição detalhada");
        if (!draftEvent.publishDate) pending.push("Data de publicação");
        if (!draftEvent.supportWhatsapp && !draftEvent.supportEmail) pending.push("Canais de suporte");

        const hasTickets = ticketBatches.some(b => b.tickets.some(t => t.title && t.price >= 0 && t.qty > 0));
        if (!hasTickets) pending.push("Configuração de ingressos");

        return pending;
    };

    const pendingFields = getPendingFields();
    const hasSingleBatch = ticketBatches.some(b => b.isSingle);

    // --- Step Definitions (Granular) ---
    const steps = [
        {
            title: "Imagem de Capa",
            why: "A primeira impressão é a que fica. Eventos com boas imagens recebem 3x mais cliques na listagem.",
            tip: "Use uma foto horizontal (16:9). Evite imagens com muito texto, prefira fotos de pessoas reais sorrindo.",
            component: (
                <div className="space-y-2">
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden group ${draftEvent.image ? 'border-secondary' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
                    >
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
                            if (e.target.files?.[0]) updateDraft('image', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop')
                        }} />
                        {draftEvent.image ? (
                            <>
                                <img src={draftEvent.image} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-white font-bold text-xs flex items-center gap-2"><Edit3 size={14} /> Trocar Imagem</span>
                                </div>
                            </>
                        ) : (
                            <><ImageIcon size={40} className="text-gray-400 mb-2" /><span className="text-sm font-bold text-gray-400">Toque para selecionar</span></>
                        )}
                    </div>
                </div>
            )
        },
        {
            title: "Nome do Evento",
            why: "O título precisa despertar curiosidade e deixar claro sobre o que é o evento em poucos segundos.",
            tip: "Evite nomes genéricos. Use palavras fortes como 'Imersão', 'Masterclass', 'Summit'. Seja curto e memorável.",
            component: (
                <Input
                    autoFocus
                    label="Título Principal"
                    placeholder="Ex: Imersão Vendas 10x"
                    value={draftEvent.title}
                    onChange={e => updateDraft('title', e.target.value)}
                    className="h-14 text-lg"
                />
            )
        },
        {
            title: "Categorias e Tags",
            why: "Categorizar corretamente ajuda seu evento a aparecer nas buscas e recomendações da unnu para as pessoas certas.",
            tip: "Selecione pelo menos uma tag principal que define o nicho (ex: Startups, Saúde).",
            component: (
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase block mb-3">Tags Selecionadas</label>
                    <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
                        {draftEvent.tags?.map(tag => (
                            <span key={tag} className="px-3 py-1.5 rounded-full bg-secondary text-white text-sm font-bold flex items-center gap-2 shadow-sm animate-in zoom-in-90 duration-200">
                                {tag} <button onClick={() => toggleTag(tag)}><X size={14} /></button>
                            </span>
                        ))}
                        {(!draftEvent.tags || draftEvent.tags.length === 0) && <span className="text-gray-400 text-sm italic">Nenhuma tag selecionada</span>}
                    </div>
                    <div className="flex gap-2 mb-4">
                        <input className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none" placeholder="Criar tag personalizada..." value={customTag} onChange={e => setCustomTag(e.target.value)} onKeyPress={e => e.key === 'Enter' && setCustomTag(prev => { toggleTag(prev); return ''; })} />
                        <button onClick={() => { if (customTag) { toggleTag(customTag); setCustomTag(''); } }} className="bg-gray-100 px-4 rounded-xl hover:bg-gray-200"><Plus size={20} /></button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {availableTags.map(tag => (
                            <button key={tag} onClick={() => toggleTag(tag)} className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all ${draftEvent.tags?.includes(tag) ? 'border-secondary text-secondary bg-secondary/5' : 'border-gray-200 text-gray-500 bg-white'}`}>{tag}</button>
                        ))}
                    </div>
                </div>
            )
        },
        {
            title: "Público Alvo",
            why: "Definir quem você quer atingir ajuda o participante a se identificar: 'Isso é pra mim!'.",
            tip: "Seja específico. Em vez de 'Todos', use 'Empreendedores em fase inicial' ou 'Estudantes de Direito'.",
            component: (
                <div>
                    <Input
                        label="Quem deve ir?"
                        placeholder="Ex: Para profissionais de marketing..."
                        maxLength={60}
                        value={draftEvent.targetAudience}
                        onChange={e => updateDraft('targetAudience', e.target.value)}
                        icon={<Target size={18} />}
                    />
                    <p className="text-xs text-gray-400 mt-2 text-right">{draftEvent.targetAudience?.length || 0}/60 caracteres</p>
                </div>
            )
        },
        {
            title: "Data e Hora",
            why: "Essenciais para o planejamento do participante. Datas conflitantes podem reduzir o público.",
            tip: "Verifique feriados e grandes eventos concorrentes. Horários 'quebrados' (ex: 19:07) geram curiosidade.",
            component: (
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <input
                            type="checkbox"
                            id="wizardMultiDay"
                            className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary"
                            checked={isMultiDay}
                            onChange={(e) => {
                                setIsMultiDay(e.target.checked);
                                if (!e.target.checked) updateDraft('endDate', '');
                            }}
                        />
                        <label htmlFor="wizardMultiDay" className="text-sm font-medium text-dark cursor-pointer">
                            Este evento dura mais de um dia?
                        </label>
                    </div>

                    <div className={`grid ${isMultiDay ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
                        <Input
                            label={isMultiDay ? "Data de Início" : "Data de Início"}
                            type="date"
                            value={draftEvent.date}
                            onChange={e => updateDraft('date', e.target.value)}
                        />
                        {isMultiDay && (
                            <Input
                                label="Data de Término"
                                type="date"
                                value={draftEvent.endDate || ''}
                                onChange={e => updateDraft('endDate', e.target.value)}
                            />
                        )}
                    </div>

                    {/* Time Configuration */}
                    {draftEvent.date && (
                        <div>
                            {isMultiDay && (
                                <div className="flex items-center gap-2 mb-3 mt-4">
                                    <input
                                        type="checkbox"
                                        id="wizardSameTime"
                                        className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary"
                                        checked={applySameTime}
                                        onChange={(e) => setApplySameTime(e.target.checked)}
                                    />
                                    <label htmlFor="wizardSameTime" className="text-xs font-bold text-gray-500 cursor-pointer uppercase">
                                        Mesmo horário para todos os dias
                                    </label>
                                </div>
                            )}

                            {applySameTime ? (
                                <div className="grid grid-cols-2 gap-4 mt-2">
                                    <Input label="Hora de Início" type="time" value={draftEvent.daysConfig?.[0]?.startTime || ''} onChange={e => updateDayConfig(0, 'startTime', e.target.value)} />
                                    <Input label="Hora de Término" type="time" value={draftEvent.daysConfig?.[0]?.endTime || ''} onChange={e => updateDayConfig(0, 'endTime', e.target.value)} />
                                </div>
                            ) : (
                                <div className="space-y-3 mt-4">
                                    {eventDays.map((day, idx) => (
                                        <div key={idx} className="flex gap-2 items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                                            <div className="w-20 text-xs font-bold text-gray-500 text-center uppercase">
                                                {new Date(day).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                                            </div>
                                            <Input type="time" className="h-8 text-xs bg-white" value={draftEvent.daysConfig?.[idx]?.startTime || ''} onChange={e => updateDayConfig(idx, 'startTime', e.target.value)} />
                                            <span className="text-gray-400 text-xs">até</span>
                                            <Input type="time" className="h-8 text-xs bg-white" value={draftEvent.daysConfig?.[idx]?.endTime || ''} onChange={e => updateDayConfig(idx, 'endTime', e.target.value)} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )
        },
        {
            title: "Tipo de Evento",
            why: "Definir o formato ajuda os participantes a se prepararem e você a configurar os campos corretos.",
            tip: "Presencial: evento físico. Online: totalmente virtual. Híbrido: combina ambos os formatos.",
            component: (
                <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Tipo de Evento</label>
                        <div className="grid grid-cols-3 gap-2">
                            {(['presencial', 'online', 'hibrido'] as const).map(type => (
                                <button
                                    key={type}
                                    onClick={() => updateDraft('eventType', type)}
                                    className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 min-h-[80px] ${draftEvent.eventType === type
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
                            value={draftEvent.location || ''}
                            onChange={e => updateDraft('location', e.target.value)}
                            className="focus:!border-secondary focus:!ring-secondary"
                            icon={<MapPin size={18} />}
                        />
                    )}
                </div>
            )
        },
        {
            title: "Visibilidade",
            why: "Eventos privados permitem controle total sobre quem pode ver e comprar ingressos.",
            tip: "Use eventos privados para eventos corporativos, grupos fechados ou lançamentos exclusivos.",
            component: (
                <div className="space-y-4">
                    {/* Visibilidade do Evento */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Visibilidade do Evento</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => updateDraft('visibility', 'public')}
                                className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 min-h-[60px] ${draftEvent.visibility === 'public'
                                    ? 'bg-secondary border-secondary text-white shadow-md'
                                    : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50'
                                    }`}
                            >
                                <Globe size={18} />
                                <span className="text-xs font-bold">Público</span>
                            </button>
                            <button
                                onClick={() => updateDraft('visibility', 'private')}
                                className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 min-h-[60px] ${draftEvent.visibility === 'private'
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
                                        value={draftEvent.privateShareLink || `https://unnu.app/evento/novo/privado/${btoa(`${Date.now()}`).slice(0, 12)}`}
                                        className="flex-1 bg-transparent text-xs font-mono text-secondary focus:outline-none"
                                    />
                                    <button
                                        onClick={() => {
                                            const link = draftEvent.privateShareLink || `https://unnu.app/evento/novo/privado/${btoa(`${Date.now()}`).slice(0, 12)}`;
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
                                        ref={csvInputRef}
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
                                                        const [, email] = line.split(',').map(s => s.trim());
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
                                        onClick={() => csvInputRef.current?.click()}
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
                </div>
            )
        },
        {
            title: "Descrição Detalhada",
            why: "É aqui que você convence os indecisos. Foque na transformação e nos benefícios, não apenas nas características.",
            tip: "Use parágrafos curtos. Responda: O que vou aprender? O que está incluso? Por que não posso perder?",
            component: (
                <div className="h-64 flex flex-col">
                    <textarea
                        className="flex-1 w-full bg-white border border-gray-200 rounded-xl px-4 py-4 text-sm focus:border-secondary outline-none resize-none leading-relaxed"
                        placeholder="Descreva o evento com entusiasmo..."
                        value={draftEvent.description}
                        onChange={e => updateDraft('description', e.target.value)}
                    />
                </div>
            )
        },
        {
            title: "Cronograma",
            why: "Mostrar a agenda organizada transmite profissionalismo e ajuda o participante a se planejar.",
            tip: "Não precisa ser minuto a minuto. Destaque os momentos principais: Abertura, Palestrante Principal, Coffee Break.",
            component: (
                <div className="space-y-4">
                    <button
                        onClick={() => {
                            setNoSchedule(!noSchedule);
                            if (!noSchedule) updateDraft('schedule', []);
                        }}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-bold text-sm transition-all mb-4 ${noSchedule ? 'bg-secondary text-white border-secondary' : 'bg-white text-gray-500 border-gray-200 hover:border-secondary hover:text-secondary'}`}
                    >
                        {noSchedule ? <CheckCircle size={18} /> : <CalendarOff size={18} />}
                        Não quero adicionar cronograma
                    </button>

                    {!noSchedule && (
                        <>
                            {isMultiDay && (
                                <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 border-b border-gray-200 pb-1">
                                    {eventDays.map((day, idx) => (
                                        <button
                                            key={day}
                                            onClick={() => setScheduleDayTab(idx)}
                                            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-colors whitespace-nowrap ${scheduleDayTab === idx ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                        >
                                            Dia {idx + 1} ({new Date(day).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })})
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 animate-in fade-in duration-300">
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Nova Atividade {isMultiDay ? `- Dia ${new Date(eventDays[scheduleDayTab]).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}` : ''}</h4>
                                <div className="flex gap-2 mb-3">
                                    <input type="time" className="bg-white border border-gray-200 rounded-lg px-2 py-2 text-xs w-20 font-bold" value={newScheduleItem.time} onChange={e => setNewScheduleItem({ ...newScheduleItem, time: e.target.value })} />
                                    <input className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs" placeholder="Atividade (Ex: Abertura)" value={newScheduleItem.title} onChange={e => setNewScheduleItem({ ...newScheduleItem, title: e.target.value })} />
                                    <button onClick={addScheduleItem} className="bg-secondary text-white p-2 rounded-lg shadow-sm" disabled={!newScheduleItem.time}><Plus size={18} /></button>
                                </div>
                                <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                                    {(!draftEvent.schedule?.some(s => !isMultiDay || s.date === eventDays[scheduleDayTab])) && <div className="text-center py-6 text-gray-400 text-xs italic">Nenhuma atividade adicionada neste dia.</div>}
                                    {draftEvent.schedule
                                        ?.filter(s => !isMultiDay || s.date === eventDays[scheduleDayTab])
                                        .map((s, i) => (
                                            <div key={i} className="flex justify-between items-center text-xs bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                                <span className="font-black text-secondary">{s.time}</span>
                                                <span className="flex-1 ml-3 truncate font-medium text-dark">{s.title}</span>
                                                <button onClick={() => removeScheduleItem(draftEvent.schedule!.indexOf(s))} className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )
        },
        {
            title: "Materiais Extras",
            why: "Entregar materiais antes ou depois do evento aumenta drasticamente a percepção de valor (Overdelivery).",
            tip: "Adicione um PDF de 'Boas-vindas' no Pré-Evento para o participante receber assim que comprar.",
            component: (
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
                            <Input label="Título" placeholder="Ex: Apostila PDF" value={newMaterial.title} onChange={e => setNewMaterial({ ...newMaterial, title: e.target.value })} className="focus:!border-secondary focus:!ring-secondary" />
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Tipo de Conteúdo</label>
                                <div className="flex gap-2 mb-3">
                                    {(['pdf', 'video', 'link'] as const).map(t => (
                                        <button key={t} onClick={() => setNewMaterial({ ...newMaterial, type: t, url: '' })} className={`flex-1 py-2 text-xs font-bold rounded-lg border capitalize ${newMaterial.type === t ? 'bg-white border-secondary text-secondary shadow-sm' : 'bg-transparent border-gray-200 text-gray-500'}`}>{t === 'link' ? 'Link Externo' : t}</button>
                                    ))}
                                </div>
                                <div className="animate-in fade-in duration-300">
                                    {newMaterial.type === 'pdf' ? (
                                        <div>
                                            <input type="file" accept="application/pdf" ref={fileInputRef} className="hidden" onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) setNewMaterial({ ...newMaterial, url: file.name, size: (file.size / 1024 / 1024).toFixed(1) + ' MB' })
                                            }} />
                                            <div onClick={() => materialFileInputRef.current?.click()} className={`w-full h-12 border rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors ${newMaterial.url ? 'border-secondary bg-secondary/5 text-secondary' : 'border-gray-300 hover:bg-gray-50 text-gray-500'}`}>
                                                {newMaterial.url ? <><CheckCircle size={18} /> <span className="text-sm font-bold truncate px-2">{newMaterial.url}</span></> : <><Paperclip size={18} /> <span className="text-sm">Escolher PDF do Dispositivo</span></>}
                                            </div>
                                        </div>
                                    ) : (
                                        <Input label={newMaterial.type === 'video' ? "Link do Vídeo" : "URL de Destino"} placeholder="https://..." value={newMaterial.url} onChange={e => setNewMaterial({ ...newMaterial, url: e.target.value })} className="focus:!border-secondary focus:!ring-secondary" icon={newMaterial.type === 'video' ? <Video size={18} /> : <LinkIcon size={18} />} />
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
                                    <div className="flex items-center gap-3">{m.type === 'video' ? <Video size={16} className="text-red-500" /> : <FileText size={16} className="text-blue-500" />}<span className="text-sm">{m.title}</span></div>
                                    <button onClick={() => removeMaterial('pre', i)} className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm text-dark mb-2 mt-4">Pós-evento ({draftEvent.postEventMaterials?.length || 0})</h4>
                        <div className="space-y-2">
                            {draftEvent.postEventMaterials?.map((m, i) => (
                                <div key={i} className="bg-white p-3 rounded-lg border border-gray-100 flex items-center justify-between">
                                    <div className="flex items-center gap-3"><Download size={16} className="text-purple-600" /><span className="text-sm">{m.title}</span></div>
                                    <button onClick={() => removeMaterial('post', i)} className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: "Lotes e Ingressos",
            why: "A estratégia de lotes (Virada de Lote) gera urgência. Quem deixa pra depois, paga mais caro.",
            tip: "Crie pelo menos 2 lotes. Ex: 'Lote Promocional' (barato e escasso) e '1º Lote' (preço normal).",
            component: (
                <div className="space-y-6">
                    {ticketBatches.map((batch, bIdx) => (
                        <div key={batch.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm relative group">
                            <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-2">
                                <div className="flex-1 mr-4">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Nome do Lote</label>
                                    <input className="w-full font-bold text-dark text-sm focus:outline-none" value={batch.title} onChange={e => updateBatchField(bIdx, 'title', e.target.value)} placeholder="Ex: Lote 1" />
                                </div>
                                {ticketBatches.length > 1 && <button onClick={() => removeBatch(bIdx)} className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>}
                            </div>

                            {/* Data de virada do lote (exceto primeiro lote) */}
                            {bIdx > 0 && (
                                <div className="mb-3">
                                    <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Data de Virada do Lote</label>
                                    <input
                                        type="datetime-local"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-secondary"
                                        value={batch.startDate || ''}
                                        onChange={e => updateBatchField(bIdx, 'startDate', e.target.value)}
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Quando este lote será ativado automaticamente</p>
                                </div>
                            )}
                            {bIdx === 0 && (
                                <div className="mb-3 p-2 bg-secondary/5 rounded-lg border border-secondary/10">
                                    <p className="text-xs text-secondary font-medium flex items-center gap-1">
                                        <Info size={12} />
                                        O primeiro lote usa a data de publicação do evento
                                    </p>
                                </div>
                            )}

                            {ticketBatches.length === 1 && (
                                <div className="mb-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 text-secondary rounded border-gray-300 focus:ring-secondary" checked={batch.isSingle} onChange={(e) => updateBatchField(bIdx, 'isSingle', e.target.checked)} />
                                        <span className="text-xs text-gray-500 font-medium">Lote Único (Ocultar nome do lote no ingresso)</span>
                                    </label>
                                </div>
                            )}

                            <div className="space-y-3">
                                {batch.tickets.map((ticket, tIdx) => {
                                    const ticketKey = `${bIdx}-${tIdx}`;
                                    return (
                                        <div key={ticket.id} className="relative bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <div className="flex gap-2 mb-2">
                                                <div className="flex-[2]">
                                                    <input className="w-full bg-white border border-gray-200 rounded px-2 py-1.5 text-xs font-bold" placeholder="Nome (Ex: Inteira)" value={ticket.title} onChange={e => updateTicketField(bIdx, tIdx, 'title', e.target.value)} />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <input type="number" className="w-full bg-white border border-gray-200 rounded px-2 py-1.5 text-xs font-bold pl-5" placeholder="0,00" value={ticket.price || ''} onChange={e => updateTicketField(bIdx, tIdx, 'price', Number(e.target.value))} />
                                                    <span className="absolute left-1.5 top-1.5 text-xs text-gray-400">R$</span>
                                                </div>
                                                <div className="w-14">
                                                    <input type="number" className="w-full bg-white border border-gray-200 rounded px-2 py-1.5 text-xs font-bold text-center" placeholder="Qtd" value={ticket.qty || ''} onChange={e => updateTicketField(bIdx, tIdx, 'qty', Number(e.target.value))} />
                                                </div>
                                                {batch.tickets.length > 1 && <button onClick={() => removeTicket(bIdx, tIdx)} className="text-gray-400 hover:text-red-500"><X size={16} /></button>}
                                            </div>

                                            {/* Benefits List Management */}
                                            <div className="mt-2 pt-2 border-t border-gray-200/50">
                                                <div className="text-xs font-bold text-gray-400 uppercase mb-1.5">Benefícios do Ingresso:</div>

                                                <div className="flex flex-wrap gap-1 mb-2">
                                                    {ticket.benefits.map((b, idx) => (
                                                        <span key={idx} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-secondary text-white text-xs font-bold">
                                                            {b}
                                                            <button onClick={() => toggleBenefitToTicket(bIdx, tIdx, b)}><X size={10} /></button>
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex gap-2">
                                                    <input
                                                        className="flex-1 bg-white border border-gray-200 rounded px-2 py-1.5 text-xs focus:border-secondary outline-none"
                                                        placeholder="Novo benefício..."
                                                        value={benefitInputs[ticketKey] || ''}
                                                        onChange={e => setBenefitInputs({ ...benefitInputs, [ticketKey]: e.target.value })}
                                                        onKeyPress={e => {
                                                            if (e.key === 'Enter' && benefitInputs[ticketKey]?.trim()) {
                                                                toggleBenefitToTicket(bIdx, tIdx, benefitInputs[ticketKey].trim());
                                                                setBenefitInputs({ ...benefitInputs, [ticketKey]: '' });
                                                            }
                                                        }}
                                                    />
                                                    <button
                                                        onClick={() => {
                                                            if (benefitInputs[ticketKey]?.trim()) {
                                                                toggleBenefitToTicket(bIdx, tIdx, benefitInputs[ticketKey].trim());
                                                                setBenefitInputs({ ...benefitInputs, [ticketKey]: '' });
                                                            }
                                                        }}
                                                        className="bg-secondary text-white rounded p-1"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>

                                                {allExistingBenefits.length > 0 && (
                                                    <div className="mt-2 flex flex-wrap gap-1">
                                                        {allExistingBenefits.map(b => (
                                                            <button
                                                                key={b}
                                                                onClick={() => toggleBenefitToTicket(bIdx, tIdx, b)}
                                                                disabled={ticket.benefits.includes(b)}
                                                                className={`px-1.5 py-0.5 rounded border text-xs font-bold transition-all ${ticket.benefits.includes(b) ? 'bg-gray-100 border-gray-100 text-gray-300' : 'bg-white border-gray-200 text-gray-500 hover:border-secondary hover:text-secondary'}`}
                                                            >
                                                                + {b}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                                <button onClick={() => addTicketToBatch(bIdx)} className="text-xs font-bold text-secondary flex items-center gap-1 mt-2 hover:underline"><Plus size={14} /> Adicionar tipo de ingresso</button>
                            </div>
                        </div>
                    ))}

                    {!hasSingleBatch && (
                        <button onClick={addBatch} className="w-full py-3 border border-dashed border-gray-300 rounded-xl text-gray-500 font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gray-400 transition-all">
                            <Copy size={16} /> Criar Novo Lote (Virada de Preço)
                        </button>
                    )}
                </div>
            )
        },
        {
            title: "Canais de Suporte",
            why: "Transmitir segurança aumenta a conversão. 90% dos brasileiros preferem tirar dúvidas pelo WhatsApp.",
            tip: "Defina um horário de atendimento claro para alinhar expectativas e evitar frustração.",
            component: (
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
                    <Input label="WhatsApp de Suporte" placeholder="Ex: 11999999999" value={draftEvent.supportWhatsapp} onChange={e => updateDraft('supportWhatsapp', e.target.value)} icon={<Smartphone size={18} />} />
                    <Input label="Email de Contato" placeholder="suporte@evento.com" value={draftEvent.supportEmail} onChange={e => updateDraft('supportEmail', e.target.value)} icon={<HelpCircle size={18} />} />
                    <Input label="Horário de Atendimento" placeholder="Ex: Seg-Sex, 09h às 18h" value={draftEvent.supportHours} onChange={e => updateDraft('supportHours', e.target.value)} icon={<Clock size={18} />} />
                </div>
            )
        },
        {
            title: "Agendamento de Publicação",
            why: "A unnu permite que você organize seus lançamentos com antecedência. Todos os eventos nascem como rascunho.",
            tip: "Escolha uma data e horário em que seu público esteja ativo (ex: terça-feira às 10:00).",
            component: (
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                        <Input
                            type="datetime-local"
                            label="Data e Hora de Publicação"
                            value={draftEvent.publishDate}
                            onChange={e => updateDraft('publishDate', e.target.value)}
                        />
                        <div className="mt-6 flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                            <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-700 leading-relaxed font-medium">
                                Seu evento será salvo em **Meus Eventos {">"} Rascunhos** e ficará visível ao público automaticamente nesta data.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: "Resumo e Confirmação",
            why: "Revise os detalhes para garantir que nada importante ficou para trás antes de salvar seu rascunho.",
            tip: "Você poderá editar qualquer informação do rascunho a qualquer momento antes da data de publicação.",
            component: (
                <div className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                            <h3 className="font-bold text-dark text-sm flex items-center gap-2"><ClipboardList size={18} className="text-secondary" /> Check-list da unnu</h3>
                            <Badge variant={pendingFields.length === 0 ? "outline" : "default"} className={pendingFields.length === 0 ? "text-green-600 bg-green-50" : "text-orange-600 bg-orange-50"}>
                                {pendingFields.length === 0 ? "Tudo Pronto" : `${pendingFields.length} pendências`}
                            </Badge>
                        </div>
                        <div className="p-5">
                            {pendingFields.length > 0 ? (
                                <ul className="space-y-3">
                                    {pendingFields.map((field, idx) => (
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
                                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <CheckCircle size={24} />
                                    </div>
                                    <p className="text-sm font-bold text-green-700">Parabéns! Todos os campos foram preenchidos.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="p-4 bg-secondary/5 border border-secondary/10 rounded-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <Calendar size={18} className="text-secondary" />
                            <span className="text-sm font-bold text-dark">Data de Publicação Programada</span>
                        </div>
                        <p className="text-sm font-black text-secondary ml-7">
                            {draftEvent.publishDate ? new Date(draftEvent.publishDate).toLocaleString('pt-BR') : "Não informada"}
                        </p>
                    </div>

                    <div className="p-4 bg-gray-100 rounded-xl">
                        <p className="text-xs text-gray-500 leading-relaxed italic text-center">
                            "Todos os eventos são salvos como rascunhos por padrão. Eles serão publicados automaticamente apenas na data informada acima. Você pode preencher o que falta a qualquer momento."
                        </p>
                    </div>
                </div>
            )
        }
    ];

    const currentStep = steps[step];
    const isLastStep = step === steps.length - 1;

    // Permitir finalizar sempre para que possa salvar o rascunho mesmo vazio/incompleto
    const canFinish = true;

    return (
        <div className="absolute inset-0 z-50 bg-white flex flex-col h-full">
            {/* Header / Progress */}
            <div className="shrink-0 pt-8 px-6 pb-4 bg-white border-b border-gray-100/50">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={onCancel} className="text-gray-400 p-2 -ml-2 hover:text-dark transition-colors"><X size={24} /></button>
                    <div className="w-8"></div>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary transition-all duration-500 ease-out rounded-full" style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div>
                </div>
            </div>

            {/* Content Scrollable Area */}
            <div className="flex-1 overflow-y-auto px-6 py-6 no-scrollbar" ref={contentRef}>
                <h1 className="text-3xl font-black text-dark mb-6 tracking-tight leading-tight">{currentStep.title}</h1>

                {/* Educational Context Box */}
                <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-5 rounded-2xl mb-8 relative shadow-sm">
                    <div className="absolute -top-3 -left-2 bg-white p-1.5 rounded-full shadow-sm border border-purple-100 text-secondary">
                        <Lightbulb size={20} fill="currentColor" className="text-yellow-400" />
                    </div>
                    <div className="mb-4">
                        <h4 className="text-xs font-bold text-purple-800 uppercase tracking-wider mb-2 flex items-center gap-2">Por que isso importa?</h4>
                        <p className="text-sm text-purple-900 leading-relaxed font-medium">
                            {currentStep.why}
                        </p>
                    </div>
                    <div className="pt-3 border-t border-purple-100/50">
                        <h4 className="text-xs font-bold text-purple-800 uppercase tracking-wider mb-1 flex items-center gap-2"><Zap size={12} /> Dica da unnu</h4>
                        <p className="text-xs text-purple-600 italic">"{currentStep.tip}"</p>
                    </div>
                </div>

                {/* Input Area */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 pb-6">
                    {currentStep.component}
                </div>
            </div>

            {/* Static Footer Actions */}
            <div className="shrink-0 p-6 bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                <div className="flex gap-3">
                    <button
                        onClick={() => step > 0 && setStep(s => s - 1)}
                        disabled={step === 0}
                        className={`w-14 h-14 rounded-xl flex items-center justify-center border transition-all ${step === 0 ? 'opacity-30 border-gray-100 cursor-not-allowed text-gray-300' : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-dark hover:border-gray-300'}`}
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <Button
                        fullWidth
                        onClick={() => isLastStep ? onFinish() : setStep(s => s + 1)}
                        variant="secondary"
                        className="h-14 text-base shadow-xl shadow-secondary/20 flex items-center justify-center gap-2 rounded-xl font-black"
                        disabled={isLastStep && !canFinish}
                    >
                        {isLastStep ? 'Salvar Rascunho' : 'Próximo Passo'}
                        {!isLastStep && <ArrowRight size={24} />}
                        {isLastStep && <CheckCircle size={24} />}
                    </Button>
                </div>
            </div>
        </div>
    );
};

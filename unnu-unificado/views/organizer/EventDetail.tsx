
import React, { useState, useEffect } from 'react';
import { Header, Badge, Input, Button } from '../../components/Common';
import {
    Edit3, Share2, Bell, Users, ArrowLeft, Clock, Calendar,
    CheckCircle, Trash2, X, Save, FileText, Eye, LayoutDashboard,
    QrCode, Sparkles, DollarSign, TrendingUp, Plus, Link as LinkIcon, Video, Download,
    Info, AlertCircle, Ticket as TicketIcon, Sparkles as SparklesIcon
} from 'lucide-react';
import { Event, NotificationSchedule, Material, Ticket } from '../../types';
import { EventDetails, TicketDetail, AttendeePostEvent } from '../Attendee';

export const OrganizerEventDetail: React.FC<{
    event: Event,
    onBack: () => void,
    onEdit: () => void,
    onCheckin: () => void,
    onParticipantList: () => void,
    onNotifications: () => void,
    onEditMaterials?: () => void
}> = ({ event, onBack, onEdit, onCheckin, onParticipantList, onNotifications, onEditMaterials }) => {
    const [viewMode, setViewMode] = useState<'management' | 'public'>('management');
    const [publicTab, setPublicTab] = useState<'details' | 'ticket' | 'post_event'>('details');

    // State for Post-Event Materials Management
    const [postMaterials, setPostMaterials] = useState<Material[]>(event.postEventMaterials || []);
    const [newMaterial, setNewMaterial] = useState<{ title: string, url: string }>({ title: '', url: '' });
    const [isAddingMaterial, setIsAddingMaterial] = useState(false);

    const isPast = event.status === 'past';

    // Financial Calculations
    const grossRevenue = event.price * event.attendeesCount;
    const netRevenue = grossRevenue * 0.9; // 10% fee simulation

    // Mock ticket for public preview
    const mockTicket: Ticket = {
        id: 'real-preview-ticket',
        eventId: event.id,
        eventTitle: event.title,
        holderName: 'Seu Nome (Preview)',
        type: event.ticketTiers?.[0]?.title || 'Ingresso Padrão',
        qrCodeData: 'real-preview',
        status: 'valid',
        date: event.date
    };

    const handleAddMaterial = () => {
        if (!newMaterial.title || !newMaterial.url) return;
        const material: Material = {
            title: newMaterial.title,
            type: 'link', // Default to link for quick add
            url: newMaterial.url,
            size: 'N/A'
        };
        setPostMaterials([...postMaterials, material]);
        setNewMaterial({ title: '', url: '' });
        setIsAddingMaterial(false);
    };

    const handleDeleteMaterial = (index: number) => {
        if (confirm('Remover este material?')) {
            setPostMaterials(postMaterials.filter((_, i) => i !== index));
        }
    };

    if (viewMode === 'public') {
        return (
            <div className="min-h-screen bg-white flex flex-col animate-in fade-in duration-300">
                {/* Public Preview Controls - Simplified */}
                <div className="bg-dark/95 backdrop-blur-md pt-10 pb-4 px-4 z-[60] border-b border-white/10 shadow-xl sticky top-0">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/5 p-1 rounded-xl flex gap-1 shadow-inner border border-white/5 flex-1">
                            <button
                                onClick={() => setPublicTab('details')}
                                className={`flex-1 px-2 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${publicTab === 'details' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Loja
                            </button>
                            <button
                                onClick={() => setPublicTab('ticket')}
                                className={`flex-1 px-2 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${publicTab === 'ticket' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Ingresso
                            </button>
                            <button
                                onClick={() => setPublicTab('post_event')}
                                className={`flex-1 px-2 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${publicTab === 'post_event' ? 'bg-white text-dark shadow-lg scale-[1.02]' : 'text-white/40 hover:text-white/70'}`}
                            >
                                Pós
                            </button>
                        </div>

                        <button
                            onClick={() => setViewMode('management')}
                            className="w-11 h-11 bg-white text-dark rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all shrink-0 border-2 border-transparent hover:border-secondary/20"
                            title="Voltar para Gestão"
                        >
                            <Eye size={20} className="text-secondary" />
                        </button>
                    </div>
                </div>

                {/* Public View Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar bg-gray-50">
                    {publicTab === 'details' && (
                        <EventDetails
                            event={event}
                            onBack={() => setViewMode('management')}
                            isPreview={true}
                            onBuy={() => { }}
                        />
                    )}
                    {publicTab === 'ticket' && (
                        <TicketDetail
                            ticket={mockTicket}
                            onBack={() => setViewMode('management')}
                            onViewQRCode={() => { }}
                            eventData={event}
                        />
                    )}
                    {publicTab === 'post_event' && (
                        <AttendeePostEvent
                            event={{ ...event, postEventMaterials: postMaterials }} // Use local state for preview
                            onBack={() => setViewMode('management')}
                        />
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white border-b border-gray-200">
                <div className="relative h-48">
                    <img src={event.image} className="w-full h-full object-cover opacity-90" alt={event.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                    <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
                        <button onClick={onBack} className="p-2 bg-white/20 rounded-full text-white backdrop-blur-md border border-white/20">
                            <ArrowLeft size={24} />
                        </button>
                        <button
                            onClick={() => setViewMode('public')}
                            className="p-2 bg-white/20 rounded-full text-white backdrop-blur-md border border-white/20 hover:bg-white/30 transition-all active:scale-95"
                            title="Ver como Público"
                        >
                            <Eye size={24} />
                        </button>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                        <div className="flex justify-between items-end">
                            <div>
                                <h1 className="text-2xl font-black leading-tight mb-1 tracking-tight">{event.title}</h1>
                                <p className="opacity-90 text-sm font-medium">{event.date} • {event.location.split(',')[0]}</p>
                            </div>
                            <button onClick={onEdit} className="p-2.5 bg-white text-dark rounded-xl shadow-lg active:scale-95 transition-transform">
                                <Edit3 size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className={`grid ${isPast ? 'grid-cols-2' : 'grid-cols-3'} gap-2 p-4 text-center`}>
                    <div onClick={onParticipantList} className="flex flex-col items-center gap-1 p-2 rounded-2xl active:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Users size={24} /></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">Lista</span>
                    </div>

                    {isPast ? (
                        // In Past mode, specific actions
                        <div className="flex flex-col items-center gap-1 p-2 rounded-2xl opacity-50 cursor-not-allowed">
                            <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-2xl flex items-center justify-center"><Bell size={24} /></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-300 mt-1">Encerrado</span>
                        </div>
                    ) : (
                        <>
                            <div onClick={onNotifications} className="flex flex-col items-center gap-1 p-2 rounded-2xl active:bg-gray-50 transition-colors cursor-pointer group">
                                <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Bell size={24} /></div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">Push</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 p-2 rounded-2xl active:bg-gray-50 transition-colors cursor-pointer group">
                                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Share2 size={24} /></div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">Link</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="p-6 space-y-4">
                {/* Compact Sales Card */}
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-dark text-sm tracking-tight flex items-center gap-2">
                            <TrendingUp size={16} className="text-secondary" /> Desempenho
                        </h3>
                        {!isPast && <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black uppercase px-2 py-0.5">Vendas Ativas</Badge>}
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="bg-gray-50 rounded-xl p-2 text-center border border-gray-100">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">Ingressos</div>
                            <div className="text-lg font-black text-dark leading-none">{event.attendeesCount}</div>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-2 text-center border border-gray-100">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">Faturamento</div>
                            <div className="text-lg font-black text-dark leading-none">
                                <span className="text-[10px] align-top mr-0.5">R$</span>
                                {grossRevenue > 1000 ? `${(grossRevenue / 1000).toFixed(1)}k` : grossRevenue}
                            </div>
                        </div>
                        <div className="bg-secondary/5 rounded-xl p-2 text-center border border-secondary/10">
                            <div className="text-[9px] font-bold text-secondary uppercase tracking-wider mb-1">Receita Liq.</div>
                            <div className="text-lg font-black text-secondary leading-none">
                                <span className="text-[10px] align-top mr-0.5">R$</span>
                                {netRevenue > 1000 ? `${(netRevenue / 1000).toFixed(1)}k` : netRevenue}
                            </div>
                        </div>
                    </div>

                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full w-[70%] rounded-full shadow-[0_0_10px_rgba(80,58,136,0.2)]"></div>
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[9px] font-black text-secondary uppercase tracking-widest">70% atingido</span>
                        <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Meta: {Math.round(event.attendeesCount / 0.7)}</span>
                    </div>
                </div>

                {isPast ? (
                    // POST-EVENT MATERIALS SECTION
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-dark text-sm tracking-tight flex items-center gap-2">
                                <FileText size={16} className="text-purple-500" /> Materiais Pós-Evento
                            </h3>
                            <button
                                onClick={() => setIsAddingMaterial(true)}
                                className="w-7 h-7 bg-gray-100 hover:bg-purple-50 text-dark hover:text-purple-600 rounded-full flex items-center justify-center transition-colors"
                            >
                                <Plus size={16} />
                            </button>
                        </div>

                        <div className="space-y-2">
                            {postMaterials.length === 0 && !isAddingMaterial && (
                                <div className="text-center py-6 text-gray-400 text-xs italic border border-dashed border-gray-200 rounded-xl bg-gray-50">
                                    Nenhum material adicionado ainda.
                                </div>
                            )}

                            {postMaterials.map((material, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 group">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${material.type === 'video' ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-500'}`}>
                                            {material.type === 'video' ? <Video size={14} /> : material.type === 'link' ? <LinkIcon size={14} /> : <FileText size={14} />}
                                        </div>
                                        <div className="truncate">
                                            <div className="text-xs font-bold text-dark truncate">{material.title}</div>
                                            <div className="text-[9px] text-gray-400 uppercase font-bold truncate">{material.url}</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteMaterial(idx)}
                                        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}

                            {isAddingMaterial && (
                                <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 animate-in fade-in duration-200">
                                    <h4 className="text-[10px] font-bold text-purple-700 uppercase mb-2">Novo Material</h4>
                                    <div className="space-y-2">
                                        <input
                                            placeholder="Título (ex: Slides)"
                                            className="w-full text-xs p-2 rounded-lg border border-purple-200 focus:outline-none focus:border-purple-400"
                                            value={newMaterial.title}
                                            onChange={e => setNewMaterial({ ...newMaterial, title: e.target.value })}
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <input
                                                placeholder="Link (URL)"
                                                className="flex-1 text-xs p-2 rounded-lg border border-purple-200 focus:outline-none focus:border-purple-400"
                                                value={newMaterial.url}
                                                onChange={e => setNewMaterial({ ...newMaterial, url: e.target.value })}
                                            />
                                            <button
                                                onClick={handleAddMaterial}
                                                disabled={!newMaterial.title || !newMaterial.url}
                                                className="bg-purple-600 text-white px-3 rounded-lg text-xs font-bold disabled:opacity-50"
                                            >
                                                Adicionar
                                            </button>
                                        </div>
                                        <button onClick={() => setIsAddingMaterial(false)} className="text-[10px] text-gray-400 hover:text-gray-600 w-full text-center mt-1">Cancelar</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // ACTIVE EVENT TIERS SECTION
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-dark text-sm tracking-tight mb-4">Lotes & Disponibilidade</h3>
                        <div className="space-y-2">
                            {event.ticketTiers?.map(tier => (
                                <div key={tier.id} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
                                    <div>
                                        <div className="font-bold text-xs text-gray-800">{tier.title}</div>
                                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{tier.batch}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-black text-xs text-dark">R$ {tier.price}</div>
                                        <div className={`text-[9px] font-black uppercase tracking-widest mt-0.5 ${tier.status === 'sold_out' ? 'text-red-500' : 'text-secondary'}`}>
                                            {tier.status === 'sold_out' ? 'Esgotado' : 'Disponível'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export const OrganizerNotifications: React.FC<{ event: Event, onBack: () => void }> = ({ event, onBack }) => {
    const [notifications, setNotifications] = useState<NotificationSchedule[]>(() => {
        // Separar notificações existentes em unnu e manuais
        const existing = event.scheduledNotifications || [];
        return existing.map(n => ({
            ...n,
            type: n.type || 'manual', // Default para manual se não especificado
            date: n.date || '',
            createdAt: n.createdAt || new Date().toISOString()
        }));
    });

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState({
        message: '',
        date: '',
        time: '',
        ticketTierId: ''
    });

    // Obter tipos de ingresso do evento
    const ticketTiers = event.ticketTiers || [];

    // Adicionar notificações padrões da unnu se não existirem
    useEffect(() => {
        setNotifications(prev => {
            const hasUnnuNotifications = prev.some(n => n.type === 'unnu');
            if (!hasUnnuNotifications && event.schedule && event.schedule.length > 0) {
                const unnuNotifications: NotificationSchedule[] = [];

                event.schedule.forEach((scheduleItem, idx) => {
                    if (scheduleItem.time && scheduleItem.title) {
                        // Criar notificação 5 minutos antes de cada atividade
                        const [hours, minutes] = scheduleItem.time.split(':');
                        const notificationTime = new Date();
                        notificationTime.setHours(parseInt(hours), parseInt(minutes) - 5, 0, 0);

                        unnuNotifications.push({
                            id: `unnu-${idx}`,
                            type: 'unnu',
                            time: notificationTime.toTimeString().slice(0, 5),
                            date: scheduleItem.date || event.date,
                            message: `${scheduleItem.title} vai começar em 5 minutos${scheduleItem.speaker ? ` com ${scheduleItem.speaker}` : ''}.`,
                            status: 'pending',
                            createdAt: new Date().toISOString()
                        });
                    }
                });

                if (unnuNotifications.length > 0) {
                    return [...prev, ...unnuNotifications];
                }
            }
            return prev;
        });
    }, [event.schedule, event.date]);

    // Separar notificações
    const unnuNotifications = notifications.filter(n => n.type === 'unnu');
    const manualNotifications = notifications.filter(n => n.type === 'manual');

    // Validar regras de negócio para notificações manuais
    const canAddManualNotification = (ticketTierId: string, date: string): { canAdd: boolean; reason?: string } => {
        if (!date || !ticketTierId) {
            return { canAdd: false, reason: 'Preencha a data e selecione o tipo de ingresso' };
        }

        const selectedDate = new Date(date);
        const eventDate = new Date(event.date);
        const daysUntilEvent = Math.floor((eventDate.getTime() - selectedDate.getTime()) / (1000 * 60 * 60 * 24));

        // Filtrar notificações manuais do mesmo tipo de ingresso
        const tierNotifications = manualNotifications.filter(n => n.ticketTierId === ticketTierId);

        // Verificar se está na última semana (7 dias antes do evento)
        const isLastWeek = daysUntilEvent >= 0 && daysUntilEvent <= 7;

        if (isLastWeek) {
            // Na última semana: máximo 1 por dia durante 7 dias
            const notificationsOnDate = tierNotifications.filter(n => n.date === date);
            if (notificationsOnDate.length >= 1) {
                return { canAdd: false, reason: 'Na última semana, você pode enviar apenas 1 notificação por dia para este tipo de ingresso' };
            }

            // Verificar se já tem 7 notificações na última semana
            const lastWeekNotifications = tierNotifications.filter(n => {
                const nDate = new Date(n.date || '');
                const nDaysUntil = Math.floor((eventDate.getTime() - nDate.getTime()) / (1000 * 60 * 60 * 24));
                return nDaysUntil >= 0 && nDaysUntil <= 7;
            });

            if (lastWeekNotifications.length >= 7) {
                return { canAdd: false, reason: 'Limite de 7 notificações na última semana atingido para este tipo de ingresso' };
            }
        } else {
            // Fora da última semana: máximo 1 a cada 3 dias
            const sortedNotifications = tierNotifications
                .filter(n => n.date)
                .map(n => ({ ...n, dateObj: new Date(n.date!) }))
                .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

            // Verificar se há alguma notificação nos últimos 3 dias
            for (const notif of sortedNotifications) {
                const daysDiff = Math.abs((selectedDate.getTime() - notif.dateObj.getTime()) / (1000 * 60 * 60 * 24));
                if (daysDiff < 3) {
                    return {
                        canAdd: false,
                        reason: `Você já tem uma notificação para este tipo de ingresso em ${Math.floor(daysDiff)} dia(s). Aguarde 3 dias entre envios.`
                    };
                }
            }
        }

        return { canAdd: true };
    };

    const handleSave = () => {
        if (!form.message || !form.time || !form.date) return;

        if (!form.ticketTierId) {
            alert('Selecione o tipo de ingresso para esta notificação');
            return;
        }

        const validation = canAddManualNotification(form.ticketTierId, form.date);
        if (!validation.canAdd) {
            alert(validation.reason);
            return;
        }

        if (editingId) {
            // Update existing
            setNotifications(prev => prev.map(n =>
                n.id === editingId
                    ? {
                        ...n,
                        message: form.message,
                        time: form.time,
                        date: form.date,
                        ticketTierId: form.ticketTierId
                    }
                    : n
            ));
            setEditingId(null);
        } else {
            // Create new
            const newNote: NotificationSchedule = {
                id: Date.now().toString(),
                type: 'manual',
                time: form.time,
                date: form.date,
                message: form.message,
                ticketTierId: form.ticketTierId,
                status: 'pending',
                createdAt: new Date().toISOString()
            };
            setNotifications(prev => [...prev, newNote].sort((a, b) => {
                const dateA = a.date || '';
                const dateB = b.date || '';
                if (dateA !== dateB) return dateA.localeCompare(dateB);
                return a.time.localeCompare(b.time);
            }));
        }
        setShowAddForm(false);
        setForm({ message: '', date: '', time: '', ticketTierId: '' });
    };

    const handleEdit = (note: NotificationSchedule) => {
        setEditingId(note.id);
        setShowAddForm(true);
        setForm({
            message: note.message,
            time: note.time,
            date: note.date || '',
            ticketTierId: note.ticketTierId || ''
        });
    };

    const handleDelete = (id: string) => {
        if (confirm('Tem certeza que deseja excluir esta notificação?')) {
            setNotifications(prev => prev.filter(n => n.id !== id));
            if (editingId === id) {
                setEditingId(null);
                setShowAddForm(false);
                setForm({ message: '', date: '', time: '', ticketTierId: '' });
            }
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setShowAddForm(false);
        setForm({ message: '', date: '', time: '', ticketTierId: '' });
    };

    const handleAddClick = () => {
        setShowAddForm(true);
        setEditingId(null);
        setForm({ message: '', date: '', time: '', ticketTierId: '' });
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <Header
                title="Central de Notificações"
                subtitle={event.title}
                leftAction={
                    <button onClick={onBack} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                }
            />

            <div className="px-6 space-y-6">
                {/* Botão Adicionar */}
                {!showAddForm && (
                    <button
                        onClick={handleAddClick}
                        className="w-full bg-secondary text-white h-14 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        Adicionar Notificação Manual
                    </button>
                )}

                {/* Formulário de Adicionar/Editar */}
                {showAddForm && (
                    <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 p-6 rounded-2xl border-2 border-secondary/20 shadow-lg animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-secondary uppercase tracking-wider">
                                {editingId ? 'Editar Notificação Manual' : 'Nova Notificação Manual'}
                            </h3>
                            <button
                                onClick={handleCancel}
                                className="text-xs font-black text-gray-400 hover:text-dark flex items-center gap-1 uppercase tracking-wider transition-colors"
                            >
                                <X size={16} /> Cancelar
                            </button>
                        </div>

                        {/* Seleção de Tipo de Ingresso */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                Tipo de Ingresso *
                            </label>
                            {ticketTiers.length === 0 ? (
                                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-center gap-2">
                                    <AlertCircle size={16} className="text-yellow-600" />
                                    <p className="text-xs text-yellow-700 font-medium">
                                        Nenhum tipo de ingresso encontrado. Configure os ingressos do evento primeiro.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-2">
                                    {ticketTiers.map(tier => (
                                        <button
                                            key={tier.id}
                                            onClick={() => setForm({ ...form, ticketTierId: tier.id })}
                                            className={`p-3 rounded-xl border-2 transition-all flex items-center gap-2 ${form.ticketTierId === tier.id
                                                ? 'bg-secondary border-secondary text-white shadow-md'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-secondary/50'
                                                }`}
                                        >
                                            <TicketIcon size={16} />
                                            <span className="text-xs font-bold truncate">{tier.title}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <textarea
                            className="w-full p-4 rounded-xl border border-gray-200 text-sm mb-4 focus:outline-none focus:border-secondary resize-none bg-white font-medium leading-relaxed"
                            placeholder="Digite o conteúdo da notificação para os participantes..."
                            rows={4}
                            value={form.message}
                            onChange={e => setForm({ ...form, message: e.target.value })}
                        ></textarea>

                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-2">
                                <Calendar size={18} className="text-secondary" />
                                <input
                                    type="date"
                                    className="w-full text-xs font-bold text-dark focus:outline-none bg-transparent"
                                    value={form.date}
                                    onChange={e => setForm({ ...form, date: e.target.value })}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                            <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-2">
                                <Clock size={18} className="text-secondary" />
                                <input
                                    type="time"
                                    className="w-full text-xs font-bold text-dark focus:outline-none bg-transparent"
                                    value={form.time}
                                    onChange={e => setForm({ ...form, time: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Validação e Regras */}
                        {form.ticketTierId && form.date && (() => {
                            const validation = canAddManualNotification(form.ticketTierId, form.date);
                            return validation.canAdd ? null : (
                                <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 flex items-start gap-2">
                                    <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                                    <p className="text-xs text-red-700 font-medium">{validation.reason}</p>
                                </div>
                            );
                        })()}

                        {/* Info sobre regras */}
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4">
                            <div className="flex items-start gap-2">
                                <Info size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                <div className="text-xs text-blue-700">
                                    <p className="font-bold mb-1">Regras de Envio:</p>
                                    <ul className="list-disc list-inside space-y-0.5">
                                        <li>1 notificação a cada 3 dias para cada tipo de ingresso</li>
                                        <li>Na última semana: 1 por dia durante 7 dias</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleSave}
                            disabled={!form.message || !form.time || !form.date || !form.ticketTierId}
                            className={`w-full text-white h-14 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 ${!form.message || !form.time || !form.date || !form.ticketTierId
                                ? 'bg-gray-300 cursor-not-allowed shadow-none'
                                : 'bg-secondary shadow-secondary/30 hover:bg-secondary-dark'
                                }`}
                        >
                            {editingId ? <Save size={18} /> : <SparklesIcon size={18} />}
                            {editingId ? 'Salvar Alterações' : 'Agendar Notificação'}
                        </button>
                    </div>
                )}

                {/* Notificações Padrões da unnu */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                        <h3 className="text-lg font-black text-dark">Notificações Padrões da unnu</h3>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            Automáticas
                        </Badge>
                    </div>

                    {unnuNotifications.length > 0 ? (
                        <div className="space-y-3">
                            {unnuNotifications.map(n => (
                                <div key={n.id} className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <SparklesIcon size={14} className="text-primary" />
                                                <span className="text-xs font-bold text-primary uppercase">unnu</span>
                                                <span className="text-xs text-gray-400">
                                                    {n.date && new Date(n.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} às {n.time}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-dark leading-relaxed">{n.message}</p>
                                            <span className="text-xs text-gray-400 mt-1 block">
                                                {n.status === 'sent' ? '✓ Enviada' : '⏳ Agendada'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-gray-50 rounded-xl p-6 text-center border border-dashed border-gray-200">
                            <Bell size={24} className="text-gray-300 mx-auto mb-2" />
                            <p className="text-xs font-medium text-gray-400">Nenhuma notificação padrão configurada</p>
                        </div>
                    )}
                </div>

                {/* Notificações Manuais */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-6 bg-secondary rounded-full"></div>
                        <h3 className="text-lg font-black text-dark">Notificações Manuais</h3>
                        <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                            {manualNotifications.length}
                        </Badge>
                    </div>

                    {manualNotifications.length > 0 ? (
                        <div className="space-y-3">
                            {manualNotifications.map(n => {
                                const tier = ticketTiers.find(t => t.id === n.ticketTierId);
                                return (
                                    <div key={n.id} className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <span className="text-xs font-bold text-secondary uppercase">Manual</span>
                                                    {tier && (
                                                        <Badge variant="outline" className="text-xs bg-secondary/10 text-secondary border-secondary/20">
                                                            {tier.title}
                                                        </Badge>
                                                    )}
                                                    <span className="text-xs text-gray-400">
                                                        {n.date && new Date(n.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} às {n.time}
                                                    </span>
                                                </div>
                                                <p className="text-sm font-medium text-dark leading-relaxed">{n.message}</p>
                                                <span className="text-xs text-gray-400 mt-1 block">
                                                    {n.status === 'sent' ? '✓ Enviada' : '⏳ Agendada'}
                                                </span>
                                            </div>
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => handleEdit(n)}
                                                    className="p-2 text-gray-400 hover:text-secondary hover:bg-secondary/5 rounded-lg transition-all"
                                                    title="Editar"
                                                >
                                                    <Edit3 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(n.id)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                    title="Excluir"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-gray-50 rounded-xl p-6 text-center border border-dashed border-gray-200">
                            <Bell size={24} className="text-gray-300 mx-auto mb-2" />
                            <p className="text-xs font-medium text-gray-400">Nenhuma notificação manual criada</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


import React, { useState, useEffect, useRef } from 'react';
import { Ticket, Event } from '../../types';
import { MOCK_EVENTS } from '../../services/mockData';
import { Header, Button, Badge } from '../../components/Common';
import { 
    ArrowLeft, QrCode, MapPin, Navigation, Map, Sun, CloudRain, Umbrella, 
    Locate, Key, PlayCircle, FileText, Download, Info, X, FileCheck, 
    Linkedin, Instagram, MessageCircle, CheckCircle2, AlertCircle, Zap
} from 'lucide-react';
import { getScheduleItemStatus, parseEventDate, MOCK_TODAY } from './SharedAttendee';

export const Wallet: React.FC<{ 
    tickets: Ticket[], 
    onViewTicket: (t: Ticket) => void, 
    onViewPostEvent: (e: Event) => void, 
    onEventDetails: (e: Event) => void 
}> = ({ tickets, onViewTicket, onViewPostEvent, onEventDetails }) => {
    const [activeTab, setActiveTab] = useState<'valid' | 'past'>('valid');
    const [showUXAlerts, setShowUXAlerts] = useState(false);
    const [hasUnreadAlerts, setHasUnreadAlerts] = useState(true);

    const displayTickets = tickets.filter(t => activeTab === 'valid' ? t.status === 'valid' : t.status !== 'valid');

    return (
        <div className="min-h-screen bg-gray-50 pb-24 pt-12 px-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-dark">Minha Carteira</h1>
                
                <button 
                    onClick={() => { setShowUXAlerts(true); setHasUnreadAlerts(false); }}
                    className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm border active:scale-95 transition-all relative bg-white border-gray-100 text-gray-600"
                >
                    <AlertCircle size={20} />
                    {hasUnreadAlerts && (
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-500 border-2 border-white rounded-full"></span>
                    )}
                </button>
            </div>
            
            <div className="flex p-1 bg-white rounded-xl mb-6 border border-gray-200 shadow-sm">
                <button 
                    onClick={() => setActiveTab('valid')} 
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${activeTab === 'valid' ? 'bg-primary text-dark shadow-sm' : 'text-gray-400'}`}
                >
                    Próximos
                </button>
                <button 
                    onClick={() => setActiveTab('past')} 
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${activeTab === 'past' ? 'bg-primary text-dark shadow-sm' : 'text-gray-400'}`}
                >
                    Histórico
                </button>
            </div>

            <div className="space-y-4">
                {displayTickets.map(ticket => {
                    const event = MOCK_EVENTS.find(e => e.id === ticket.eventId);
                    if (!event) return null;
                    return (
                        <div 
                            key={ticket.id} 
                            onClick={() => {
                                if (activeTab === 'valid') onViewTicket(ticket);
                                else if (event.status === 'past') onViewPostEvent(event);
                            }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex relative cursor-pointer active:scale-[0.98] transition-transform"
                        >
                            {/* Left Side: Image & Dashed Border */}
                            <div className="w-24 bg-gray-100 relative border-r-2 border-dashed border-gray-200">
                                <img src={event.image} className={`w-full h-full object-cover ${activeTab === 'past' ? 'grayscale opacity-70' : ''}`} />
                                {activeTab === 'valid' && <div className="absolute inset-0 bg-secondary/10"></div>}
                            </div>
                            
                            {/* Ticket Holes (Picotes) */}
                            <div className="absolute -top-3 left-24 -ml-3 w-6 h-6 bg-gray-50 rounded-full z-10"></div>
                            <div className="absolute -bottom-3 left-24 -ml-3 w-6 h-6 bg-gray-50 rounded-full z-10"></div>

                            {/* Right Side: Content */}
                            <div className="flex-1 p-4 pl-5 flex flex-col justify-center">
                                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">{event.date}</div>
                                <h3 className="font-bold text-dark leading-tight mb-2">{event.title}</h3>
                                {activeTab === 'valid' ? (
                                    <div className="inline-flex items-center gap-1.5 text-xs text-secondary font-bold">
                                        <QrCode size={14} /> Ver Ingresso
                                    </div>
                                ) : (
                                    <div className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                                        <FileCheck size={14} /> Ver Materiais
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
                {displayTickets.length === 0 && (
                    <div className="text-center py-10 text-gray-400">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
                            <QrCode size={32} />
                        </div>
                        <p className="text-sm">Você não tem ingressos nesta categoria.</p>
                    </div>
                )}
            </div>

            {showUXAlerts && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-6 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-orange-50">
                            <h3 className="font-bold text-orange-800 flex items-center gap-2"><AlertCircle size={18}/> Infos dos Eventos</h3>
                            <button onClick={() => setShowUXAlerts(false)} className="text-orange-800/50 hover:text-orange-800"><X size={20}/></button>
                        </div>
                        <div className="p-4 space-y-3">
                            <div className="p-3 bg-orange-50 rounded-xl border border-orange-100 flex gap-3">
                                <Zap size={18} className="text-orange-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-orange-900">Check-in Liberado!</p>
                                    <p className="text-xs text-orange-700">O credenciamento para o Fintech Summit já está aberto.</p>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                                <CloudRain size={18} className="text-blue-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-blue-900">Previsão do Tempo</p>
                                    <p className="text-xs text-blue-700">Previsão de chuva hoje para o Workshop de Liderança.</p>
                                </div>
                            </div>
                            <div className="p-3 bg-green-50 rounded-xl border border-green-100 flex gap-3">
                                <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-green-900">Certificado Emitido</p>
                                    <p className="text-xs text-green-700">Seu certificado do Python Brasil já está disponível no histórico.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export const TicketDetail: React.FC<{ ticket: Ticket, onBack: () => void, onViewQRCode: () => void, eventData?: Event }> = ({ ticket, onBack, onViewQRCode, eventData }) => {
    const event = eventData || MOCK_EVENTS.find(e => e.id === ticket.eventId);
    const materialsRef = useRef<HTMLDivElement>(null);
    const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

    // Multi-day schedule logic
    const scheduleDates = Array.from(new Set(event?.schedule?.map(s => s.date).filter(Boolean) as string[]));
    const [activeScheduleDate, setActiveScheduleDate] = useState(scheduleDates.length > 0 ? scheduleDates[0] : null);

    if (!event) return <div>Evento não encontrado</div>;

    // Lógica para Clima (disponível 15 dias antes)
    const eventDate = parseEventDate(event.date);
    const diffDays = Math.ceil((eventDate.getTime() - MOCK_TODAY.getTime()) / (1000 * 60 * 60 * 24));
    const weatherAvailable = diffDays >= 0 && diffDays <= 15;

    // Lógica para Credenciamento vinculado a documento
    const accreditationKeywords = ['credenciamento', 'acesso', 'instruções', 'guia', 'checkin', 'mapa'];
    const accreditationDocIndex = event.preEventMaterials?.findIndex(m => 
        accreditationKeywords.some(keyword => m.title.toLowerCase().includes(keyword))
    );

    const handleAccreditationClick = () => {
        if (accreditationDocIndex !== undefined && accreditationDocIndex !== -1) {
            setHighlightedIndex(accreditationDocIndex);
            materialsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => setHighlightedIndex(null), 3000);
        }
    };

    const openMap = (type: 'google' | 'waze') => {
        const query = encodeURIComponent(`${event.location}`);
        const url = type === 'google' 
            ? `https://www.google.com/maps/search/?api=1&query=${query}`
            : `https://waze.com/ul?q=${query}`;
        window.open(url, '_blank');
    };

    // Filter schedule if multiple dates exist
    const displaySchedule = scheduleDates.length > 0 && activeScheduleDate
        ? event.schedule?.filter(s => s.date === activeScheduleDate)
        : event.schedule;

    // Determine Start Time for Header (Use explicit event time or first schedule item time)
    const headerTime = event.time;

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            <div className="relative h-64">
                <img src={event.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
                    <button onClick={onBack} className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/30">
                        <ArrowLeft size={24} />
                    </button>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                    <Badge className="mb-2 bg-white/20 border-none text-white backdrop-blur">{ticket.type}</Badge>
                    <h1 className="text-2xl font-black leading-tight mb-1">{event.title}</h1>
                    <p className="text-sm font-medium opacity-90">{event.date} • {headerTime}</p>
                </div>
            </div>

            <div className="px-6 -mt-6 relative z-10 mb-6 flex justify-end">
                <button 
                    onClick={onViewQRCode}
                    className="w-12 h-12 bg-dark text-white rounded-2xl shadow-xl shadow-dark/20 flex items-center justify-center transition-transform active:scale-95 border-2 border-white"
                >
                    <QrCode size={24} />
                </button>
            </div>

            <div className="px-6 space-y-6">
                <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
                    {/* Cabeçalho da Localização: Ícone e Texto */}
                    <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                            <MapPin size={20} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-dark text-sm mb-1">Localização</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">{event.location}</p>
                        </div>
                    </div>

                    {/* Botões de Navegação: Ocupando toda a largura */}
                    <div className="flex gap-3 mb-5">
                        <button onClick={() => openMap('waze')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-dark text-xs font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-100">
                            <Navigation size={14} className="text-blue-500" /> Waze
                        </button>
                        <button onClick={() => openMap('google')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-dark text-xs font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-100">
                            <Map size={14} className="text-green-600" /> Maps
                        </button>
                    </div>

                    {/* Linha de Badges de Informação */}
                    <div className="flex gap-2 pt-4 border-t border-gray-50">
                        <div className="flex-1 text-center p-3 bg-gray-50 rounded-2xl">
                            <div className="text-secondary mb-1.5 flex justify-center">
                                {weatherAvailable ? (event.weatherForecast?.icon === 'sun' ? <Sun size={20}/> : <CloudRain size={20}/>) : <Umbrella size={20} className="opacity-20"/>}
                            </div>
                            <div className="text-xs font-black text-dark leading-none mb-1">
                                {weatherAvailable ? (event.weatherForecast?.temp || '24°C') : '--'}
                            </div>
                            <div className="text-[8px] text-gray-400 uppercase font-black tracking-tighter">
                                {weatherAvailable ? "Previsão p/ o dia" : "Previsão em breve"}
                            </div>
                        </div>

                        {event.venueType && (
                            <div className="flex-1 text-center p-3 bg-gray-50 rounded-2xl">
                                <div className="text-secondary mb-1.5 flex justify-center"><Locate size={20}/></div>
                                <div className="text-xs font-black text-dark leading-none mb-1">{event.venueType === 'indoor' ? 'Fechado' : 'Aberto'}</div>
                                <div className="text-[8px] text-gray-400 uppercase font-black tracking-tighter">Ambiente</div>
                            </div>
                        )}

                        {accreditationDocIndex !== undefined && accreditationDocIndex !== -1 && (
                            <button onClick={handleAccreditationClick} className="flex-1 text-center p-3 bg-primary/10 border border-primary/20 rounded-2xl active:scale-95 transition-transform group">
                                <div className="text-primary-dark mb-1.5 flex justify-center group-hover:scale-110 transition-transform"><Key size={20}/></div>
                                <div className="text-xs font-black text-dark leading-none mb-1">Manual</div>
                                <div className="text-[8px] text-gray-400 uppercase font-black tracking-tighter">Acesso</div>
                            </button>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-dark text-lg mb-4 ml-1">Cronograma</h3>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative min-h-[300px]">
                        
                        {/* Day Tabs */}
                        {scheduleDates.length > 0 && (
                            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-2">
                                {scheduleDates.map(date => (
                                    <button 
                                        key={date}
                                        onClick={() => setActiveScheduleDate(date)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                                            activeScheduleDate === date 
                                            ? 'bg-secondary text-white shadow-md' 
                                            : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                                        }`}
                                    >
                                        {date}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-gray-100" style={{ top: scheduleDates.length > 0 ? '80px' : '24px' }}></div>
                        
                        <div className="space-y-6 relative">
                            {displaySchedule?.map((item, i) => {
                                // Simple logic just for display purposes in this context
                                const status = getScheduleItemStatus(item.time);
                                // If it's a future date event, all items are future. 
                                // Ideally needs complex date comparison logic, but for UI mockup this suffices.
                                const isCurrent = status === 'current' && (!item.date || item.date.includes('15')); 
                                const isPast = status === 'past' && (!item.date || item.date.includes('14'));

                                return (
                                    <div key={i} className={`flex gap-5 relative transition-all duration-500 ${isPast ? 'opacity-40 grayscale' : 'opacity-100'}`}>
                                        <div className={`w-3 h-3 rounded-full border-2 border-white ring-4 absolute left-[10.5px] top-1 z-10 transition-all
                                            ${isCurrent ? 'bg-primary ring-primary/20 animate-pulse scale-125' : isPast ? 'bg-gray-300 ring-gray-50' : 'bg-secondary ring-gray-50'}
                                        `}></div>
                                        <div className="pl-8 flex-1">
                                            <div className={`text-xs font-black mb-0.5 ${isCurrent ? 'text-primary-dark' : 'text-secondary'}`}>{item.time}</div>
                                            <div className={`text-sm font-bold transition-colors ${isCurrent ? 'text-dark' : 'text-dark'}`}>{item.title}</div>
                                            {item.speaker && <div className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                                                {item.speaker}
                                            </div>}
                                            {isCurrent && (
                                                <div className="inline-flex items-center gap-1.5 mt-2 bg-primary/20 px-2 py-1 rounded-lg">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-dark animate-ping"></span>
                                                    <span className="text-[9px] font-black text-primary-dark uppercase tracking-wider">Acontecendo agora</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                            {(!displaySchedule || displaySchedule.length === 0) && (
                                <div className="text-center py-8 text-gray-400 text-xs italic">Nenhuma atividade neste dia.</div>
                            )}
                        </div>
                    </div>
                </div>

                <div ref={materialsRef}>
                    <h3 className="font-bold text-dark text-lg mb-4 ml-1">Materiais Pré-evento</h3>
                    <div className="space-y-3">
                        {event.preEventMaterials?.map((m, i) => (
                            <div 
                                key={i} 
                                className={`bg-white p-4 rounded-2xl border flex items-center justify-between transition-all cursor-pointer shadow-sm ${
                                    highlightedIndex === i ? 'border-primary ring-4 ring-primary/10 scale-[1.02] shadow-lg animate-pulse' : 'border-gray-100 hover:border-secondary/20'
                                }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${m.type === 'video' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                                        {m.type === 'video' ? <PlayCircle size={22}/> : <FileText size={22}/>}
                                    </div>
                                    <div>
                                        <div className="font-bold text-dark text-sm leading-tight">{m.title}</div>
                                        <div className="text-[10px] text-gray-400 capitalize font-bold mt-0.5">{m.type} {m.size ? `• ${m.size}` : ''}</div>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 text-gray-400 group-hover:bg-primary/20 group-hover:text-primary-dark transition-colors">
                                    <Download size={18} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-gray-100 z-50">
                <button 
                    onClick={onViewQRCode}
                    className="w-full bg-dark text-white h-16 rounded-2xl shadow-xl shadow-dark/20 flex items-center justify-center gap-3 font-black text-sm active:scale-95 transition-transform"
                >
                    <QrCode size={20} />
                    Abrir Ingresso (QR Code)
                </button>
            </div>
        </div>
    );
};

export const TicketQRCode: React.FC<{ ticket: Ticket, onBack: () => void }> = ({ ticket, onBack }) => {
    return (
        <div className="fixed inset-0 bg-dark z-50 flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in duration-300">
            <button onClick={onBack} className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 rounded-full p-2">
                <X size={24} />
            </button>
            
            <div className="bg-white rounded-[40px] p-8 w-full max-w-sm text-center shadow-2xl relative overflow-hidden">
                <div className="w-10 h-10 bg-dark rounded-full absolute -left-5 top-1/2 -translate-y-1/2"></div>
                <div className="w-10 h-10 bg-dark rounded-full absolute -right-5 top-1/2 -translate-y-1/2"></div>
                <div className="border-b-2 border-dashed border-gray-200 absolute left-0 right-0 top-1/2 -translate-y-1/2 opacity-50"></div>
                
                <div className="mb-10 relative z-10 bg-white inline-block px-4">
                    <h2 className="text-xl font-black text-dark leading-tight mb-1">{ticket.eventTitle}</h2>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{ticket.date}</p>
                </div>
                
                <div className="bg-white p-4 relative z-10 mb-4">
                   <div className="w-56 h-56 bg-white border-8 border-gray-50 rounded-[32px] mx-auto flex items-center justify-center text-dark mb-4 p-4">
                       <QrCode size={160} />
                   </div>
                   <div className="text-[10px] font-mono text-gray-300 tracking-[0.3em] uppercase">{ticket.id.toUpperCase()}</div>
                </div>

                <div className="mt-6 relative z-10 bg-white inline-block px-4">
                    <div className="text-sm font-black text-dark uppercase">{ticket.holderName}</div>
                    <Badge className="mt-1.5 bg-secondary text-white border-none px-3 py-1 font-black">{ticket.type}</Badge>
                </div>
            </div>
            
            <div className="text-white/40 text-[10px] mt-10 text-center max-w-xs font-black uppercase tracking-[0.2em]">
                unnu segurança • QR Code dinâmico
            </div>
        </div>
    );
};

export const AttendeePostEvent: React.FC<{ event: Event, onBack: () => void }> = ({ event, onBack }) => {
    const [showCertificate, setShowCertificate] = useState(false);

    return (
        <div className="min-h-screen bg-white pb-24 relative">
            <div className="h-48 relative">
                 <img src={event.image} className="w-full h-full object-cover grayscale" />
                 <div className="absolute inset-0 bg-black/60"></div>
                 <button onClick={onBack} className="absolute top-12 left-6 text-white"><ArrowLeft /></button>
                 <div className="absolute bottom-6 left-6 text-white">
                     <h1 className="text-2xl font-bold mb-1">{event.title}</h1>
                     <p className="opacity-80 text-sm">Evento Encerrado</p>
                 </div>
            </div>

            <div className="p-6">
                <div className="bg-gradient-to-r from-secondary to-secondary-dark rounded-3xl p-6 text-white mb-8 shadow-xl shadow-secondary/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="font-bold text-lg mb-1">Certificado Disponível</h3>
                        <p className="text-sm opacity-90 mb-4">Parabéns por concluir sua participação!</p>
                        <Button 
                            onClick={() => setShowCertificate(true)} 
                            className="bg-white text-secondary hover:bg-gray-100 text-sm h-10 w-full font-black"
                        >
                            <FileCheck size={18} className="mr-2" /> Emitir Certificado
                        </Button>
                    </div>
                    <div className="absolute -right-6 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                </div>

                <h3 className="font-bold text-dark mb-4 ml-1">Materiais do Evento</h3>
                <div className="space-y-3">
                    {event.postEventMaterials?.map((m, i) => (
                        <div key={i} className="flex items-center p-4 border border-gray-100 bg-gray-50 rounded-2xl gap-4 hover:bg-gray-100 cursor-pointer transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                                {m.type === 'video' ? <PlayCircle size={20}/> : <FileText size={20}/>}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-dark text-sm">{m.title}</div>
                                <div className="text-xs text-gray-400 font-medium">{m.size || 'Link externo'}</div>
                            </div>
                            <Download size={18} className="text-gray-300" />
                        </div>
                    ))}
                    {!event.postEventMaterials?.length && <p className="text-gray-400 text-sm p-4 bg-gray-50 rounded-2xl border border-dashed text-center">Nenhum material de encerramento disponível.</p>}
                </div>
            </div>

            {showCertificate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative">
                        <button 
                            onClick={() => setShowCertificate(false)}
                            className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 rounded-full p-2 text-dark transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8 text-center border-b border-gray-200 bg-[#fdfbf7]">
                            <div className="border-4 border-double border-secondary/20 p-6 relative">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-4 bg-[#fdfbf7] px-4">
                                    <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-xs mx-auto">UN</div>
                                </div>
                                
                                <h2 className="text-2xl font-serif text-dark mt-4 mb-2 uppercase tracking-widest font-bold">Certificado</h2>
                                <p className="text-gray-500 text-xs uppercase tracking-wide mb-8">de participação</p>

                                <p className="text-sm text-gray-600 mb-2">Certificamos que</p>
                                <h3 className="text-xl font-bold text-secondary mb-2 font-serif italic">João Silva</h3>
                                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                                    participou do evento <strong>{event.title}</strong> realizado em {event.date}, com carga horária de 8 horas.
                                </p>

                                <div className="flex justify-center gap-12 mt-8">
                                    <div className="text-center">
                                        <div className="w-24 border-b border-gray-400 mb-1"></div>
                                        <p className="text-[10px] text-gray-400 uppercase font-black">unnu Plataforma</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="w-24 border-b border-gray-400 mb-1"></div>
                                        <p className="text-[10px] text-gray-400 uppercase font-black">{event.organizerName}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-white">
                            <Button fullWidth className="mb-4 gap-2 font-black" onClick={() => alert("Download iniciado!")}>
                                <Download size={18} /> Baixar PDF
                            </Button>
                            
                            <div className="text-center">
                                <p className="text-xs text-gray-400 font-black uppercase mb-3 tracking-widest">Compartilhar conquista</p>
                                <div className="flex justify-center gap-4">
                                    <button className="w-12 h-12 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                                        <Linkedin size={20} />
                                    </button>
                                    <button className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white flex items-center justify-center hover:opacity-90 transition-all shadow-lg shadow-pink-500/20">
                                        <Instagram size={20} />
                                    </button>
                                    <button className="w-12 h-12 rounded-full bg-[#25d366] text-white flex items-center justify-center hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20">
                                        <MessageCircle size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

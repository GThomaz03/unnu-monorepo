
import React, { useState, useMemo } from 'react';
import { NetworkingProfile, ChatMessage, Event } from '../../types';
import { MOCK_EVENTS, MOCK_PROFILES, MOCK_CHATS, MOCK_CURRENT_USER } from '../../services/mockData';
import { Header, Button, Input, Badge } from '../../components/Common';
import { 
    ArrowLeft, Camera, ChevronRight, Lock, Clock, Users, MessageSquare, 
    Settings, X, Check, Send, Search, ZapIcon, MoreVertical, Paperclip, 
    Smile, CheckCircle2, User, SearchIcon
} from 'lucide-react';
import { isNetworkingOpen } from './SharedAttendee';
import { getAvatarByProfession } from '../../src/utils/avatars';

const FIXED_TAGS = [
    'Tecnologia', 'SaaS', 'Marketing', 'IA', 'Blockchain', 
    'Finanças', 'Design', 'Vendas', 'Cloud', 'Investimento', 
    'Networking', 'Startups', 'Educação', 'Carreira', 'Dev', 
    'Produto', 'Inovação', 'Growth', 'Data Science', 'UX/UI', 
    'Cripto', 'Liderança', 'Agile', 'Venture', 'Sustentabilidade'
].sort();

export const NetworkingSetup: React.FC<{ eventTitle: string, onComplete: () => void }> = ({ eventTitle, onComplete }) => {
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [role, setRole] = useState<string>(MOCK_CURRENT_USER.role || '');
    const [company, setCompany] = useState<string>(MOCK_CURRENT_USER.company || '');
    const [lookingFor, setLookingFor] = useState<string>('');

    const avatar = useMemo(() => getAvatarByProfession(role), [role]);

    const filteredTags = useMemo(() => {
        const available = FIXED_TAGS.filter(tag => !selectedTags.includes(tag));
        if (!searchTerm.trim()) return available;
        return available.filter(tag => 
            tag.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, selectedTags]);

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else if (selectedTags.length < 5) {
            setSelectedTags([...selectedTags, tag]);
            setSearchTerm('');
        }
    };

    const handleComplete = () => {
        // Aqui você salvaria os dados do perfil de networking
        // Por enquanto apenas chama onComplete
        onComplete();
    };

    return (
        <div className="min-h-screen bg-background pt-12 px-6 pb-6 overflow-y-auto">
            <h1 className="text-2xl font-black text-dark mb-2 tracking-tight">Perfil de Networking</h1>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">Configure como você aparecerá para os outros participantes de <strong>{eventTitle}</strong>.</p>

            <div className="space-y-6">
                <div className="flex justify-center mb-2">
                    <div 
                        className="w-24 h-24 rounded-full flex items-center justify-center text-5xl relative overflow-hidden shadow-lg border-4 border-white transition-all duration-300"
                        style={{ backgroundColor: avatar.bgColor }}
                    >
                        <span className="transition-transform duration-300 hover:scale-110">{avatar.emoji}</span>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-400 font-medium">Seu avatar é gerado automaticamente baseado no seu cargo</p>

                <div className="space-y-5">
                    <Input 
                        label="Seu Cargo / Função" 
                        placeholder="Ex: Desenvolvedor Senior" 
                        className="bg-white" 
                        defaultValue={role}
                        onChange={(e) => {
                            setRole(e.target.value);
                        }}
                    />
                    <Input 
                        label="Empresa" 
                        placeholder="Ex: Tech Solutions" 
                        className="bg-white"
                        defaultValue={company}
                        onChange={(e) => {
                            setCompany(e.target.value);
                        }}
                    />
                    
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">O que você busca</label>
                        <textarea 
                            className="w-full bg-white border border-gray-200 text-dark rounded-2xl px-4 py-3.5 focus:outline-none focus:border-primary h-24 text-sm font-medium placeholder:text-gray-300 shadow-sm" 
                            placeholder="Ex: Parcerias estratégicas, oportunidades de carreira, networking..."
                            value={lookingFor}
                            onChange={(e) => setLookingFor(e.target.value)}
                        />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Interesses (Máx 5)</label>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full transition-colors ${selectedTags.length === 5 ? 'bg-dark text-white' : 'bg-gray-100 text-gray-500'}`}>
                                {selectedTags.length}/5
                            </span>
                        </div>
                        
                        {/* Tags Selecionadas - Agora em Dark/Preto para evitar roxo */}
                        {selectedTags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4 animate-in fade-in duration-300">
                                {selectedTags.map(tag => (
                                    <button 
                                        key={tag} 
                                        onClick={() => toggleTag(tag)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-dark text-white rounded-xl text-xs font-black shadow-md active:scale-95 transition-transform"
                                    >
                                        {tag}
                                        <X size={12} className="text-white/70" />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Busca e Sugestões (Limitadas a 3 linhas visualmente) */}
                        {selectedTags.length < 5 && (
                            <div className="space-y-3">
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                                        <SearchIcon size={16} />
                                    </div>
                                    <input 
                                        type="text"
                                        placeholder="Buscar interesses..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-white border border-gray-200 text-dark rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-dark transition-all shadow-sm font-medium"
                                    />
                                </div>

                                {/* Container de Tags Sugeridas - Neutro */}
                                <div className="max-h-[108px] overflow-y-auto no-scrollbar py-1">
                                    <div className="flex flex-wrap gap-2">
                                        {filteredTags.map(tag => (
                                            <button 
                                                key={tag} 
                                                onClick={() => toggleTag(tag)}
                                                className="px-3 py-1.5 bg-white border border-gray-200 text-gray-500 rounded-xl text-xs font-bold hover:border-dark hover:text-dark hover:bg-gray-50 transition-all active:scale-95 shadow-sm"
                                            >
                                                + {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-10">
                <Button 
                    fullWidth 
                    className={`h-14 font-black text-lg transition-all rounded-2xl ${selectedTags.length === 0 ? 'opacity-50' : 'shadow-xl shadow-primary/20'}`} 
                    onClick={handleComplete}
                    disabled={selectedTags.length === 0}
                >
                    Salvar Perfil
                </Button>
                <p className="text-center text-[9px] text-gray-400 uppercase font-black tracking-[0.2em] mt-6">Sua privacidade é nossa prioridade</p>
            </div>
        </div>
    );
};

export const NetworkingEventList: React.FC<{ onSelectEvent: (id: string, isOpen: boolean) => void, setupEventIds: string[] }> = ({ onSelectEvent, setupEventIds }) => {
    const networkingEvents = MOCK_EVENTS.filter(e => e.isNetworkingEnabled);

    return (
        <div className="min-h-screen bg-background pt-12 px-6 pb-24">
            <h1 className="text-2xl font-black text-dark mb-2 tracking-tight">Networking</h1>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">Conecte-se com participantes dos seus eventos.</p>

            <div className="space-y-4">
                {networkingEvents.map(event => {
                    const isOpen = isNetworkingOpen(event.date);

                    return (
                        <div 
                            key={event.id}
                            onClick={() => onSelectEvent(event.id, isOpen)}
                            className={`bg-white p-4 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden transition-all active:scale-[0.98] cursor-pointer hover:border-primary group`}
                        >
                            <div className="flex gap-4">
                                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                                    <img src={event.image} className="w-full h-full object-cover bg-gray-100" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-dark text-sm leading-tight mb-1 group-hover:text-primary-dark transition-colors">{event.title}</h3>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">{event.date}</p>
                                    
                                    {isOpen ? (
                                        <div className="inline-flex items-center gap-1.5 text-[9px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                            Aberto
                                        </div>
                                    ) : (
                                        <div className="inline-flex items-center gap-1.5 text-[9px] font-black text-gray-400 bg-gray-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                                            <Lock size={10} />
                                            <span>Abre 24h antes</span>
                                        </div>
                                    )}
                                </div>
                                <div className="self-center">
                                    <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export const NetworkingLocked: React.FC<{ eventId: string, onBack: () => void }> = ({ eventId, onBack }) => {
    const event = MOCK_EVENTS.find(e => e.id === eventId);
    
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-6">
                <Lock size={40} />
            </div>
            <h2 className="text-2xl font-black text-dark mb-3 tracking-tight">Busca por Matches Bloqueada</h2>
            <p className="text-gray-500 text-sm mb-2 max-w-[280px] leading-relaxed">
                Seu perfil foi salvo com sucesso!
            </p>
            <p className="text-gray-500 text-sm mb-8 max-w-[280px] leading-relaxed">
                A busca por matches e conexões será liberada <strong className="text-secondary">24 horas antes</strong> do início do evento <strong>{event?.title}</strong> para garantir interações relevantes e próximas ao evento.
            </p>
            <div className="bg-white rounded-2xl p-4 mb-6 max-w-[280px] border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 text-left">
                    <Clock size={20} className="text-secondary shrink-0" />
                    <div>
                        <p className="text-xs font-black text-dark mb-1">Quando será liberado?</p>
                        <p className="text-xs text-gray-500">24 horas antes do evento começar</p>
                    </div>
                </div>
            </div>
            <Button onClick={onBack} variant="secondary" className="px-10 rounded-2xl font-black shadow-md shadow-secondary/20">Voltar para lista</Button>
        </div>
    );
};

export const NetworkingMenu: React.FC<{ 
    eventId: string, 
    onSelectDiscover: () => void, 
    onSelectChat: () => void, 
    onBack: () => void,
    onProfileEdit: () => void 
}> = ({ onSelectDiscover, onSelectChat, onBack, onProfileEdit }) => {
    return (
        <div className="min-h-screen bg-background pt-6 px-6 pb-24 flex flex-col">
            <div className="flex justify-between items-center mb-8">
                <button onClick={onBack} className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-gray-50">
                    <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <div className="flex items-center gap-3 cursor-pointer bg-white px-3 py-1.5 rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-transform" onClick={onProfileEdit}>
                    <div className="w-7 h-7 rounded-full bg-gray-100 border border-gray-200 overflow-hidden">
                        <img src="https://i.pravatar.cc/100?img=33" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Meu Perfil</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-6">
                <button 
                    onClick={onSelectDiscover}
                    className="flex-1 bg-gradient-to-br from-secondary to-secondary-dark rounded-[40px] p-8 text-white shadow-2xl shadow-secondary/20 flex flex-col items-center justify-center gap-4 transition-transform active:scale-95 group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                    <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform border border-white/20">
                        <Search size={36} />
                    </div>
                    <div className="text-center relative z-10">
                        <h2 className="text-3xl font-black mb-1 tracking-tight">Descobrir</h2>
                        <p className="text-white/60 text-sm font-medium">Interesses em comum</p>
                    </div>
                </button>

                <button 
                    onClick={onSelectChat}
                    className="flex-1 bg-white border border-gray-100 rounded-[40px] p-8 text-dark shadow-xl flex flex-col items-center justify-center gap-4 transition-transform active:scale-95 group"
                >
                    <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center group-hover:bg-gray-100 transition-colors relative border border-gray-100">
                        <MessageSquare size={36} className="text-secondary" />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 border-4 border-white rounded-full"></div>
                    </div>
                    <div className="text-center">
                        <h2 className="text-3xl font-black mb-1 tracking-tight">Conversas</h2>
                        <p className="text-gray-400 text-sm font-medium">Matches e chats ativos</p>
                    </div>
                </button>
            </div>
        </div>
    );
};

export const NetworkingDiscovery: React.FC<{ eventId: string, onMatch: (id: string) => void, onBack: () => void }> = ({ onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const profile = MOCK_PROFILES[currentIndex];

    const handleAction = (action: 'skip' | 'connect') => {
        if (action === 'connect') {
            // Animation logic
        }
        if (currentIndex < MOCK_PROFILES.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            alert("Você viu todos os perfis por agora!");
            onBack();
        }
    };

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
            <div className="p-4 flex justify-between items-center relative z-10">
                <button onClick={onBack} className="w-10 h-10 rounded-xl bg-white/80 backdrop-blur flex items-center justify-center shadow-sm border border-gray-100">
                    <ArrowLeft size={20} />
                </button>
                <div className="bg-white/80 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-widest shadow-sm border border-gray-100">
                    Sugestões unnu
                </div>
                <div className="bg-primary/10 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black text-primary-dark shadow-sm border border-primary/10">
                    {currentIndex + 1}/{MOCK_PROFILES.length}
                </div>
            </div>

            <div className="flex-1 px-4 pb-8 flex items-center justify-center relative">
                <div className="w-full max-w-sm bg-white rounded-[40px] shadow-2xl overflow-hidden relative h-[65vh] border border-gray-100">
                    <div className="h-[60%] bg-gray-200 relative">
                        <div className="absolute inset-0 flex items-center justify-center text-gray-300 bg-gray-50">
                            {profile.image ? (
                                <img src={profile.image} className="w-full h-full object-cover" />
                            ) : (
                                <User size={80} />
                            )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                            <h2 className="text-3xl font-black tracking-tight mb-1">{profile.name}</h2>
                            <p className="font-bold text-white/80 text-sm uppercase tracking-wider">{profile.role} • {profile.company}</p>
                        </div>
                    </div>
                    <div className="p-8 h-[40%] flex flex-col">
                        <div className="flex gap-2 flex-wrap mb-5 overflow-hidden h-7">
                            {profile.tags.map(tag => (
                                <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-[9px] font-black uppercase rounded-lg border border-gray-200 whitespace-nowrap">{tag}</span>
                            ))}
                        </div>
                        <div className="space-y-4 mb-auto overflow-y-auto no-scrollbar">
                            <div>
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Sobre</span>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed line-clamp-2">{profile.bio}</p>
                            </div>
                            <div>
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Busco</span>
                                <p className="text-sm text-dark font-bold leading-relaxed line-clamp-1">{profile.lookingFor}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 z-20">
                    <button 
                        onClick={() => handleAction('skip')}
                        className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-red-500 shadow-xl hover:bg-red-50 active:scale-90 transition-all"
                    >
                        <X size={28} />
                    </button>
                    <button 
                        onClick={() => handleAction('connect')}
                        className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-dark shadow-2xl hover:bg-primary-dark active:scale-90 transition-all shadow-primary/30"
                    >
                        <Check size={28} strokeWidth={3} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export const MatchesList: React.FC<{ onSelectChat: (id: string) => void, onBack: () => void, onDiscoverMore?: () => void }> = ({ onSelectChat, onBack, onDiscoverMore }) => {
    return (
        <div className="min-h-screen bg-background pt-12 px-6 pb-32">
             <div className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-gray-50">
                        <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <h1 className="text-2xl font-black text-dark tracking-tight">Conversas</h1>
             </div>

             <div className="space-y-4">
                 {MOCK_PROFILES.map(p => {
                     const hasMatch = !!MOCK_CHATS[p.id];
                     const canChat = hasMatch || p.allowDirectMessages;
                     const lastMessage = MOCK_CHATS[p.id]?.[MOCK_CHATS[p.id].length-1].text;

                     return (
                         <div 
                            key={p.id} 
                            onClick={() => canChat && onSelectChat(p.id)} 
                            className={`flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 transition-all relative overflow-hidden shadow-sm ${
                                !canChat 
                                ? 'opacity-40 grayscale cursor-not-allowed select-none' 
                                : 'active:bg-gray-50 cursor-pointer hover:border-primary/20'
                            }`}
                         >
                             <div className="relative">
                                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 font-black text-xl overflow-hidden border border-gray-200">
                                    {p.image ? <img src={p.image} className="w-full h-full object-cover" /> : p.name.charAt(0)}
                                </div>
                                {hasMatch && (
                                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
                                )}
                             </div>
                             <div className="flex-1 min-w-0">
                                 <div className="flex justify-between items-baseline mb-1">
                                     <div className="flex items-center gap-1.5 min-w-0">
                                        <h3 className="font-bold text-dark truncate text-sm">{p.name}</h3>
                                        {!hasMatch && p.allowDirectMessages && (
                                            <div className="bg-primary/20 text-primary-dark text-[7px] font-black uppercase px-1.5 py-0.5 rounded-md flex items-center gap-0.5 border border-primary/10">
                                               <ZapIcon size={8} fill="currentColor" /> DM
                                            </div>
                                        )}
                                     </div>
                                     {canChat && <span className="text-[10px] font-black text-gray-300 whitespace-nowrap">10:42</span>}
                                 </div>
                                 <p className={`text-xs truncate font-medium ${!canChat ? 'italic text-gray-300' : 'text-gray-500'}`}>
                                     {canChat 
                                        ? (lastMessage || "Toque para iniciar o papo...") 
                                        : "Aguardando seu match..."
                                     }
                                 </p>
                             </div>
                             {!canChat ? (
                                <Lock size={14} className="text-gray-200" />
                             ) : (
                                <ChevronRight size={16} className="text-gray-300" />
                             )}
                         </div>
                     );
                 })}
             </div>

             <div className="mt-12 text-center">
                 <Button 
                    onClick={onDiscoverMore}
                    variant="primary" 
                    fullWidth 
                    className="shadow-2xl shadow-primary/30 h-16 rounded-2xl text-sm font-black uppercase tracking-widest group"
                 >
                    <Users size={20} className="mr-3 group-hover:scale-110 transition-transform" />
                    Expandir minha Rede
                 </Button>
             </div>
        </div>
    );
};

export const ChatView: React.FC<{ chatId: string, onBack: () => void }> = ({ chatId, onBack }) => {
    const profile = MOCK_PROFILES.find(p => p.id === chatId);
    const messages = MOCK_CHATS[chatId] || [];
    const [inputText, setInputText] = useState('');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <div className="bg-white px-5 py-4 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
                <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-dark">
                    <ArrowLeft size={24} />
                </button>
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-black border border-gray-100 overflow-hidden shadow-sm">
                    {profile?.image ? <img src={profile.image} className="w-full h-full object-cover" /> : profile?.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="font-black text-sm text-dark leading-tight truncate">{profile?.name}</div>
                    <div className="text-[10px] font-bold text-gray-400 leading-tight truncate uppercase tracking-tighter">{profile?.role} @ {profile?.company}</div>
                </div>
                <button className="p-2 text-gray-300">
                    <MoreVertical size={20} />
                </button>
            </div>

            <div className="flex-1 p-6 space-y-6 overflow-y-auto no-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
                <div className="text-center">
                   <span className="inline-block text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] bg-white border border-gray-100 px-4 py-1 rounded-full shadow-sm">Segunda-feira</span>
                </div>
                
                {messages.length === 0 && profile?.allowDirectMessages && !MOCK_CHATS[chatId] && (
                    <div className="p-8 bg-white rounded-3xl text-center border border-gray-100 shadow-xl animate-in zoom-in-95 duration-500 max-w-[280px] mx-auto">
                        <div className="w-12 h-12 bg-primary/20 text-primary-dark rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/20">
                           <ZapIcon size={24} fill="currentColor" />
                        </div>
                        <p className="text-[10px] font-black text-dark/40 uppercase tracking-widest mb-2">Direct Message unnu</p>
                        <p className="text-xs text-gray-500 font-medium leading-relaxed">Este perfil permite mensagens diretas sem necessidade de match prévio.</p>
                    </div>
                )}
                
                {messages.map(m => (
                    <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                        <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-medium leading-relaxed shadow-sm ${
                            m.isMe 
                            ? 'bg-secondary text-white rounded-tr-none' 
                            : 'bg-white border border-gray-100 text-gray-700 rounded-tl-none'
                        }`}>
                            {m.text}
                            <div className={`text-[8px] font-black mt-2 flex items-center gap-1 justify-end uppercase tracking-tighter ${m.isMe ? 'text-white/50' : 'text-gray-300'}`}>
                                {m.timestamp}
                                {m.isMe && <CheckCircle2 size={10} />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-white border-t border-gray-100 flex items-center gap-3 pb-8 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
                <button className="p-2.5 text-gray-400 hover:text-secondary bg-gray-50 rounded-xl transition-colors"><Paperclip size={20}/></button>
                <div className="flex-1 relative">
                    <input 
                        className="w-full bg-gray-50 border-none rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/10 font-medium placeholder:text-gray-300"
                        placeholder="Diga algo incrível..."
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                    />
                </div>
                <button 
                    disabled={!inputText.trim()}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        inputText.trim() 
                        ? 'bg-secondary text-white shadow-xl shadow-secondary/30 scale-100 active:scale-90' 
                        : 'bg-gray-100 text-gray-300 scale-95'
                    }`}
                >
                    <Send size={22} />
                </button>
            </div>
        </div>
    );
};

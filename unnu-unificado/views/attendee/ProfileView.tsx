
import React from 'react';
import { Event } from '../../types';
import { MOCK_EVENTS } from '../../services/mockData';
import { Header, Button, Input, Badge } from '../../components/Common';
import { User, CreditCard, Heart, Settings, LogOut, Briefcase, ArrowRight, ArrowLeft, Camera, ChevronRight, Sparkles, HelpCircle, FileText, ShieldCheck, Languages, LogIn } from 'lucide-react';
import { EventCard } from './SharedAttendee';

export const AttendeeProfile: React.FC<{ 
    onLogout: () => void, 
    onNavigate: (v: string) => void, 
    isLoggedIn: boolean,
    onLoginRedirect: () => void,
    hasOrganizerProfile: boolean, 
    onSwitchToOrganizer: () => void, 
    onBecomeOrganizer: () => void 
}> = ({ onLogout, onNavigate, isLoggedIn, onLoginRedirect, hasOrganizerProfile, onSwitchToOrganizer, onBecomeOrganizer }) => {
    
    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 pb-24">
                <div className="bg-white p-6 pt-12 pb-10 rounded-b-[40px] shadow-sm mb-6 text-center border-b border-gray-100">
                    <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6 border-2 border-dashed border-gray-200 text-gray-300">
                        <User size={48} />
                    </div>
                    <h2 className="text-2xl font-black text-dark tracking-tight">Olá, visitante!</h2>
                    <p className="text-gray-500 text-sm mt-2 mb-8 max-w-[220px] mx-auto leading-relaxed">Entre em sua conta para gerenciar ingressos e perfil.</p>
                    
                    <div className="flex flex-col gap-3">
                        <Button fullWidth onClick={onLoginRedirect} className="h-14 shadow-lg shadow-primary/20 font-black">
                           <LogIn size={18} className="mr-2" /> Entrar ou Cadastrar
                        </Button>
                        <button onClick={onBecomeOrganizer} className="text-xs font-bold text-secondary uppercase tracking-widest py-2 hover:underline">Sou um Organizador</button>
                    </div>
                </div>

                <div className="px-6 space-y-3">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">Configurações Base</h3>
                    
                    {[
                        { icon: <Languages size={20} className="text-blue-500" />, label: 'Idioma', sub: 'Português (BR)', action: () => {} },
                        { icon: <HelpCircle size={20} className="text-orange-500" />, label: 'Central de Ajuda', action: () => {} },
                        { icon: <FileText size={20} className="text-purple-500" />, label: 'Termos de Uso', action: () => {} },
                        { icon: <ShieldCheck size={20} className="text-green-500" />, label: 'Privacidade', action: () => {} },
                    ].map((item, i) => (
                        <button key={i} onClick={item.action} className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm active:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                                    {item.icon}
                                </div>
                                <div className="text-left">
                                    <div className="font-bold text-dark text-sm">{item.label}</div>
                                    {item.sub && <div className="text-[10px] text-gray-400 font-medium">{item.sub}</div>}
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-gray-300"/>
                        </button>
                    ))}
                    
                    <p className="text-center text-[9px] text-gray-300 font-black uppercase tracking-[0.3em] pt-8">unnu app • v2.4.1</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white p-6 pt-12 pb-8 rounded-b-3xl shadow-sm mb-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-white shadow-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" className="w-full h-full object-cover"/>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-dark">João Silva</h2>
                        <p className="text-gray-500 text-sm">joao.silva@email.com</p>
                        <Badge variant="default" className="mt-2">Participante</Badge>
                    </div>
                </div>
                {hasOrganizerProfile ? (
                    <div className="p-4 bg-secondary text-white rounded-xl flex items-center justify-between cursor-pointer" onClick={onSwitchToOrganizer}>
                        <div className="flex items-center gap-3">
                            <Briefcase size={20}/>
                            <div><div className="font-bold text-sm">Modo Organizador</div><div className="text-xs opacity-80">Gerenciar meus eventos</div></div>
                        </div>
                        <ArrowRight size={18}/>
                    </div>
                ) : (
                    <div className="p-4 bg-dark text-white rounded-xl flex items-center justify-between cursor-pointer" onClick={onBecomeOrganizer}>
                        <div className="flex items-center gap-3">
                            <Sparkles size={20}/>
                            <div><div className="font-bold text-sm">Tornar-se Organizador</div><div className="text-xs opacity-80">Crie seus eventos</div></div>
                        </div>
                        <ArrowRight size={18}/>
                    </div>
                )}
            </div>
            <div className="px-6 space-y-3">
                {[
                    { icon: <User size={20} />, label: 'Meus Dados', action: () => onNavigate('edit') },
                    { icon: <CreditCard size={20} />, label: 'Pagamentos', action: () => onNavigate('payment') },
                    { icon: <Settings size={20} />, label: 'Configurações', action: () => onNavigate('settings') },
                ].map((item, i) => (
                    <button key={i} onClick={item.action} className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3 text-gray-600">
                            {item.icon}
                            <span className="font-bold text-dark">{item.label}</span>
                        </div>
                        <ChevronRight size={18} className="text-gray-300"/>
                    </button>
                ))}
                <button onClick={onLogout} className="w-full bg-red-50 p-4 rounded-xl flex items-center justify-between mt-6 text-red-600">
                    <div className="flex items-center gap-3"><LogOut size={20} /><span className="font-bold">Sair da Conta</span></div>
                </button>
            </div>
        </div>
    );
};

export const ProfileEdit: React.FC<{ onBack: () => void, onSave: () => void }> = ({ onBack, onSave }) => (
    <div className="min-h-screen bg-white pb-24">
        <Header title="Editar Perfil" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
        <div className="p-6 space-y-6">
            <div className="flex justify-center"><div className="w-24 h-24 rounded-full bg-gray-100 relative"><div className="absolute bottom-0 right-0 p-2 bg-primary rounded-full text-dark"><Camera size={16}/></div></div></div>
            <Input label="Nome Completo" defaultValue="João Silva" />
            <Input label="Email" defaultValue="joao.silva@email.com" />
            <Button fullWidth onClick={onSave}>Salvar Alterações</Button>
        </div>
    </div>
);

export const ProfilePayment: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="min-h-screen bg-white pb-24">
        <Header title="Pagamentos" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
        <div className="p-6">
            <div className="p-4 rounded-xl bg-black text-white mb-6">
                <div className="flex justify-between mb-8"><span className="text-xs opacity-70">Cartão Principal</span><CreditCard size={20}/></div>
                <div className="text-lg font-mono tracking-wider">•••• •••• •••• 4242</div>
            </div>
            <Button variant="outline" fullWidth className="border-dashed">+ Adicionar Novo Cartão</Button>
        </div>
    </div>
);

export const ProfileFavorites: React.FC<{ favoriteIds: string[], onBack: () => void, onEventClick: (e: Event) => void, onToggleFavorite: (id: string) => void }> = ({ favoriteIds, onBack, onEventClick, onToggleFavorite }) => {
    const favorites = MOCK_EVENTS.filter(e => favoriteIds.includes(e.id));
    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <Header title="Meus Favoritos" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
            <div className="p-6">
                {favorites.length > 0 ? favorites.map(e => <EventCard key={e.id} event={e} onClick={() => onEventClick(e)} isFavorite={true} onToggleFavorite={onToggleFavorite} />) : <div className="text-center text-gray-500 mt-10">Nenhum favorito.</div>}
            </div>
        </div>
    );
};

export const ProfileSettings: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="min-h-screen bg-white pb-24">
        <Header title="Configurações" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between"><span className="font-bold text-dark">Notificações Push</span><div className="w-12 h-6 bg-secondary rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div></div>
            <button className="text-sm font-bold text-red-500">Excluir minha conta</button>
        </div>
    </div>
);

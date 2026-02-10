
import React, { useState, useEffect } from 'react';
import { Event, TicketTier } from '../../types';
import { MOCK_EVENTS } from '../../services/mockData';
import { Badge, Button, Header, Input } from '../../components/Common';
import { 
    ArrowLeft, Share2, Heart, Building2, Calendar, MapPin, Target, 
    Clock, ChevronRight, Check, X, Globe, Instagram, Linkedin, 
    Mail, Camera, Plus
} from 'lucide-react';
import { EventCard } from './SharedAttendee';

// EventDetails from old_attendee.tsx
export const EventDetails: React.FC<{ 
    event: Event; 
    onBack: () => void; 
    onBuy: () => void; 
    isPreview?: boolean;
    isFavorite?: boolean;
    onToggleFavorite?: (id: string) => void;
    onOrganizerClick?: () => void;
}> = ({ event, onBack, onBuy, isPreview, isFavorite, onToggleFavorite, onOrganizerClick }) => {
    
    // Select first available tier by default
    const [selectedTierId, setSelectedTierId] = useState<string | null>(null);

    useEffect(() => {
        if (event.ticketTiers && !selectedTierId) {
            const firstAvailable = event.ticketTiers.find(t => t.status === 'available');
            if (firstAvailable) setSelectedTierId(firstAvailable.id);
        }
    }, [event]);

    // Group tickets by batch
    const ticketsByBatch = event.ticketTiers?.reduce((acc, tier) => {
        const batch = tier.batch || 'Geral';
        if (!acc[batch]) acc[batch] = [];
        acc[batch].push(tier);
        return acc;
    }, {} as Record<string, TicketTier[]>) || {};

    const selectedTier = event.ticketTiers?.find(t => t.id === selectedTierId);
    const displayPrice = selectedTier ? selectedTier.price : event.price;

    return (
        <div className="min-h-screen bg-white pb-24 relative">
             <div className="h-64 relative">
                 <img src={event.image} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                 
                 <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
                     <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30">
                         <ArrowLeft size={24} />
                     </button>
                     <div className="flex gap-3">
                         <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30">
                             <Share2 size={20} />
                         </button>
                         {onToggleFavorite && (
                             <button 
                                onClick={() => onToggleFavorite(event.id)}
                                className={`w-10 h-10 rounded-full backdrop-blur flex items-center justify-center transition-colors ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                             >
                                 <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                             </button>
                         )}
                     </div>
                 </div>

                 <div className="absolute bottom-6 left-6 right-6 text-white">
                     <div className="inline-block px-2 py-1 bg-secondary rounded-lg text-[10px] font-bold uppercase mb-2">
                         {event.category}
                     </div>
                     <h1 className="text-2xl font-black leading-tight mb-2">{event.title}</h1>
                     <div className="flex items-center gap-4 text-xs font-medium opacity-90">
                         <div className="flex items-center gap-1"><Calendar size={14}/> {event.date}</div>
                         <div className="flex items-center gap-1"><Clock size={14}/> {event.time}</div>
                     </div>
                 </div>
             </div>

             <div className="px-6 py-6 space-y-6">
                 {/* Organizer Info */}
                 <div onClick={onOrganizerClick} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                     <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center font-bold">
                             {event.organizerName.charAt(0)}
                         </div>
                         <div>
                             <div className="text-xs text-gray-500 font-bold uppercase">Organizado por</div>
                             <div className="text-sm font-bold text-dark">{event.organizerName}</div>
                         </div>
                     </div>
                     <ChevronRight size={16} className="text-gray-400" />
                 </div>

                 {/* Description */}
                 <div>
                     <h3 className="font-bold text-dark text-lg mb-2">Sobre o evento</h3>
                     <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                 </div>

                 {/* Location */}
                 <div>
                     <h3 className="font-bold text-dark text-lg mb-2">Localização</h3>
                     <div className="flex items-start gap-3 text-sm text-gray-500">
                         <MapPin size={18} className="text-secondary mt-0.5 shrink-0" />
                         <div>
                             <span className="font-bold text-dark block">{event.location}</span>
                             {event.locationUrl && <span className="text-xs text-blue-500 underline">Ver no mapa</span>}
                         </div>
                     </div>
                 </div>

                {/* Ticket Tiers Preview - Grouped */}
                {ticketsByBatch && Object.keys(ticketsByBatch).length > 0 && (
                    <div>
                        <h3 className="font-bold text-dark text-lg mb-4">Opções de Ingressos</h3>
                        <div className="space-y-6">
                            {(Object.entries(ticketsByBatch) as [string, TicketTier[]][]).map(([batchName, tiers]) => (
                                <div key={batchName}>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="h-px bg-gray-200 flex-1"></div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{batchName}</span>
                                        <div className="h-px bg-gray-200 flex-1"></div>
                                    </div>
                                    <div className="space-y-3">
                                        {tiers.map(tier => {
                                            const isSelected = selectedTierId === tier.id;
                                            const isAvailable = tier.status === 'available';
                                            return (
                                                <div 
                                                    key={tier.id} 
                                                    onClick={() => isAvailable && setSelectedTierId(tier.id)}
                                                    className={`p-4 rounded-xl border flex justify-between items-center transition-all ${
                                                        !isAvailable 
                                                            ? 'bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed' 
                                                            : isSelected 
                                                                ? 'bg-primary/5 border-primary shadow-sm cursor-pointer' 
                                                                : 'bg-white border-gray-200 cursor-pointer hover:border-gray-300'
                                                    }`}
                                                >
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                                                                {isSelected && <div className="w-1.5 h-1.5 bg-dark rounded-full"></div>}
                                                            </div>
                                                            <span className={`font-bold text-sm ${isSelected ? 'text-dark' : 'text-gray-600'}`}>{tier.title}</span>
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-0.5 ml-6">{tier.description || 'Acesso ao evento'}</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className={`font-black text-sm ${isSelected ? 'text-dark' : 'text-gray-500'}`}>R$ {tier.price}</div>
                                                        {tier.status === 'sold_out' ? (
                                                            <div className="text-[10px] text-red-500 font-bold uppercase">Esgotado</div>
                                                        ) : (
                                                            <div className="text-[10px] text-green-600 font-bold uppercase">Disponível</div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Benefits List Comparison */}
                        {event.benefits && (
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <h3 className="font-bold text-dark text-sm mb-3">O que está incluso</h3>
                                <div className="space-y-2">
                                    {event.benefits?.map(benefit => {
                                        const isIncluded = selectedTier?.includedBenefits.includes(benefit.id);
                                        return (
                                            <div key={benefit.id} className={`flex items-center gap-3 text-sm ${isIncluded ? 'text-dark font-medium' : 'text-gray-400 opacity-60'}`}>
                                                {isIncluded ? (
                                                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-green-600">
                                                        <Check size={12} strokeWidth={3} />
                                                    </div>
                                                ) : (
                                                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-400">
                                                        <X size={12} />
                                                    </div>
                                                )}
                                                {benefit.label}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                )}
             </div>

             {/* Footer Buy Action */}
             <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50">
                 <div className="flex items-center gap-4">
                     <div className="flex-1">
                         <div className="text-xs text-gray-400 font-medium">{selectedTier ? 'Total a pagar' : 'A partir de'}</div>
                         <div className="text-xl font-black text-dark">
                             {displayPrice === 0 ? 'Grátis' : `R$ ${displayPrice}`}
                             <span className="text-xs font-normal text-gray-400 ml-1">/ pessoa</span>
                         </div>
                     </div>
                     <Button onClick={onBuy} className="px-8" disabled={isPreview || !selectedTier}>
                         {isPreview ? 'Pré-visualização' : 'Comprar Ingresso'}
                     </Button>
                 </div>
             </div>
        </div>
    );
};

export const OrganizerPublicProfile: React.FC<{ organizerName: string, onBack: () => void, onEventClick: (e: Event) => void }> = ({ organizerName, onBack, onEventClick }) => {
    const [activeTab, setActiveTab] = useState<'events' | 'about'>('events');
    const events = MOCK_EVENTS.filter(e => e.organizerName === organizerName);
    
    // Configurações mockadas baseadas no organizerName
    const profile = {
        name: organizerName,
        handle: `@${organizerName.toLowerCase().replace(/\s/g, '_')}`,
        bio: 'Criando experiências inesquecíveis no mundo da tecnologia e inovação. Junte-se à nossa comunidade!',
        location: 'São Paulo, SP',
        website: `${organizerName.toLowerCase().replace(/\s/g, '')}.com`,
        instagram: organizerName.toLowerCase().replace(/\s/g, '_'),
        linkedin: organizerName.toLowerCase().replace(/\s/g, '-'),
        email: `contato@${organizerName.toLowerCase().replace(/\s/g, '')}.com`,
        followers: 1250,
        following: 45,
        coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop',
    };

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* Cover Image Area */}
            <div className="h-40 w-full relative bg-gray-200 overflow-hidden">
                <img src={profile.coverImage} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20"></div>
                
                {/* Header Actions */}
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
                    <button onClick={onBack} className="w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <button className="w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors">
                        <Share2 size={20} />
                    </button>
                </div>
            </div>

            {/* Profile Info Section */}
            <div className="px-6 relative">
                <div className="flex justify-between items-end -mt-10 mb-4">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md">
                            <div className="w-full h-full rounded-full bg-secondary text-white flex items-center justify-center overflow-hidden relative border-4 border-white">
                                <span className="text-2xl font-black">{profile.name.charAt(0)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="px-6 py-2 bg-dark text-white rounded-full font-bold text-sm transition-all shadow-sm active:scale-95">
                            Seguir
                        </button>
                    </div>
                </div>

                <div className="space-y-4 mb-6">
                    <div className="animate-in fade-in duration-300">
                        <h1 className="text-2xl font-black text-dark leading-tight">{profile.name}</h1>
                        <div className="text-sm text-gray-500 font-medium mb-3">{profile.handle}</div>
                        <p className="text-dark leading-relaxed text-sm mb-3">
                            {profile.bio}
                        </p>
                        
                        {/* Social Icons & Location */}
                        <div className="flex flex-col gap-3 mb-4">
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><MapPin size={14} className="text-gray-400"/> {profile.location}</span>
                            </div>
                            
                            <div className="flex gap-2">
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white transition-colors">
                                    <Globe size={16} />
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition-colors">
                                    <Instagram size={16} />
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-colors">
                                    <Linkedin size={16} />
                                </a>
                                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-red-500 hover:text-white transition-colors">
                                    <Mail size={16} />
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-4 border-t border-gray-100 pt-3">
                            <div className="text-center">
                                <span className="block font-black text-dark text-sm">{profile.followers}</span>
                                <span className="text-[10px] text-gray-500 uppercase font-bold">Seguidores</span>
                            </div>
                            <div className="text-center">
                                <span className="block font-black text-dark text-sm">{profile.following}</span>
                                <span className="text-[10px] text-gray-500 uppercase font-bold">Seguindo</span>
                            </div>
                            <div className="text-center">
                                <span className="block font-black text-dark text-sm">{events.length}</span>
                                <span className="text-[10px] text-gray-500 uppercase font-bold">Eventos</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 mb-6">
                    <button 
                        onClick={() => setActiveTab('events')}
                        className={`flex-1 pb-3 text-sm font-bold transition-colors relative ${activeTab === 'events' ? 'text-dark' : 'text-gray-400'}`}
                    >
                        Eventos
                        {activeTab === 'events' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dark rounded-t-full"></div>}
                    </button>
                    <button 
                        onClick={() => setActiveTab('about')}
                        className={`flex-1 pb-3 text-sm font-bold transition-colors relative ${activeTab === 'about' ? 'text-dark' : 'text-gray-400'}`}
                    >
                        Sobre
                        {activeTab === 'about' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-dark rounded-t-full"></div>}
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'events' ? (
                    <div className="grid grid-cols-2 gap-3 pb-24">
                        {events.map(event => (
                            <div key={event.id} onClick={() => onEventClick(event)} className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100 active:scale-95 transition-transform">
                                <div className="h-28 relative">
                                    <img src={event.image} className="w-full h-full object-cover" />
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[10px] font-bold">
                                        {event.category}
                                    </div>
                                </div>
                                <div className="p-3">
                                    <div className="text-[10px] font-bold text-secondary mb-1">{event.date}</div>
                                    <h4 className="font-bold text-dark text-xs line-clamp-2 leading-tight mb-2">{event.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-sm text-gray-500 leading-relaxed pb-24 text-center py-8">
                        <p>Informações detalhadas sobre a produtora de eventos apareceriam aqui.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

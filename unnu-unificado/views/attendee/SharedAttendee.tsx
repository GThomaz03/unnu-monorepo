
import React, { useState } from 'react';
import { Event } from '../../types';
import { Card, Badge, Button } from '../../components/Common';
import { Heart, MapPin, Target, LockKeyhole, Sparkles, Info, Settings, X } from 'lucide-react';

// --- Helper Functions ---
export const parseEventDate = (dateStr: string): Date => {
    if (!dateStr) return new Date();
    const months: Record<string, number> = { 'Jan': 0, 'Fev': 1, 'Mar': 2, 'Abr': 3, 'Mai': 4, 'Jun': 5, 'Jul': 6, 'Ago': 7, 'Set': 8, 'Out': 9, 'Nov': 10, 'Dez': 11 };
    const [day, monthStr] = dateStr.split(' ');
    const date = new Date();
    date.setFullYear(2024);
    date.setDate(parseInt(day) || 1);
    date.setMonth(months[monthStr] || 0);
    date.setHours(9, 0, 0, 0);
    return date;
};

export const MOCK_TODAY = new Date(2024, 7, 14, 10, 0, 0); // 14 Ago

export const isNetworkingOpen = (eventDateStr: string): boolean => {
    const eventDate = parseEventDate(eventDateStr);
    const diffMs = eventDate.getTime() - MOCK_TODAY.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    return diffHours <= 24; 
};

export const getScheduleItemStatus = (timeStr: string): 'past' | 'current' | 'future' => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [hours, minutes] = timeStr.split(':').map(Number);
    const itemStartMinutes = hours * 60 + minutes;
    const itemEndMinutes = itemStartMinutes + 60;
    if (currentMinutes >= itemStartMinutes && currentMinutes < itemEndMinutes) return 'current';
    if (currentMinutes > itemEndMinutes) return 'past';
    return 'future';
};

export const AuthRequiredBlocker: React.FC<{ onLogin: () => void }> = ({ onLogin }) => (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-secondary mb-6">
      <LockKeyhole size={40} />
    </div>
    <h2 className="text-2xl font-black text-dark mb-3 tracking-tight">Acesso Restrito</h2>
    <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-[280px]">
      Para acessar sua área de favoritos, networking e realizar compras, você precisa estar logado na unnu.
    </p>
    <div className="space-y-4 w-full">
      <Button onClick={onLogin} fullWidth variant="primary">Fazer Login agora</Button>
      <p className="text-xs text-gray-400 font-medium">Sua experiência unnu completa começa aqui.</p>
    </div>
  </div>
);

export const EventCard: React.FC<{ 
  event: Event; 
  onClick: () => void; 
  isFavorite?: boolean; 
  onToggleFavorite?: (id: string) => void; 
  badge?: string 
}> = ({ event, onClick, isFavorite, onToggleFavorite, badge }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const isBestMatch = badge === "Melhor Match";

  const targetAudiencePhrase = 
    event.category === 'Congresso' ? 'Ideal para executivos e líderes' :
    event.category === 'Workshop' ? 'Prática intensiva para iniciantes' :
    event.category === 'Encontro' ? 'Para fundadores e investidores' :
    event.category === 'Conferência' ? 'Para designers e devs sêniors' :
    'Indicado para profissionais da área';

  const soldPercentage = Math.min(98, (Number(event.id) * 7 + 65) % 35 + 60);

  return (
    <div 
        onClick={onClick} 
        className={`mb-5 group relative rounded-2xl transition-all duration-300 bg-white ${
            isBestMatch 
            ? 'border-2 border-primary shadow-lg shadow-primary/10 mt-4 overflow-visible' 
            : 'border border-gray-100 shadow-md shadow-gray-200/50 overflow-hidden'
        }`}
    >
      {/* Best Match Badge Over Border */}
      {isBestMatch && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center w-full pointer-events-none">
              <div 
                  onClick={(e) => { e.stopPropagation(); setShowTooltip(!showTooltip); }}
                  className="bg-primary text-dark px-4 py-1 rounded-full flex items-center gap-1.5 shadow-sm cursor-pointer hover:bg-primary-dark transition-colors pointer-events-auto active:scale-95"
              >
                  <Sparkles size={10} strokeWidth={3} className="text-dark" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Melhor Match</span>
                  <Info size={12} className="text-dark/70" />
              </div>

              {/* Tooltip */}
              {showTooltip && (
                  <div 
                      className="absolute top-9 w-64 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 text-center animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 pointer-events-auto z-50"
                      onClick={(e) => e.stopPropagation()}
                  >
                      <button 
                        onClick={() => setShowTooltip(false)}
                        className="absolute top-2 right-2 text-gray-300 hover:text-dark p-1"
                      >
                          <X size={14} />
                      </button>

                      <div className="w-10 h-10 rounded-full bg-primary/20 text-primary-dark flex items-center justify-center mx-auto mb-2">
                          <Sparkles size={18} />
                      </div>
                      <h4 className="font-bold text-dark text-sm mb-1">Por que este evento?</h4>
                      <p className="text-xs text-gray-500 leading-relaxed mb-4">
                          Nossa IA identificou alta compatibilidade com seus interesses em <strong>Tecnologia</strong> e <strong>Startups</strong>.
                      </p>
                      
                      <button className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-bold text-dark flex items-center justify-center gap-2 transition-colors border border-gray-200">
                          <Settings size={14} />
                          Ajustar meu Perfil
                      </button>
                      
                      {/* Seta da tooltip */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-gray-100 transform rotate-45"></div>
                  </div>
              )}
          </div>
      )}

      <div className={`h-44 w-full relative ${isBestMatch ? 'rounded-t-[14px] overflow-hidden' : ''}`}>
        <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        
        <div className="absolute top-3 left-3 flex gap-2">
            <div className="bg-white/95 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide text-dark shadow-sm">
              {event.category}
            </div>
            {/* Show other badges if NOT best match, or secondary badges */}
            {badge && !isBestMatch && (
                <div className="bg-secondary/95 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide text-white shadow-sm flex items-center gap-1">
                    <Sparkles size={10} /> {badge}
                </div>
            )}
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); onToggleFavorite?.(event.id); }}
          className={`absolute top-3 right-3 p-2 backdrop-blur-md rounded-full transition-all active:scale-90 ${isFavorite ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-black/30 text-white hover:bg-white hover:text-red-500'}`}
        >
          <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-gray-500">A partir de</span>
            <span className="text-xs font-black text-dark">
                {event.price === 0 ? 'Grátis' : `R$ ${event.price}`}
            </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
            <div className="text-secondary font-bold text-xs uppercase tracking-wider">{event.date} • {event.time.split(' - ')[0]}</div>
        </div>
        <h3 className="text-lg font-black text-dark leading-tight mb-2 line-clamp-2">{event.title}</h3>
        <div className="flex items-center text-gray-500 text-xs mb-4 font-medium">
          <MapPin size={12} className="mr-1 text-gray-400" />
          {event.location}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <div className="flex-1 mr-4">
             <div className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-md px-2 py-1 max-w-full">
                <Target size={10} className="text-secondary shrink-0" />
                <span className="text-[10px] font-semibold text-gray-600 truncate">{targetAudiencePhrase}</span>
             </div>
          </div>
          
          <div className="flex items-center gap-2 shrink-0">
              <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-secondary leading-none">{soldPercentage}%</span>
                  <span className="text-[7px] font-bold text-gray-400 uppercase tracking-tighter">Vendido</span>
              </div>
              <div className="w-10 h-1.5 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
                  <div 
                    className="h-full bg-secondary rounded-full transition-all duration-1000" 
                    style={{ width: `${soldPercentage}%` }}
                  ></div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

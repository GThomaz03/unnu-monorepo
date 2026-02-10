
import React, { useState, useEffect } from 'react';
import { Event, Ticket } from '../../types';
import { MOCK_EVENTS, MOCK_TICKETS } from '../../services/mockData';
import { AttendeeHomeState } from '../../App';
import { 
    Search, Loader2, Sparkles, AlertCircle, Megaphone, 
    ArrowLeft, Mic, Zap, Users, Video, X, 
    Star, Ticket as TicketIcon, Send as SendIcon, CloudRain, CheckCircle2,
    Lock, MegaphoneOff, RotateCcw, ArrowRight
} from 'lucide-react';
import { Button } from '../../components/Common';
import { EventCard, isNetworkingOpen } from './SharedAttendee';

export const AttendeeHome: React.FC<{ 
    onEventClick: (e: Event) => void;
    favoriteIds: string[];
    onToggleFavorite: (id: string) => void;
    isLoggedIn: boolean;
    homeState: AttendeeHomeState;
    setHomeState: React.Dispatch<React.SetStateAction<AttendeeHomeState>>;
}> = ({ onEventClick, favoriteIds, onToggleFavorite, isLoggedIn, homeState, setHomeState }) => {
  const [isThinking, setIsThinking] = useState(false);
  const [aiCredits, setAiCredits] = useState(3);
  
  // Modals e Estados de Notificação
  const [showEventAlerts, setShowEventAlerts] = useState(false);
  const [showPlatformNews, setShowPlatformNews] = useState(false);
  const [hasUnreadAlerts, setHasUnreadAlerts] = useState(true);
  const [hasUnreadNews, setHasUnreadNews] = useState(true);

  const { viewMode, query, filteredEvents, conversation } = homeState;
  const filters = ['Todos', 'Hoje', 'Amanhã', 'Presencial', 'Online', 'Grátis'];
  
  const suggestions = [
      { label: "Eventos Tech SP", icon: <Zap size={14}/> },
      { label: "Networking", icon: <Users size={14}/> },
      { label: "Show este fds", icon: <Sparkles size={14}/> },
      { label: "Workshops Online", icon: <Video size={14}/> }
  ];

  // Mock de dados de usuários seguidos
  const followedOrgIds = ['org1', 'org5'];

  const handleSearch = (text: string = query, isManualFilter: boolean = false) => {
    if (!text.trim()) return;
    setIsThinking(true);
    
    // 1. Consumir créditos se aplicável (separado da lógica visual da mensagem)
    if (!isManualFilter && isLoggedIn && aiCredits > 0) {
        setAiCredits(c => c - 1);
    }

    // 2. Atualizar estado visual IMEDIATAMENTE: Adiciona mensagem do Usuário
    setHomeState(prev => ({ 
        ...prev, 
        viewMode: 'results', 
        query: text,
        // Sempre adiciona a mensagem do usuário ao histórico, mesmo sendo filtro ou 'Seguindo'
        conversation: [...prev.conversation, { role: 'user', text: text }] 
    }));

    setTimeout(() => {
        let results: Event[] = [];

        // Lógica de Filtro Especial "Seguindo"
        if (text === 'Seguindo') {
            results = MOCK_EVENTS.filter(e => followedOrgIds.includes(e.organizerId || ''));
        } else {
            const keywords = text.toLowerCase().split(' ');
            results = MOCK_EVENTS.filter(e => 
                keywords.some(k => 
                    e.title.toLowerCase().includes(k) || 
                    e.category.toLowerCase().includes(k) || 
                    e.location.toLowerCase().includes(k) ||
                    e.description.toLowerCase().includes(k) ||
                    (text === 'Todos')
                )
            );
        }
        
        setHomeState(prev => {
            const newState: AttendeeHomeState = { 
                ...prev, 
                filteredEvents: results.length > 0 ? results : MOCK_EVENTS.slice(0, 4),
                viewMode: 'results'
            };
            
            // Adiciona resposta da IA baseada no contexto
            if (!isManualFilter) {
                const aiResponse = results.length > 0 
                    ? `Encontrei ${results.length} eventos para você.` 
                    : `Não encontrei resultados exatos, mas veja estas opções:`;
                newState.conversation = [...newState.conversation, { role: 'ai', text: aiResponse }];
            } else if (text === 'Seguindo') {
                 // Resposta específica para o filtro de Following
                 const aiResponse = `Mostrando eventos dos organizadores que você segue.`;
                 newState.conversation = [...newState.conversation, { role: 'ai', text: aiResponse }];
            } else {
                 // Resposta genérica para filtros manuais (ex: "Hoje", "Grátis")
                 const aiResponse = `Filtrei os eventos por "${text}". Aqui estão os resultados:`;
                 newState.conversation = [...newState.conversation, { role: 'ai', text: aiResponse }];
            }

            return newState;
        });
        setIsThinking(false);
    }, 1200);
  };

  // Efeito para carregar "Seguindo" automaticamente se logado
  useEffect(() => {
      // Verifica se está logado, se está na view inicial e se ainda não há histórico (primeiro load)
      if (isLoggedIn && viewMode === 'initial' && conversation.length === 0 && followedOrgIds.length > 0) {
          handleSearch('Seguindo', true);
      }
  }, [isLoggedIn]); // Executa quando o status de login muda (ex: após login)

  const handleBackToInitial = () => {
      // Mantém o histórico (conversation) ao voltar, apenas reseta a query visual e o modo
      setHomeState(p => ({...p, viewMode: 'initial', query: ''}));
  };

  // Lógica para determinar quais mensagens exibir: Apenas as últimas duas
  const displayedMessages = conversation.slice(-2);

  return (
    <div className={`min-h-screen bg-background flex flex-col transition-all duration-500 ${viewMode === 'initial' ? 'pt-12 px-6' : 'pt-0'}`}>
      
      {/* --- HEADER --- */}
      <div className={`flex justify-between items-center mb-6 ${viewMode === 'results' ? 'sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-gray-100 p-4 pb-2' : ''}`}>
        {viewMode === 'initial' ? (
            <div>
                <h1 className="text-3xl font-black text-dark tracking-tighter">unnu <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">AI</span></h1>
                <p className="text-gray-500 text-sm font-medium mt-1">Sua próxima experiência.</p>
            </div>
        ) : (
            <button onClick={handleBackToInitial} className="flex items-center gap-2 text-gray-500 hover:text-dark group">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                    <ArrowLeft size={16} />
                </div>
                <span className="font-bold text-sm">IA</span>
            </button>
        )}

        <div className="flex items-center gap-2">
            {viewMode === 'initial' && isLoggedIn && (
                <div className="bg-white border border-gray-200 rounded-xl p-2 flex flex-col items-end shadow-sm mr-1">
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5">Créditos</div>
                    <span className="text-sm font-black text-secondary">{aiCredits}/3</span>
                </div>
            )}
            
            {/* Botão Esquerdo: Seus Eventos (Crítico) */}
            <button 
                onClick={() => { setShowEventAlerts(true); setHasUnreadAlerts(false); }}
                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm border active:scale-95 transition-all relative ${showEventAlerts ? 'bg-orange-500 text-white border-orange-500' : 'bg-white border-gray-200 text-gray-600'}`}
            >
                <AlertCircle size={18} />
                {hasUnreadAlerts && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-500 border-2 border-white rounded-full"></span>}
            </button>
            
            {/* Botão Direito: Novidades unnu (Social/Promo) */}
            <button 
                onClick={() => { setShowPlatformNews(true); setHasUnreadNews(false); }} 
                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm border active:scale-95 transition-all relative ${showPlatformNews ? 'bg-secondary text-white border-secondary' : 'bg-white border-gray-200 text-gray-400'}`}
            >
                <Megaphone size={18} />
                {hasUnreadNews && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>}
            </button>
        </div>
      </div>

      {/* --- SEARCH BAR (MODO INICIAL) --- */}
      {viewMode === 'initial' && (
          <div className="relative group mb-6">
              {isLoggedIn && aiCredits > 0 && (
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-lime-400 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse"></div>
              )}
              <div className="relative bg-white flex items-center shadow-sm border rounded-2xl border-gray-100 h-32 items-start p-4">
                  <textarea 
                      value={query} 
                      onChange={(e) => setHomeState(p => ({...p, query: e.target.value}))} 
                      placeholder={isLoggedIn ? "Ex: Quero ir em um evento de marketing em SP..." : "Buscar eventos..."}
                      className="w-full h-full bg-transparent resize-none focus:outline-none text-lg leading-relaxed placeholder:text-gray-300 text-dark font-medium"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      {isLoggedIn && (
                          <button className="p-2 text-gray-400 hover:text-secondary rounded-xl"><Mic size={20}/></button>
                      )}
                      <button 
                        onClick={() => handleSearch()} 
                        disabled={!query.trim() || isThinking}
                        className={`flex items-center justify-center transition-all px-4 py-2 rounded-xl font-bold text-sm ${!query.trim() ? 'bg-gray-100 text-gray-300' : 'bg-dark text-white shadow-lg active:scale-95'}`}
                      >
                          {isThinking ? <Loader2 size={18} className="animate-spin"/> : <span className="flex items-center gap-2">Buscar <SendIcon size={16}/></span>}
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* --- RESULTADOS HEADER (MODO RESULTADOS) --- */}
      {viewMode === 'results' && (
          <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-300">
              <div className="relative bg-white flex items-center shadow-sm border border-gray-200 rounded-xl h-12 px-3 mb-3">
                <input 
                    value={query} 
                    onChange={(e) => setHomeState(p => ({...p, query: e.target.value}))} 
                    placeholder="Refinar busca..." 
                    className="flex-1 bg-transparent focus:outline-none text-sm font-medium text-dark" 
                    onKeyPress={e => e.key === 'Enter' && handleSearch()}
                />
                <button onClick={() => handleSearch()} className="p-2 text-secondary">
                    {isThinking ? <Loader2 size={18} className="animate-spin"/> : <Search size={18} />}
                </button>
              </div>
              
              {/* Filtros */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar items-center pb-1">
                  
                  {/* Botão estratégico "Seguindo" apenas para logados */}
                  {isLoggedIn && (
                      <button 
                        onClick={() => handleSearch('Seguindo', true)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap active:scale-95 transition-all shadow-sm border flex items-center gap-1.5 min-h-[44px] ${query === 'Seguindo' ? 'bg-secondary text-white border-secondary' : 'bg-secondary/5 text-secondary border-secondary/20 hover:bg-secondary/10'}`}
                      >
                          <Star size={14} fill={query === 'Seguindo' ? "currentColor" : "none"} />
                          Seguindo
                      </button>
                  )}
                  
                  {/* Separador vertical sutil */}
                  {isLoggedIn && <div className="w-px h-6 bg-gray-200 mx-1 shrink-0"></div>}

                  {filters.map(f => (
                      <button 
                        key={f} 
                        onClick={() => handleSearch(f, true)}
                        className={`px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-semibold text-gray-600 whitespace-nowrap active:bg-dark active:text-white transition-all shadow-sm min-h-[44px] ${query === f ? 'bg-dark text-white border-dark' : ''}`}
                      >
                          {f}
                      </button>
                  ))}
              </div>
          </div>
      )}

      {/* --- SUGGESTIONS (Initial Only) --- */}
      {viewMode === 'initial' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
              <div className="flex flex-wrap gap-2">
                  {suggestions.map((s, i) => (
                      <button key={i} onClick={() => { handleSearch(s.label); }} className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-600 hover:text-dark transition-all flex items-center gap-2 shadow-sm">
                          {s.icon} {s.label}
                      </button>
                  ))}
              </div>
              
              <div className="flex justify-center">
                  <button 
                    onClick={() => handleSearch('Todos', true)}
                    className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-secondary transition-colors uppercase tracking-widest group"
                  >
                      Ver todos os eventos <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
              </div>
          </div>
      )}

      {/* --- RESULTS & CONVERSATION --- */}
      <div className={`flex-1 ${viewMode === 'initial' ? 'hidden' : 'block px-4 pb-24'}`}>
          <div className="space-y-4 py-4">
              
              {displayedMessages.map((msg, i) => {
                  // Calcular índice real no array original para recuperar contexto se necessário
                  const originalIndex = conversation.length - displayedMessages.length + i;
                  
                  return (
                    <div 
                        key={originalIndex} 
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}
                        onClick={() => {
                            // Se clicar na mensagem da IA, tenta buscar a mensagem anterior do usuário para refazer a pesquisa
                            if (msg.role === 'ai' && originalIndex > 0 && conversation[originalIndex - 1].role === 'user') {
                                handleSearch(conversation[originalIndex - 1].text);
                            }
                        }}
                    >
                        <div className={`max-w-[85%] p-3 rounded-2xl text-sm font-medium transition-all ${
                            msg.role === 'user' 
                                ? 'bg-gray-100 text-gray-600 rounded-br-sm' 
                                : 'bg-gradient-to-br from-secondary to-secondary-dark text-white rounded-bl-sm shadow-md cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-95'
                        }`}>
                            {msg.role === 'ai' && <Sparkles size={12} className="inline-block mr-1 mb-0.5 text-primary" />}
                            {msg.text}
                            {msg.role === 'ai' && (
                                <div className="text-xs text-white/50 font-bold mt-1 flex justify-end items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <RotateCcw size={8} /> Refazer busca
                                </div>
                            )}
                        </div>
                    </div>
                  );
              })}
              
              {isThinking && (
                  <div className="flex justify-start">
                      <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-sm flex gap-1 items-center">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                      </div>
                  </div>
              )}

              {!isThinking && filteredEvents.length > 0 && (
                  <div className="space-y-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                      <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">
                          {query === 'Seguindo' ? 'Eventos de quem você segue' : 'Eventos Recomendados'}
                      </h3>
                      {filteredEvents.map((e, idx) => (
                          <EventCard 
                            key={e.id} 
                            event={e} 
                            onClick={() => onEventClick(e)} 
                            isFavorite={favoriteIds.includes(e.id)} 
                            onToggleFavorite={onToggleFavorite}
                            badge={idx === 0 ? "Melhor Match" : undefined}
                          />
                      ))}
                  </div>
              )}
              
              {!isThinking && filteredEvents.length === 0 && (
                   <div className="text-center py-10 text-gray-400">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search size={32} className="opacity-20"/>
                        </div>
                        <p className="text-sm font-medium">Nenhum evento encontrado.</p>
                        {query === 'Seguindo' && <p className="text-xs mt-2">Você ainda não segue organizadores com eventos ativos.</p>}
                   </div>
              )}
          </div>
      </div>

      {/* --- MODAL 1: SEUS EVENTOS (ALERTA) --- */}
      {showEventAlerts && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-6 animate-in fade-in duration-200">
              <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-orange-50">
                      <h3 className="font-bold text-orange-800 flex items-center gap-2"><AlertCircle size={18}/> Seus Eventos</h3>
                      <button onClick={() => setShowEventAlerts(false)} className="text-orange-800/50 hover:text-orange-800"><X size={20}/></button>
                  </div>
                  <div className="p-4 space-y-3">
                    {isLoggedIn ? (
                        <>
                            <div className="p-3 bg-white border border-gray-100 rounded-xl flex gap-3 shadow-sm">
                                <Zap size={18} className="text-secondary shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-dark">Check-in Liberado!</p>
                                    <p className="text-xs text-gray-500">O credenciamento para seu evento em SP já começou.</p>
                                </div>
                            </div>
                            <div className="p-3 bg-white border border-gray-100 rounded-xl flex gap-3 shadow-sm">
                                <CloudRain size={18} className="text-blue-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-dark">Previsão de Chuva</p>
                                    <p className="text-xs text-gray-500">Leve guarda-chuva para o evento de hoje à tarde.</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="py-8 text-center">
                            <Lock size={32} className="mx-auto text-gray-300 mb-4"/>
                            <p className="text-sm font-bold text-dark mb-1">Acesso Restrito</p>
                            <p className="text-xs text-gray-400">Faça login para ver alertas dos seus ingressos.</p>
                        </div>
                    )}
                  </div>
              </div>
          </div>
      )}

      {/* --- MODAL 2: NOVIDADES (MEGAFONE) --- */}
      {showPlatformNews && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-6 animate-in fade-in duration-200">
              <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-secondary/5">
                      <h3 className="font-bold text-secondary flex items-center gap-2"><Megaphone size={18}/> Novidades unnu</h3>
                      <button onClick={() => setShowPlatformNews(false)} className="text-gray-400 hover:text-dark"><X size={20}/></button>
                  </div>
                  <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
                      <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0"><Star size={20} /></div>
                          <div>
                              <p className="text-sm font-bold text-dark">Destaque: IA v2.0</p>
                              <p className="text-xs text-gray-500 leading-relaxed">Nossa busca ficou 2x mais rápida e precisa nesta atualização.</p>
                          </div>
                      </div>
                      <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark shrink-0"><Zap size={20} /></div>
                          <div>
                              <p className="text-sm font-bold text-dark">Promo: Fintech Summit</p>
                              <p className="text-xs text-gray-500 leading-relaxed">Use o cupom UNNU10 para garantir seu ingresso VIP.</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

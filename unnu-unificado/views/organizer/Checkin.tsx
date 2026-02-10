
import React, { useState } from 'react';
import { Header, Input, Button } from '../../components/Common';
import { ArrowLeft, CheckCircle, ChevronRight, Search, Download, FileText, Table, X, Share2, AlertTriangle, XCircle, RefreshCw, User, CreditCard, Ticket as TicketIcon, BookOpen, HelpCircle, ShieldAlert, CalendarX, UserPlus, Mail, Tag, Plus } from 'lucide-react';
import { MOCK_EVENTS, MOCK_TICKETS } from '../../services/mockData';
import { Event, Ticket } from '../../types';

export const OrganizerScanner: React.FC<{ onManualCheckin: () => void, onBack: () => void }> = ({ onManualCheckin, onBack }) => {
    // States: scanning -> preview (showing data) -> used/invalid. Success returns to scanning immediately.
    const [scanStatus, setScanStatus] = useState<'scanning' | 'preview' | 'used' | 'invalid'>('scanning');
    const [showManual, setShowManual] = useState(false);

    const handleReset = () => {
        setScanStatus('scanning');
    };

    const handleValidate = () => {
        // In a real app, this would trigger a toast or small notification
        setScanStatus('scanning');
    };

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <div className="p-6 flex justify-between items-center text-white z-20">
                <button onClick={onBack} className="p-2 bg-white/20 rounded-full"><ArrowLeft size={24}/></button>
                <div className="flex gap-2">
                    {/* Botões de Simulação */}
                    {scanStatus === 'scanning' && (
                        <>
                             <button onClick={() => setScanStatus('preview')} className="text-[10px] font-bold bg-green-500/80 px-2 py-1.5 rounded-lg hover:bg-green-500 transition-colors">
                                Sim. Válido
                            </button>
                            <button onClick={() => setScanStatus('used')} className="text-[10px] font-bold bg-orange-500/80 px-2 py-1.5 rounded-lg hover:bg-orange-500 transition-colors">
                                Sim. Usado
                            </button>
                            <button onClick={() => setScanStatus('invalid')} className="text-[10px] font-bold bg-red-500/80 px-2 py-1.5 rounded-lg hover:bg-red-500 transition-colors">
                                Sim. Inválido
                            </button>
                        </>
                    )}
                    <button onClick={onManualCheckin} className="text-xs font-bold bg-white/20 px-3 py-1.5 rounded-full">Manual</button>
                </div>
            </div>
            
            <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                {/* Camera View (Simulation) */}
                <div className="absolute inset-0 bg-gray-900">
                     {/* Background elements to simulate camera feed */}
                     <div className="absolute top-1/4 left-10 w-20 h-20 bg-gray-800 rounded-full opacity-50 blur-xl animate-pulse"></div>
                     <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-gray-700 rounded-full opacity-30 blur-xl"></div>
                </div>

                {/* Scanning Interface with Blurred Surroundings */}
                {scanStatus === 'scanning' && (
                    <div className="absolute inset-0 z-10 flex flex-col">
                        {/* Top Blur */}
                        <div className="flex-1 bg-black/40 backdrop-blur-md"></div>
                        
                        <div className="flex h-64 shrink-0">
                            {/* Left Blur */}
                            <div className="flex-1 bg-black/40 backdrop-blur-md"></div>
                            
                            {/* Center Clear Area */}
                            <div className="w-64 h-64 border-2 border-white/70 rounded-3xl relative overflow-hidden shadow-[0_0_0_9999px_rgba(0,0,0,0.4)]">
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl"></div>
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl"></div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-full h-0.5 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
                                </div>
                            </div>
                            
                            {/* Right Blur */}
                            <div className="flex-1 bg-black/40 backdrop-blur-md"></div>
                        </div>

                        {/* Bottom Blur */}
                        <div className="flex-1 bg-black/40 backdrop-blur-md flex flex-col items-center pt-8">
                            <p className="text-white/90 text-sm font-bold bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
                                Aponte para o QR Code do ingresso
                            </p>
                        </div>
                    </div>
                )}

                {/* Data Preview Modal (Before Validation) */}
                {scanStatus === 'preview' && (
                    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
                        <div className="bg-white w-full max-w-sm rounded-[2rem] p-6 shadow-2xl animate-in zoom-in-95 relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-secondary"></div>
                            
                            <div className="text-center mb-6 mt-2">
                                <div className="w-20 h-20 mx-auto rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-3">
                                    <User size={32} />
                                </div>
                                <h2 className="text-2xl font-black text-dark leading-tight">Ana Souza</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Participante</p>
                            </div>

                            <div className="space-y-3 mb-8">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                    <TicketIcon size={18} className="text-secondary"/>
                                    <div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase">Ingresso</div>
                                        <div className="text-sm font-black text-dark">VIP Pass • 001-01-1234</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                    <CreditCard size={18} className="text-gray-400"/>
                                    <div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase">CPF</div>
                                        <div className="text-sm font-bold text-dark">123.456.789-00</div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button 
                                    onClick={handleValidate}
                                    className="w-full py-4 rounded-xl font-black text-white bg-green-500 shadow-lg shadow-green-500/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                                >
                                    <CheckCircle size={20} /> Validar Acesso
                                </button>
                                <button 
                                    onClick={handleReset}
                                    className="w-full py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition-colors"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error/Warning Overlay */}
                {(scanStatus === 'used' || scanStatus === 'invalid') && (
                    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-8 bg-black/60 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-white w-full max-w-sm rounded-[2rem] p-6 text-center shadow-2xl relative overflow-hidden">
                            <div className={`absolute top-0 left-0 right-0 h-2 ${scanStatus === 'used' ? 'bg-orange-500' : 'bg-red-500'}`}></div>
                            
                            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${scanStatus === 'used' ? 'bg-orange-100 text-orange-500' : 'bg-red-100 text-red-500'}`}>
                                {scanStatus === 'used' ? <AlertTriangle size={40} strokeWidth={2.5} /> : <XCircle size={40} strokeWidth={2.5} />}
                            </div>

                            <h2 className="text-2xl font-black text-dark mb-4 leading-tight">
                                {scanStatus === 'used' ? 'Ingresso Já Utilizado' : 'Acesso Negado'}
                            </h2>
                            
                            {scanStatus === 'used' ? (
                                <>
                                    <p className="text-gray-500 text-sm mb-6 leading-relaxed font-medium">
                                        Este ingresso já foi validado hoje às 14:30.
                                    </p>
                                    <div className="bg-gray-50 rounded-xl p-3 mb-6 border border-gray-100 text-left">
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Titular</div>
                                        <div className="text-sm font-bold text-dark">Carlos Silva (VIP)</div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-2 mb-1">Validado por</div>
                                        <div className="text-sm font-bold text-dark">Portaria 1 (App)</div>
                                    </div>
                                </>
                            ) : (
                                <div className="bg-red-50 rounded-xl p-4 mb-6 border border-red-100 text-left">
                                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-wider mb-1">Erro: #404_NOT_FOUND</div>
                                    <div className="text-sm font-bold text-red-900 mb-1">Ingresso não encontrado</div>
                                    <p className="text-xs text-red-700 leading-relaxed">
                                        Este QR Code não pertence à base de dados deste evento ou foi cancelado.
                                    </p>
                                </div>
                            )}

                            <button 
                                onClick={handleReset}
                                className={`w-full py-4 rounded-xl font-black text-white shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 ${scanStatus === 'used' ? 'bg-orange-500 shadow-orange-500/30' : 'bg-red-500 shadow-red-500/30'}`}
                            >
                                <RefreshCw size={20} /> Escanear Novamente
                            </button>

                            {scanStatus === 'invalid' && (
                                <button 
                                    onClick={() => setShowManual(true)}
                                    className="mt-4 w-full py-3 rounded-xl font-bold text-xs text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                                >
                                    <BookOpen size={16} /> Ver Manual de Soluções
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Status Panel (Visible only when scanning) */}
            {scanStatus === 'scanning' && (
                <div className="bg-white p-6 rounded-t-3xl pb-8 z-20 animate-in slide-in-from-bottom-10 duration-300">
                    <div className="flex justify-center mb-2">
                        <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 animate-pulse">
                            <Search size={24}/>
                        </div>
                        <div>
                            <div className="font-bold text-dark">Aguardando leitura...</div>
                            <div className="text-xs text-gray-500">Última leitura: Ana Souza (VIP) - há 2 min</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Manual de Soluções Modal */}
            {showManual && (
                <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-md h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-full duration-300">
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-3xl">
                            <div>
                                <h3 className="text-lg font-black text-dark flex items-center gap-2">
                                    <BookOpen size={20} className="text-secondary"/> Guia de Soluções
                                </h3>
                                <p className="text-xs text-gray-500 font-medium">Códigos de erro e procedimentos</p>
                            </div>
                            <button onClick={() => setShowManual(false)} className="p-2 bg-white rounded-full text-gray-400 hover:text-dark border border-gray-200 transition-colors"><X size={20}/></button>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            
                            {/* Card 404 */}
                            <div className="border border-red-100 rounded-xl overflow-hidden">
                                <div className="bg-red-50 p-3 flex items-center gap-2 border-b border-red-100">
                                    <XCircle size={16} className="text-red-500"/>
                                    <span className="text-xs font-black text-red-700 uppercase">Erro #404_NOT_FOUND</span>
                                </div>
                                <div className="p-4 bg-white">
                                    <p className="text-xs text-gray-600 font-bold mb-2">O que significa?</p>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3">O QR Code lido não existe na base de dados deste evento específico.</p>
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <p className="text-xs text-gray-600 font-bold mb-1">Solução:</p>
                                        <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                                            <li>Verifique se o participante está no evento correto (data/local).</li>
                                            <li>Tente buscar pelo nome ou CPF na busca manual.</li>
                                            <li>Se comprou agora, peça para atualizar o app.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Card 409 */}
                            <div className="border border-orange-100 rounded-xl overflow-hidden">
                                <div className="bg-orange-50 p-3 flex items-center gap-2 border-b border-orange-100">
                                    <AlertTriangle size={16} className="text-orange-500"/>
                                    <span className="text-xs font-black text-orange-700 uppercase">Erro #409_CONFLICT</span>
                                </div>
                                <div className="p-4 bg-white">
                                    <p className="text-xs text-gray-600 font-bold mb-2">O que significa?</p>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3">Ingresso já utilizado (duplicado).</p>
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <p className="text-xs text-gray-600 font-bold mb-1">Solução:</p>
                                        <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                                            <li>Verifique no histórico quem validou e o horário.</li>
                                            <li>Solicite documento com foto para confirmar titularidade.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                             {/* Card 406 */}
                             <div className="border border-purple-100 rounded-xl overflow-hidden">
                                <div className="bg-purple-50 p-3 flex items-center gap-2 border-b border-purple-100">
                                    <CalendarX size={16} className="text-purple-500"/>
                                    <span className="text-xs font-black text-purple-700 uppercase">Erro #406_NOT_ACCEPTABLE</span>
                                </div>
                                <div className="p-4 bg-white">
                                    <p className="text-xs text-gray-600 font-bold mb-2">O que significa?</p>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3">Ingresso válido, mas para outro dia ou setor.</p>
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <p className="text-xs text-gray-600 font-bold mb-1">Solução:</p>
                                        <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                                            <li>Oriente o participante a verificar a data no ingresso.</li>
                                            <li>Indique a entrada correta (ex: Setor VIP vs Pista).</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Card 403 */}
                            <div className="border border-gray-200 rounded-xl overflow-hidden">
                                <div className="bg-gray-100 p-3 flex items-center gap-2 border-b border-gray-200">
                                    <ShieldAlert size={16} className="text-gray-500"/>
                                    <span className="text-xs font-black text-gray-700 uppercase">Erro #403_FORBIDDEN</span>
                                </div>
                                <div className="p-4 bg-white">
                                    <p className="text-xs text-gray-600 font-bold mb-2">O que significa?</p>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3">Pagamento estornado, contestado ou fraude detectada.</p>
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <p className="text-xs text-gray-600 font-bold mb-1">Solução:</p>
                                        <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
                                            <li>Não autorize a entrada.</li>
                                            <li>Encaminhe para a bilheteria ou suporte financeiro.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start">
                                <HelpCircle size={20} className="text-blue-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-bold text-blue-800 mb-1">Ainda com dúvidas?</p>
                                    <p className="text-[10px] text-blue-600 leading-relaxed">
                                        Se o problema persistir, utilize a busca manual pelo CPF do participante ou contate o supervisor do evento.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-100 bg-white rounded-b-3xl">
                             <button onClick={() => setShowManual(false)} className="w-full py-3 bg-secondary text-white rounded-xl font-bold shadow-lg shadow-secondary/20 active:scale-95 transition-transform">Entendi, voltar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export const OrganizerCheckinEventSelect: React.FC<{ onSelect: (e: Event) => void, onBack: () => void }> = ({ onSelect, onBack }) => {
    return (
        <div className="min-h-screen bg-gray-50">
             <Header title="Selecionar Evento" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
             <div className="p-6 space-y-3">
                 {MOCK_EVENTS.filter(e => e.status === 'active').map(e => (
                     <div key={e.id} onClick={() => onSelect(e)} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center active:bg-gray-50">
                         <div>
                             <h4 className="font-bold text-dark">{e.title}</h4>
                             <p className="text-xs text-gray-500">{e.date}</p>
                         </div>
                         <ChevronRight size={20} className="text-gray-300"/>
                     </div>
                 ))}
             </div>
        </div>
    );
};

export const OrganizerCheckinList: React.FC<{ event: Event | null, onBack: () => void }> = ({ event, onBack }) => {
    const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newParticipant, setNewParticipant] = useState({
        name: '',
        email: '',
        cpf: '',
        ticketTierId: ''
    });

    if (!event) return null;

    const handleShare = () => {
        // Implement share logic here (e.g., navigator.share)
        alert("Compartilhando lista de presença...");
    };

    const handleAddParticipant = () => {
        if (!newParticipant.name || !newParticipant.email || !newParticipant.cpf || !newParticipant.ticketTierId) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        const tier = event.ticketTiers?.find(t => t.id === newParticipant.ticketTierId);
        
        const newTicket: Ticket = {
            id: `new_${Date.now()}`,
            eventId: event.id,
            eventTitle: event.title,
            holderName: newParticipant.name,
            type: tier ? tier.title : 'Ingresso Manual',
            qrCodeData: `manual_${newParticipant.cpf}`,
            status: 'valid',
            date: event.date
        };

        setTickets(prev => [newTicket, ...prev]);
        setShowAddModal(false);
        setNewParticipant({ name: '', email: '', cpf: '', ticketTierId: '' });
        alert(`Ingresso criado e vinculado ao CPF ${newParticipant.cpf}. O participante verá na carteira.`);
    };

    return (
        <div className="min-h-screen bg-white relative">
            <Header 
                title="Lista de Presença" 
                subtitle={event.title} 
                leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} 
                rightAction={
                    <div className="flex gap-2">
                         <button 
                            onClick={() => setShowAddModal(true)}
                            className="p-2 bg-secondary text-white rounded-full hover:bg-secondary-dark transition-colors shadow-lg shadow-secondary/20"
                        >
                            <UserPlus size={22} />
                        </button>
                        <button 
                            onClick={handleShare}
                            className="p-2 hover:bg-gray-100 rounded-full text-secondary transition-colors"
                        >
                            <Share2 size={22} />
                        </button>
                    </div>
                }
            />
            <div className="p-4 border-b border-gray-100 sticky top-[73px] bg-white z-10">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
                    <input className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-secondary" placeholder="Buscar por nome ou código..." />
                </div>
            </div>
            <div className="divide-y divide-gray-100">
                {tickets.filter(t => t.eventId === event.id || true).map((t, i) => ( // Show all mock tickets for demo
                    <div key={t.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${t.status === 'used' ? 'bg-secondary' : 'bg-gray-300'}`}></div>
                            <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="font-bold text-dark">{t.holderName}</span>
                                    <span className="text-[9px] font-black text-secondary bg-secondary/5 px-1.5 py-0.5 rounded border border-secondary/10 uppercase tracking-wider whitespace-nowrap">
                                        {t.type}
                                    </span>
                                </div>
                                <div className="text-[11px] text-gray-500 font-medium">
                                    CPF: 000.000.000-00 • {event.id.padStart(3, '0')}-01-{t.id.replace(/\D/g, '').padStart(4, '0')}
                                </div>
                            </div>
                        </div>
                        {t.status === 'used' ? (
                            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">Check-in OK</span>
                        ) : (
                            <button className="text-xs font-bold text-secondary border border-secondary px-3 py-1 rounded-lg hover:bg-secondary hover:text-white transition-colors">Confirmar</button>
                        )}
                    </div>
                ))}
            </div>

            {/* Modal Adicionar Participante */}
            {showAddModal && (
                <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300 relative">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-black text-dark flex items-center gap-2">
                                <UserPlus size={20} className="text-secondary"/> Adicionar Manual
                            </h3>
                            <button onClick={() => setShowAddModal(false)} className="p-2 bg-gray-100 rounded-full text-gray-500"><X size={20}/></button>
                        </div>
                        
                        <div className="space-y-4">
                            <Input 
                                label="Nome Completo" 
                                placeholder="Ex: João Silva" 
                                value={newParticipant.name}
                                onChange={e => setNewParticipant({...newParticipant, name: e.target.value})}
                                icon={<User size={18}/>}
                            />
                            <Input 
                                label="Email" 
                                placeholder="joao@email.com" 
                                type="email"
                                value={newParticipant.email}
                                onChange={e => setNewParticipant({...newParticipant, email: e.target.value})}
                                icon={<Mail size={18}/>}
                            />
                            <Input 
                                label="CPF" 
                                placeholder="000.000.000-00" 
                                value={newParticipant.cpf}
                                onChange={e => setNewParticipant({...newParticipant, cpf: e.target.value})}
                                icon={<CreditCard size={18}/>}
                            />
                            
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Tipo de Ingresso</label>
                                <div className="relative">
                                    <select 
                                        className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-secondary appearance-none"
                                        value={newParticipant.ticketTierId}
                                        onChange={e => setNewParticipant({...newParticipant, ticketTierId: e.target.value})}
                                    >
                                        <option value="">Selecione o ingresso...</option>
                                        {event.ticketTiers?.map(tier => (
                                            <option key={tier.id} value={tier.id}>{tier.title} - {tier.batch}</option>
                                        ))}
                                    </select>
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                        <Tag size={18} />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 p-3 rounded-xl flex gap-2 items-start mt-2">
                                <HelpCircle size={16} className="text-blue-500 shrink-0 mt-0.5" />
                                <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
                                    O ingresso será vinculado ao CPF informado. Se o usuário já tiver conta, aparecerá na carteira dele. Se não, aparecerá assim que ele se cadastrar.
                                </p>
                            </div>

                            <Button fullWidth onClick={handleAddParticipant} className="h-12 font-bold shadow-lg shadow-primary/20 mt-2">
                                <Plus size={18} className="mr-2"/> Adicionar à Lista
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

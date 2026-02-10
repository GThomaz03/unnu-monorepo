
import React, { useState } from 'react';
import { Header, Input, Button, Badge } from '../../components/Common';
import { 
    ArrowLeft, Plus, Tag, Percent, DollarSign, Calendar, 
    Check, CheckCircle, X, ShieldCheck, Ticket as TicketIcon, Search,
    ChevronDown, ChevronUp, Copy, Trash2
} from 'lucide-react';
import { Coupon, Event } from '../../types';
import { MOCK_EVENTS } from '../../services/mockData';

// --- MOCK COUPONS ---
const INITIAL_COUPONS: Coupon[] = [
    {
        id: '1',
        code: 'BEMVINDO10',
        type: 'percentage',
        value: 10,
        status: 'active',
        usageCount: 45,
        limitByCpf: true,
        applicableTicketIds: [] // Todos
    },
    {
        id: '2',
        code: 'VIP50OFF',
        type: 'fixed',
        value: 50,
        status: 'active',
        usageCount: 12,
        maxUsage: 20,
        limitByCpf: false,
        applicableTicketIds: ['t3_l1'] // Apenas VIP
    },
    {
        id: '3',
        code: 'FLASH24',
        type: 'percentage',
        value: 20,
        status: 'expired',
        usageCount: 100,
        maxUsage: 100,
        limitByCpf: true,
        applicableTicketIds: []
    }
];

export const OrganizerCouponsList: React.FC<{ onBack: () => void, onEdit: (c: Coupon | null) => void }> = ({ onBack, onEdit }) => {
    const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);
    const [filter, setFilter] = useState<'active' | 'inactive'>('active');

    const filteredCoupons = coupons.filter(c => {
        if (filter === 'active') return c.status === 'active';
        return c.status !== 'active';
    });

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <Header 
                title="Cupons de Desconto" 
                leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} 
                rightAction={
                    <button onClick={() => onEdit(null)} className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
                        <Plus size={24}/>
                    </button>
                }
            />
            
            <div className="p-6">
                <div className="flex p-1 bg-gray-200 rounded-xl mb-6">
                    <button 
                        onClick={() => setFilter('active')} 
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${filter === 'active' ? 'bg-white shadow-sm text-dark' : 'text-gray-500'}`}
                    >
                        Ativos
                    </button>
                    <button 
                        onClick={() => setFilter('inactive')} 
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${filter === 'inactive' ? 'bg-white shadow-sm text-dark' : 'text-gray-500'}`}
                    >
                        Inativos / Expirados
                    </button>
                </div>

                <div className="space-y-4">
                    {filteredCoupons.map(coupon => (
                        <div key={coupon.id} onClick={() => onEdit(coupon)} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden active:scale-[0.98] transition-transform">
                            {/* Decorative Circle */}
                            <div className="absolute -right-4 -top-4 w-16 h-16 bg-gray-50 rounded-full"></div>
                            
                            <div className="flex justify-between items-start mb-2 relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${coupon.type === 'percentage' ? 'bg-purple-50 text-purple-600' : 'bg-green-50 text-green-600'}`}>
                                        {coupon.type === 'percentage' ? <Percent size={20}/> : <DollarSign size={20}/>}
                                    </div>
                                    <div>
                                        <h3 className="font-black text-dark text-lg tracking-tight">{coupon.code}</h3>
                                        <p className="text-xs text-gray-500 font-medium">
                                            {coupon.type === 'percentage' ? `${coupon.value}% de desconto` : `R$ ${coupon.value} de desconto`}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <Badge variant="outline" className={coupon.status === 'active' ? 'text-green-600 bg-green-50 border-green-100' : 'text-gray-400 bg-gray-50'}>
                                        {coupon.status === 'active' ? 'Ativo' : 'Inativo'}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-4 text-xs text-gray-500 relative z-10">
                                <div className="flex items-center gap-1">
                                    <Tag size={14}/> {coupon.usageCount} {coupon.maxUsage ? `/ ${coupon.maxUsage}` : ''} usos
                                </div>
                                {coupon.limitByCpf && (
                                    <div className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md font-bold">
                                        <ShieldCheck size={12}/> 1 por CPF
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    
                    {filteredCoupons.length === 0 && (
                        <div className="text-center py-12 opacity-50">
                            <Tag size={48} className="mx-auto mb-2 text-gray-300" />
                            <p className="text-sm font-bold text-gray-400">Nenhum cupom encontrado</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const OrganizerCouponEditor: React.FC<{ onBack: () => void, coupon?: Coupon | null }> = ({ onBack, coupon }) => {
    const isEdit = !!coupon;
    const [formData, setFormData] = useState<Partial<Coupon>>(coupon || {
        code: '',
        type: 'percentage',
        value: 0,
        status: 'active',
        usageCount: 0,
        limitByCpf: false,
        applicableTicketIds: []
    });

    const [ticketSelectorOpen, setTicketSelectorOpen] = useState(false);
    
    // Simplification: Flatten all tickets from all mock events to select
    const allTickets = MOCK_EVENTS.flatMap(e => 
        e.ticketTiers ? e.ticketTiers.map(t => ({...t, eventName: e.title, eventId: e.id})) : []
    );

    const toggleTicketSelection = (ticketId: string) => {
        const current = formData.applicableTicketIds || [];
        if (current.includes(ticketId)) {
            setFormData({...formData, applicableTicketIds: current.filter(id => id !== ticketId)});
        } else {
            setFormData({...formData, applicableTicketIds: [...current, ticketId]});
        }
    };

    const isAllSelected = !formData.applicableTicketIds || formData.applicableTicketIds.length === 0;

    return (
        <div className="min-h-screen bg-white pb-24">
            <Header 
                title={isEdit ? 'Editar Cupom' : 'Criar Cupom'} 
                leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>}
                rightAction={isEdit && <button className="text-red-500 p-2"><Trash2 size={20}/></button>}
            />

            <div className="p-6 space-y-6">
                
                {/* CODE & VALUE */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Código do Cupom</label>
                        <div className="relative">
                            <input 
                                className="w-full bg-gray-50 border border-gray-200 text-dark font-black text-xl rounded-xl px-4 py-4 focus:outline-none focus:border-secondary uppercase tracking-widest placeholder:text-gray-300"
                                placeholder="EX: VERAO10"
                                value={formData.code}
                                onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Tag size={20}/>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Tipo</label>
                            <div className="flex p-1 bg-gray-100 rounded-xl">
                                <button 
                                    onClick={() => setFormData({...formData, type: 'percentage'})}
                                    className={`flex-1 py-3 rounded-lg flex justify-center transition-all ${formData.type === 'percentage' ? 'bg-white shadow-sm text-dark' : 'text-gray-400'}`}
                                >
                                    <Percent size={20}/>
                                </button>
                                <button 
                                    onClick={() => setFormData({...formData, type: 'fixed'})}
                                    className={`flex-1 py-3 rounded-lg flex justify-center transition-all ${formData.type === 'fixed' ? 'bg-white shadow-sm text-dark' : 'text-gray-400'}`}
                                >
                                    <DollarSign size={20}/>
                                </button>
                            </div>
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Valor</label>
                            <input 
                                type="number"
                                className="w-full bg-white border border-gray-200 text-dark font-bold text-lg rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary"
                                placeholder="0"
                                value={formData.value || ''}
                                onChange={e => setFormData({...formData, value: Number(e.target.value)})}
                            />
                        </div>
                    </div>
                </div>

                {/* RULES & LIMITS */}
                <div>
                    <h3 className="font-bold text-dark text-sm mb-4">Regras de Uso</h3>
                    
                    <div className="space-y-3">
                        {/* CPF Limit Toggle */}
                        <div 
                            onClick={() => setFormData({...formData, limitByCpf: !formData.limitByCpf})}
                            className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${formData.limitByCpf ? 'bg-orange-50 border-orange-200' : 'bg-white border-gray-200'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.limitByCpf ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                                    <ShieldCheck size={20}/>
                                </div>
                                <div>
                                    <div className={`font-bold text-sm ${formData.limitByCpf ? 'text-orange-900' : 'text-dark'}`}>Limitar por CPF</div>
                                    <div className="text-xs text-gray-500">Permitir apenas 1 uso por pessoa</div>
                                </div>
                            </div>
                            <div className={`w-12 h-6 rounded-full relative transition-colors ${formData.limitByCpf ? 'bg-orange-500' : 'bg-gray-200'}`}>
                                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${formData.limitByCpf ? 'translate-x-6' : ''}`}></div>
                            </div>
                        </div>

                        <Input 
                            label="Limite Total de Usos (Opcional)" 
                            placeholder="Ilimitado" 
                            type="number" 
                            value={formData.maxUsage || ''}
                            onChange={e => setFormData({...formData, maxUsage: Number(e.target.value)})}
                        />

                         <Input 
                            label="Válido até (Opcional)" 
                            type="date" 
                            value={formData.validUntil || ''}
                            onChange={e => setFormData({...formData, validUntil: e.target.value})}
                        />
                    </div>
                </div>

                {/* TICKET APPLICABILITY */}
                <div>
                    <h3 className="font-bold text-dark text-sm mb-4">Aplicar em</h3>
                    
                    <div className="space-y-2">
                        <button 
                            onClick={() => setFormData({...formData, applicableTicketIds: []})}
                            className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${isAllSelected ? 'bg-secondary/5 border-secondary' : 'bg-white border-gray-200'}`}
                        >
                            <span className={`font-bold text-sm ${isAllSelected ? 'text-secondary' : 'text-gray-500'}`}>Todos os Ingressos</span>
                            {isAllSelected && <CheckCircle size={18} className="text-secondary"/>}
                        </button>
                        
                        <div className="relative">
                            <button 
                                onClick={() => {
                                    setTicketSelectorOpen(!ticketSelectorOpen);
                                    if(isAllSelected) setFormData({...formData, applicableTicketIds: []}); // Initialize empty if switching from all
                                }}
                                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${!isAllSelected ? 'bg-secondary/5 border-secondary' : 'bg-white border-gray-200'}`}
                            >
                                <div>
                                    <span className={`font-bold text-sm ${!isAllSelected ? 'text-secondary' : 'text-gray-500'}`}>Ingressos Específicos</span>
                                    {!isAllSelected && formData.applicableTicketIds && (
                                        <div className="text-xs text-secondary mt-1 font-bold">
                                            {formData.applicableTicketIds.length} selecionados
                                        </div>
                                    )}
                                </div>
                                {ticketSelectorOpen ? <ChevronUp size={18} className="text-gray-400"/> : <ChevronDown size={18} className="text-gray-400"/>}
                            </button>

                            {/* Ticket Selector Dropdown */}
                            {ticketSelectorOpen && (
                                <div className="mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-2 space-y-1 animate-in slide-in-from-top-2">
                                    {allTickets.map(t => {
                                        const isSelected = formData.applicableTicketIds?.includes(t.id);
                                        return (
                                            <button 
                                                key={t.id}
                                                onClick={() => toggleTicketSelection(t.id)}
                                                className={`w-full p-3 rounded-lg flex items-center justify-between text-left transition-colors ${isSelected ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
                                            >
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-secondary border-secondary' : 'border-gray-300'}`}>
                                                        {isSelected && <Check size={10} className="text-white"/>}
                                                    </div>
                                                    <div className="truncate">
                                                        <div className={`text-xs font-bold ${isSelected ? 'text-dark' : 'text-gray-500'}`}>{t.title} - {t.batch}</div>
                                                        <div className="text-[10px] text-gray-400 truncate">{t.eventName}</div>
                                                    </div>
                                                </div>
                                                <div className="text-xs font-bold text-dark ml-2">R$ {t.price}</div>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
                <Button fullWidth onClick={onBack} disabled={!formData.code || !formData.value}>
                    {isEdit ? 'Salvar Alterações' : 'Criar Cupom'}
                </Button>
            </div>
        </div>
    );
};

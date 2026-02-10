
import React, { useState } from 'react';
import { Header, Badge } from '../../components/Common';
import { ArrowUpRight, ExternalLink, X, CreditCard, Calendar, Clock, User, Hash, CheckCircle, AlertCircle, ChevronDown, Filter, HelpCircle, Wallet } from 'lucide-react';
import { MOCK_INVOICES } from '../../services/mockData';
import { Invoice } from '../../types';

export const OrganizerFinance: React.FC = () => {
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
    const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'pending'>('all');
    const [dateFilter, setDateFilter] = useState<'month' | 'last_30' | 'all'>('month');

    // Mock calculations for Asaas integration
    const availableBalance = 12450.00;
    const futureBalance = 3200.00; // Recebimentos futuros
    const monthlyLimit = 50000.00;
    const usedLimit = 12450.00;
    const limitPercentage = (usedLimit / monthlyLimit) * 100;

    const handleAsaasLogin = () => {
        window.open('https://www.asaas.com/login', '_blank');
    };

    const handleAccessGuide = () => {
        alert("Redirecionando para o guia de como recuperar acesso à conta Asaas...");
    };

    // Filter Logic
    const filteredInvoices = MOCK_INVOICES.filter(inv => {
        if (statusFilter === 'paid' && inv.status !== 'paid') return false;
        if (statusFilter === 'pending' && inv.status !== 'pending') return false;
        // Date filter is visual in this mock as dates are strings, but structure is ready
        return true; 
    });

    return (
        <div className="min-h-screen bg-gray-50 pb-24 relative">
            <Header title="Finanças" rightAction={<div className="bg-gray-200 px-2 py-1 rounded text-[10px] font-bold text-gray-500 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Asaas Conectado</div>}/>
            
            <div className="p-6">
                {/* Asaas Account Card */}
                <div className="bg-[#0030b9] text-white p-6 rounded-3xl shadow-xl shadow-blue-900/20 mb-8 relative overflow-hidden group">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#0045f5] rounded-full blur-[60px] opacity-60 -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#0045f5] rounded-full blur-[40px] opacity-40 translate-y-1/3 -translate-x-1/4"></div>
                    
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                                <Wallet size={14} className="text-blue-200"/>
                                <span className="text-xs font-mono text-blue-100">Conta: 4492-1</span>
                            </div>
                            <img src="https://logospng.org/download/asaas/logo-asaas-icon-1024.png" className="w-8 h-8 opacity-80 brightness-0 invert" alt="Asaas Logo" />
                        </div>

                        <div className="mb-6">
                            <div className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Saldo Disponível</div>
                            <div className="text-4xl font-black tracking-tight">R$ {availableBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                            <div className="mt-2 text-xs text-blue-200 font-medium flex items-center gap-1">
                                + R$ {futureBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} a receber (futuro)
                            </div>
                        </div>

                        {/* Monthly Limit Progress */}
                        <div className="bg-black/20 rounded-xl p-3 mb-6 border border-white/5">
                            <div className="flex justify-between items-end mb-2">
                                <div className="text-[10px] font-bold text-blue-200 uppercase">Limite de Saque Mensal</div>
                                <div className="text-[10px] font-bold text-white">R$ {usedLimit.toLocaleString('pt-BR', { notation: 'compact' })} / {monthlyLimit.toLocaleString('pt-BR', { notation: 'compact' })}</div>
                            </div>
                            <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-blue-300 h-full rounded-full transition-all duration-1000" style={{ width: `${limitPercentage}%` }}></div>
                            </div>
                        </div>
                        
                        <button 
                            onClick={handleAsaasLogin}
                            className="w-full bg-white text-[#0030b9] h-12 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-all shadow-lg active:scale-95"
                        >
                            <ExternalLink size={16} /> Acessar Internet Banking
                        </button>
                        
                        <div className="text-center mt-3">
                            <button onClick={handleAccessGuide} className="text-[10px] text-blue-200 hover:text-white underline decoration-blue-200/50 flex items-center justify-center gap-1 mx-auto">
                                <HelpCircle size={10} /> Não consegue acessar? Veja o guia
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filters & Header */}
                <div className="mb-4">
                    <h3 className="font-bold text-dark text-lg mb-4 flex items-center gap-2">
                        Movimentações <span className="text-xs font-medium text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full">{filteredInvoices.length}</span>
                    </h3>
                    
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        <div className="bg-white border border-gray-200 rounded-lg px-2 flex items-center">
                            <Filter size={14} className="text-gray-400"/>
                        </div>
                        
                        {/* Status Filter */}
                        <div className="flex bg-gray-200 p-1 rounded-lg shrink-0">
                            <button onClick={() => setStatusFilter('all')} className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${statusFilter === 'all' ? 'bg-white text-dark shadow-sm' : 'text-gray-500'}`}>Todos</button>
                            <button onClick={() => setStatusFilter('paid')} className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${statusFilter === 'paid' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500'}`}>Aprovados</button>
                            <button onClick={() => setStatusFilter('pending')} className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${statusFilter === 'pending' ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-500'}`}>Pendentes</button>
                        </div>

                        {/* Date Filter (Visual Mock) */}
                        <button onClick={() => setDateFilter(dateFilter === 'month' ? 'all' : 'month')} className="bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 flex items-center gap-1 whitespace-nowrap active:bg-gray-50 shrink-0">
                            <Calendar size={12} /> {dateFilter === 'month' ? 'Este Mês' : 'Tudo'} <ChevronDown size={12}/>
                        </button>
                    </div>
                </div>
                
                {/* Transactions List */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[200px]">
                    {filteredInvoices.length > 0 ? filteredInvoices.map(inv => (
                        <div 
                            key={inv.id} 
                            onClick={() => setSelectedInvoice(inv)}
                            className="p-4 border-b border-gray-50 flex justify-between items-center last:border-0 cursor-pointer hover:bg-gray-50 transition-colors active:bg-gray-100"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${inv.status === 'paid' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-500'}`}>
                                    {inv.status === 'paid' ? <ArrowUpRight size={20}/> : <Clock size={20}/>}
                                </div>
                                <div>
                                    <div className="font-bold text-sm text-dark">Venda de Ingresso</div>
                                    <div className="text-[10px] text-gray-400 font-medium">{inv.date} • {inv.event}</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={`font-bold text-sm ${inv.status === 'paid' ? 'text-green-600' : 'text-orange-500'}`}>
                                    + R$ {inv.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </div>
                                <div className="text-[9px] font-bold text-gray-300 uppercase tracking-wider">
                                    {inv.status === 'paid' ? 'Disponível' : 'Processando'}
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                                <Filter size={20} />
                            </div>
                            <p className="text-xs font-bold">Nenhuma transação encontrada</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Transaction Detail Modal (Bottom Sheet Style) */}
            {selectedInvoice && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
                    {/* Backdrop */}
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto animate-in fade-in duration-300"
                        onClick={() => setSelectedInvoice(null)}
                    ></div>

                    {/* Content */}
                    <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 pointer-events-auto shadow-2xl animate-in slide-in-from-bottom-full duration-300 relative">
                        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden"></div>
                        
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-lg font-bold text-dark">Detalhes da Transação</h3>
                                <p className="text-xs text-gray-500">Comprovante de venda</p>
                            </div>
                            <button onClick={() => setSelectedInvoice(null)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Amount Hero */}
                        <div className="text-center py-6 border-b border-gray-100 border-dashed">
                            <div className="text-sm text-gray-500 font-medium mb-1">Valor Líquido</div>
                            <div className={`text-3xl font-black ${selectedInvoice.status === 'paid' ? 'text-green-600' : 'text-orange-500'}`}>
                                R$ {(selectedInvoice.amount * 0.9).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </div>
                            <div className="flex items-center justify-center gap-1.5 mt-2">
                                {selectedInvoice.status === 'paid' ? (
                                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <CheckCircle size={10} /> PAGAMENTO APROVADO
                                    </span>
                                ) : (
                                    <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <Clock size={10} /> PROCESSANDO NO ASAAS
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Details List */}
                        <div className="py-4 space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2 text-gray-500">
                                    <Calendar size={16} /> Data
                                </div>
                                <span className="font-bold text-dark">{selectedInvoice.date} • 14:30</span>
                            </div>
                            
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2 text-gray-500">
                                    <Hash size={16} /> ID da Transação
                                </div>
                                <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded text-dark uppercase">{selectedInvoice.id}</span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2 text-gray-500">
                                    <CreditCard size={16} /> Método
                                </div>
                                <span className="font-bold text-dark flex items-center gap-1">Pix <div className="w-2 h-2 rounded-full bg-teal-400"></div></span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2 text-gray-500">
                                    <User size={16} /> Comprador
                                </div>
                                <span className="font-bold text-dark">Ana Silva (Simulado)</span>
                            </div>
                        </div>

                        {/* Breakdown Box */}
                        <div className="bg-gray-50 p-4 rounded-xl space-y-2 text-sm border border-gray-100">
                            <div className="flex justify-between text-gray-500">
                                <span>Valor do Ingresso</span>
                                <span>R$ {selectedInvoice.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Taxa da Plataforma (10%)</span>
                                <span className="text-red-400">- R$ {(selectedInvoice.amount * 0.1).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="h-px bg-gray-200 my-1"></div>
                            <div className="flex justify-between font-bold text-dark">
                                <span>Total a Receber</span>
                                <span>R$ {(selectedInvoice.amount * 0.9).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <p className="text-[10px] text-gray-400">
                                O valor estará disponível para saque na sua conta Asaas conforme o prazo de liquidação (D+1).
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

import React, { useState, useMemo, useEffect } from 'react';
import { Header, Card } from '../../components/Common';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { DollarSign, Users, Calendar, ArrowUpRight, ChevronDown, Filter } from 'lucide-react';
import { MOCK_EVENTS } from '../../services/mockData';

export const OrganizerDashboard: React.FC = () => {
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter' | 'lifetime' | 'custom'>('week');
  const [selectedEventId, setSelectedEventId] = useState<string>('all');
  const [customDates, setCustomDates] = useState({ start: '', end: '' });

  // Reset filter when switching between All Events and Single Event
  useEffect(() => {
    if (selectedEventId === 'all') {
        setPeriod('week');
    } else {
        setPeriod('lifetime');
    }
  }, [selectedEventId]);

  // Dados Mockados Dinâmicos baseados na seleção
  const dashboardData = useMemo(() => {
    const isAll = selectedEventId === 'all';
    
    // Simulação de totais
    let multiplier = 1;
    if (period === 'month') multiplier = 4;
    if (period === 'quarter' || period === 'lifetime') multiplier = 12;
    if (period === 'custom') multiplier = 2; // Simulação arbitrária para custom

    const baseRevenue = isAll ? 14500 : 4500;
    const totalRevenue = baseRevenue * multiplier;
    const netRevenue = totalRevenue * 0.9; // 10% platform fee
    const totalTickets = isAll ? 342 * multiplier : 85 * multiplier;

    // Dados do Gráfico (Timeline)
    let chartData = [];

    if (period === 'week') {
        chartData = [
            { name: 'Seg', value: isAll ? 4000 : 1200 },
            { name: 'Ter', value: isAll ? 3000 : 800 },
            { name: 'Qua', value: isAll ? 6000 : 1500 },
            { name: 'Qui', value: isAll ? 8000 : 2000 },
            { name: 'Sex', value: isAll ? 5000 : 1100 },
            { name: 'Sáb', value: isAll ? 9000 : 3000 },
            { name: 'Dom', value: isAll ? 7000 : 2500 },
        ];
    } else if (period === 'month' || period === 'quarter') {
        chartData = [
            { name: 'Sem 1', value: isAll ? 25000 : 5000 },
            { name: 'Sem 2', value: isAll ? 32000 : 8000 },
            { name: 'Sem 3', value: isAll ? 28000 : 6000 },
            { name: 'Sem 4', value: isAll ? 35000 : 9000 },
        ];
    } else if (period === 'lifetime') {
        // Simula ciclo de vida do evento
        chartData = [
            { name: 'Jan', value: 2000 },
            { name: 'Fev', value: 4500 },
            { name: 'Mar', value: 8000 },
            { name: 'Abr', value: 12000 }, // Pico perto do evento
            { name: 'Mai', value: 3000 },  // Pós evento
        ];
    } else {
        // Custom
        chartData = [
            { name: 'D 1', value: 3000 },
            { name: 'D 2', value: 5000 },
            { name: 'D 3', value: 4000 },
        ];
    }

    // Dados de Detalhamento (Breakdown)
    let breakdownItems = [];
    
    if (isAll) {
        // Se "Todos", mostra performance por Evento
        breakdownItems = MOCK_EVENTS.map(e => ({
            id: e.id,
            label: e.title,
            revenue: e.id === '1' ? 12500 * multiplier : e.id === '2' ? 1500 * multiplier : 500 * multiplier,
            qty: e.id === '1' ? 100 * multiplier : 20 * multiplier,
            color: '#503A88'
        })).sort((a,b) => b.revenue - a.revenue);
    } else {
        // Se Evento Específico, mostra por Tipo de Ingresso
        const event = MOCK_EVENTS.find(e => e.id === selectedEventId);
        if (event?.ticketTiers) {
            breakdownItems = event.ticketTiers.map((tier, idx) => ({
                id: tier.id,
                label: `${tier.title} (${tier.batch})`,
                revenue: (tier.price * (tier.status === 'sold_out' ? 50 : 10)) * multiplier,
                qty: (tier.status === 'sold_out' ? 50 : 10) * multiplier,
                color: idx % 2 === 0 ? '#503A88' : '#6046A3'
            })).sort((a,b) => b.revenue - a.revenue);
        } else {
            breakdownItems = [{ id: 'default', label: 'Ingresso Único', revenue: totalRevenue, qty: totalTickets, color: '#503A88' }];
        }
    }

    // Calcular porcentagens
    const totalBreakdownRevenue = breakdownItems.reduce((acc, item) => acc + item.revenue, 0) || 1;
    breakdownItems = breakdownItems.map(item => ({
        ...item,
        percent: Math.round((item.revenue / totalBreakdownRevenue) * 100)
    }));

    return { totalRevenue, netRevenue, totalTickets, chartData, breakdownItems };
  }, [period, selectedEventId]);

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <Header 
        title="Dashboard" 
        subtitle="Análise de performance"
        rightAction={<div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold">UN</div>}
      />
      
      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="space-y-4">
            <div className="bg-white p-2 rounded-xl border border-gray-200 shadow-sm flex relative">
                 <div className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
                    <Filter size={18} />
                 </div>
                 <select 
                    value={selectedEventId} 
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    className="w-full pl-10 pr-8 py-2 bg-transparent font-bold text-dark text-sm appearance-none focus:outline-none cursor-pointer"
                 >
                    <option value="all">Todos os Eventos</option>
                    {MOCK_EVENTS.map(e => (
                        <option key={e.id} value={e.id}>{e.title}</option>
                    ))}
                 </select>
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <ChevronDown size={16} />
                 </div>
            </div>

            {selectedEventId === 'all' ? (
                <div className="space-y-3">
                    <div className="flex bg-gray-200 p-1 rounded-xl">
                        {(['week', 'month', 'custom'] as const).map((p) => (
                            <button 
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${period === p ? 'bg-white text-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {p === 'week' ? '7 Dias' : p === 'month' ? '30 Dias' : 'Personalizar'}
                            </button>
                        ))}
                    </div>
                    {period === 'custom' && (
                        <div className="bg-white p-3 rounded-xl border border-gray-200 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="flex items-center gap-2 mb-2">
                                <Calendar size={14} className="text-secondary"/>
                                <span className="text-xs font-bold text-gray-500 uppercase">Período Personalizado</span>
                            </div>
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 font-bold block mb-1">Início</label>
                                    <input 
                                        type="date" 
                                        value={customDates.start}
                                        onChange={e => setCustomDates({...customDates, start: e.target.value})}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-dark focus:outline-none focus:border-secondary"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 font-bold block mb-1">Fim</label>
                                    <input 
                                        type="date" 
                                        value={customDates.end}
                                        onChange={e => setCustomDates({...customDates, end: e.target.value})}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-dark focus:outline-none focus:border-secondary"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="flex bg-gray-200 p-1 rounded-xl">
                        <button 
                            onClick={() => setPeriod('lifetime')}
                            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${period === 'lifetime' ? 'bg-white text-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Desde o Início
                        </button>
                        <button 
                            onClick={() => setPeriod('custom')}
                            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${period === 'custom' ? 'bg-white text-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Personalizar
                        </button>
                    </div>

                    {period === 'custom' && (
                        <div className="bg-white p-3 rounded-xl border border-gray-200 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="flex items-center gap-2 mb-2">
                                <Calendar size={14} className="text-secondary"/>
                                <span className="text-xs font-bold text-gray-500 uppercase">Período Personalizado</span>
                            </div>
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 font-bold block mb-1">Início</label>
                                    <input 
                                        type="date" 
                                        value={customDates.start}
                                        onChange={e => setCustomDates({...customDates, start: e.target.value})}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-dark focus:outline-none focus:border-secondary"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-[10px] text-gray-400 font-bold block mb-1">Fim</label>
                                    <input 
                                        type="date" 
                                        value={customDates.end}
                                        onChange={e => setCustomDates({...customDates, end: e.target.value})}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-dark focus:outline-none focus:border-secondary"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-secondary text-white rounded-2xl shadow-lg shadow-secondary/20">
                <div className="flex items-center gap-2 text-purple-300 text-xs font-bold uppercase mb-2">
                    <DollarSign size={14} /> Faturamento
                </div>
                <div className="text-xl font-black mb-1">
                    R$ {dashboardData.totalRevenue.toLocaleString('pt-BR')}
                </div>
                <div className="pt-2 border-t border-white/10 mt-3">
                    <div className="text-[10px] text-purple-200 font-bold uppercase">Receita</div>
                    <div className="text-sm font-bold text-white">
                        R$ {dashboardData.netRevenue.toLocaleString('pt-BR')}
                    </div>
                </div>
            </div>
            <Card className="p-4">
                <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase mb-2">
                    <Users size={14} /> Vendas (Qtd)
                </div>
                <div className="text-xl font-black text-dark mb-1">
                    {dashboardData.totalTickets}
                </div>
                 <div className="text-[10px] text-secondary font-bold flex items-center bg-secondary/10 w-fit px-2 py-0.5 rounded-full">
                    <ArrowUpRight size={10} className="mr-1" /> Alta demanda
                </div>
            </Card>
        </div>

        {/* Main Chart */}
        <Card className="p-6">
            <h3 className="text-dark font-bold mb-6 text-sm">Histórico de Vendas</h3>
            <div className="h-48 w-full -ml-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dashboardData.chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} tickFormatter={(value) => `k${value/1000}`} />
                        <Tooltip 
                            cursor={{fill: '#f3f4f6'}}
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                            formatter={(value: number) => [`R$ ${value}`, 'Vendas']}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {dashboardData.chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill="#503A88" />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>

        {/* Detailed Breakdown */}
        <div>
            <h3 className="font-bold text-dark mb-4 flex items-center justify-between">
                <span>Detalhamento de Vendas</span>
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                    {selectedEventId === 'all' ? 'Por Evento' : 'Por Ingresso'}
                </span>
            </h3>
            
            <div className="space-y-3">
                {dashboardData.breakdownItems.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => selectedEventId === 'all' && setSelectedEventId(item.id)}
                        className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm ${selectedEventId === 'all' ? 'cursor-pointer hover:border-secondary transition-colors active:scale-[0.98]' : ''}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="font-bold text-dark text-sm">{item.label}</div>
                                <div className="text-xs text-gray-500">{item.qty} ingressos vendidos</div>
                            </div>
                            <div className="text-right">
                                <div className="font-bold text-dark text-sm">R$ {item.revenue.toLocaleString('pt-BR')}</div>
                                <div className="text-xs font-bold text-secondary">{item.percent}% do total</div>
                            </div>
                        </div>
                        {/* Progress Bar for % Representation */}
                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                            <div 
                                className="h-full rounded-full transition-all duration-500 ease-out" 
                                style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
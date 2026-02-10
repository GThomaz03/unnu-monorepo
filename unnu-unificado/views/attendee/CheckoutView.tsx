
import React from 'react';
import { Event } from '../../types';
import { Header, Button, Badge } from '../../components/Common';
import { X, CreditCard, Check } from 'lucide-react';

export const Checkout: React.FC<{ event: Event, onCancel: () => void, onConfirm: () => void }> = ({ event, onCancel, onConfirm }) => {
    return (
        <div className="min-h-screen bg-gray-50 pb-24">
             <Header title="Checkout" leftAction={<button onClick={onCancel}><X size={24}/></button>} />
             
             <div className="p-6 space-y-6">
                 {/* Summary */}
                 <div className="bg-white p-4 rounded-xl border border-gray-200 flex gap-4">
                     <img src={event.image} className="w-20 h-20 rounded-lg object-cover" />
                     <div>
                         <h3 className="font-bold text-dark text-sm leading-tight mb-1">{event.title}</h3>
                         <p className="text-xs text-gray-500 mb-2">{event.date} • {event.location}</p>
                         <Badge>Standard</Badge>
                     </div>
                 </div>

                 {/* Payment Method */}
                 <div>
                     <h3 className="font-bold text-dark text-lg mb-3">Pagamento</h3>
                     <div className="space-y-3">
                         <div className="p-4 bg-white border border-primary rounded-xl flex items-center gap-3 relative">
                             <CreditCard className="text-dark" />
                             <div className="flex-1">
                                 <div className="font-bold text-sm">Mastercard •••• 8888</div>
                             </div>
                             <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                 <div className="w-1.5 h-1.5 bg-dark rounded-full"></div>
                             </div>
                         </div>
                         <div className="p-4 bg-white border border-gray-200 rounded-xl flex items-center gap-3 text-gray-500">
                             <div className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-[10px] font-bold">PIX</div>
                             <div className="font-medium text-sm">Pagamento Instantâneo</div>
                         </div>
                     </div>
                 </div>

                 {/* Values */}
                 <div className="border-t border-gray-200 pt-4 space-y-2">
                     <div className="flex justify-between text-sm text-gray-600">
                         <span>Ingresso (1x)</span>
                         <span>R$ {event.price}</span>
                     </div>
                     <div className="flex justify-between text-sm text-gray-600">
                         <span>Taxa de serviço</span>
                         <span>R$ {(event.price * 0.1).toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-lg font-bold text-dark pt-2">
                         <span>Total</span>
                         <span>R$ {(event.price * 1.1).toFixed(2)}</span>
                     </div>
                 </div>
             </div>

             <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
                 <Button fullWidth onClick={onConfirm} className="h-14 text-lg font-black">Confirmar Pagamento</Button>
             </div>
        </div>
    );
};

export const PurchaseSuccessScreen: React.FC<{ onNavigateToWallet: () => void }> = ({ onNavigateToWallet }) => {
    return (
        <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl animate-bounce">
                <Check size={48} className="text-primary-dark" strokeWidth={4} />
            </div>
            <h1 className="text-3xl font-black text-dark mb-2">Sucesso!</h1>
            <p className="text-dark/80 font-medium mb-8">Seu ingresso foi garantido. Prepare-se para uma experiência incrível.</p>
            
            <Button onClick={onNavigateToWallet} className="bg-white text-dark hover:bg-gray-50 w-full shadow-xl font-black h-14 border-none">
                Ver na Carteira
            </Button>
        </div>
    );
};

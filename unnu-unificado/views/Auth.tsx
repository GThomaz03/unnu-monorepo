
import React, { useState, useEffect } from 'react';
import { Button, Input } from '../components/Common';
import { Role } from '../types';
import { Mail, Fingerprint, Apple, Linkedin, ArrowRight, ArrowLeft, User, Briefcase, Sparkles, Building2, CheckCircle } from 'lucide-react';

export const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary blur-[100px] opacity-20 -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
      <div className="text-5xl font-bold tracking-tighter text-white mb-2 z-10">unnu</div>
      <div className="text-primary/80 font-medium tracking-widest text-xs uppercase z-10">Conectando Experiências</div>
    </div>
  );
};

export const LoginScreen: React.FC<{ onLogin: (role: Role) => void, onRegister: () => void }> = ({ onLogin, onRegister }) => {
  const [selectedRole, setSelectedRole] = useState<Role>('attendee');
  const isOrganizer = selectedRole === 'organizer';

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 pt-12 relative transition-colors duration-500">
      
      {/* Header with Toggle Switch */}
      <div className="flex items-center justify-between mb-12">
        <div className="text-3xl font-bold tracking-tight text-dark">unnu</div>
        
        {/* Rounded Small role switch in top right */}
        <div className="bg-gray-100 p-1 rounded-full flex relative w-28 h-10 shadow-inner border border-gray-200">
          <button 
            onClick={() => setSelectedRole('attendee')}
            className={`flex-1 relative z-10 flex items-center justify-center transition-all duration-300 ${!isOrganizer ? 'bg-primary text-dark rounded-full shadow-md scale-105' : 'text-primary'}`}
          >
            <User size={18} />
          </button>
          <button 
            onClick={() => setSelectedRole('organizer')}
            className={`flex-1 relative z-10 flex items-center justify-center transition-all duration-300 ${isOrganizer ? 'bg-secondary text-white rounded-full shadow-md scale-105' : 'text-secondary'}`}
          >
            <Briefcase size={18} />
          </button>
        </div>
      </div>

      <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-3xl font-black text-dark mb-2 tracking-tight">
          {isOrganizer ? 'Gestão Simplificada' : 'Descubra Experiências'}
        </h2>
        <p className="text-gray-500 font-medium leading-relaxed">
            {isOrganizer 
                ? 'Acesse seu dashboard e gerencie seus eventos.' 
                : 'Entre para comprar ingressos e fazer networking.'}
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <Input 
          icon={<Mail size={20} />}
          placeholder={isOrganizer ? "email@empresa.com" : "seu@email.com"} 
          label="Email" 
          type="email"
        />
        <Input 
          icon={<Fingerprint size={20} />} 
          placeholder="••••••••" 
          label="Senha" 
          type="password"
        />
      </div>

      <div className="mt-auto space-y-4">
        <Button 
          onClick={() => onLogin(selectedRole)} 
          fullWidth 
          variant={isOrganizer ? 'secondary' : 'primary'}
          className="shadow-lg shadow-gray-200/50 h-14 text-lg font-black"
        >
          Entrar
        </Button>
        
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-gray-400 font-bold">Ou entrar com</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="text-sm font-bold border-gray-200 flex items-center justify-center gap-2 h-12">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
            Google
          </Button>
          <Button variant="outline" className="text-sm font-bold border-gray-200 flex items-center justify-center gap-2 h-12">
            {isOrganizer ? <Linkedin size={20} className="text-[#0077b5] fill-current" /> : <Apple size={20} className="fill-current" />}
            {isOrganizer ? 'LinkedIn' : 'Apple'}
          </Button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
            Ainda não tem conta? <span onClick={onRegister} className="font-black text-secondary cursor-pointer hover:underline">Cadastre-se grátis</span>
        </p>
      </div>
    </div>
  );
};

export const RegisterScreen: React.FC<{ onFinish: (role: Role) => void, onBack: () => void }> = ({ onFinish, onBack }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<Role | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const INTERESTS = ['Finanças', 'Tecnologia', 'Marketing', 'Educação', 'Startups', 'Design', 'Vendas'];

  const handleNext = () => {
    if (step === 3) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        if (role) onFinish(role);
      }, 1500);
    } else {
      setStep(s => s + 1);
    }
  };

  const toggleInterest = (tag: string) => {
    if (interests.includes(tag)) {
      setInterests(interests.filter(i => i !== tag));
    } else {
      setInterests([...interests, tag]);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pt-12 px-6 pb-6 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
        <div className="h-full bg-secondary transition-all duration-500 ease-out" style={{ width: `${(step / 3) * 100}%` }}></div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <button onClick={step === 1 ? onBack : () => setStep(s => s - 1)} className="text-dark p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} />
        </button>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Passo {step} de 3</div>
        <div className="w-8"></div>
      </div>

      <div className="flex-1 flex flex-col">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h1 className="text-3xl font-black text-dark mb-2 tracking-tight">Bem-vindo ao unnu</h1>
            <p className="text-gray-500 font-medium mb-8">Como você deseja usar a plataforma?</p>

            <div className="space-y-4">
              <button 
                onClick={() => setRole('attendee')}
                className={`w-full p-6 rounded-2xl border-2 text-left transition-all duration-200 group relative overflow-hidden ${role === 'attendee' ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-primary/50'}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors ${role === 'attendee' ? 'bg-primary text-dark' : 'bg-gray-100 text-gray-400 group-hover:bg-primary/20 group-hover:text-dark'}`}>
                  <User size={24} />
                </div>
                <h3 className="font-black text-dark text-lg">Participante</h3>
                <p className="text-sm text-gray-500 font-medium leading-tight mt-1">Quero descobrir eventos, comprar ingressos e fazer networking.</p>
                {role === 'attendee' && <div className="absolute top-4 right-4 text-primary-dark"><CheckCircle size={24} fill="currentColor" className="text-white" /></div>}
              </button>

              <button 
                onClick={() => setRole('organizer')}
                className={`w-full p-6 rounded-2xl border-2 text-left transition-all duration-200 group relative overflow-hidden ${role === 'organizer' ? 'border-secondary bg-secondary/5' : 'border-gray-100 bg-white hover:border-secondary/50'}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors ${role === 'organizer' ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-secondary/20 group-hover:text-secondary'}`}>
                  <Briefcase size={24} />
                </div>
                <h3 className="font-black text-dark text-lg">Organizador</h3>
                <p className="text-sm text-gray-500 font-medium leading-tight mt-1">Quero criar eventos, vender ingressos e gerenciar meu público.</p>
                {role === 'organizer' && <div className="absolute top-4 right-4 text-secondary"><CheckCircle size={24} fill="currentColor" className="text-white" /></div>}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h1 className="text-3xl font-black text-dark mb-2 tracking-tight">Crie sua conta</h1>
            <p className="text-gray-500 font-medium mb-8">Vamos começar com o básico.</p>

            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                 <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 cursor-pointer hover:border-primary transition-colors group">
                    <span className="text-[10px] font-black uppercase text-center px-2 group-hover:text-dark">Adicionar Foto</span>
                 </div>
              </div>

              <Input label="Nome Completo" placeholder="Ex: João Silva" />
              <Input label="Email" placeholder="seu@email.com" type="email" />
              <Input label="Senha" placeholder="Mínimo 8 caracteres" type="password" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            {role === 'attendee' ? (
              <>
                <h1 className="text-3xl font-black text-dark mb-2 tracking-tight">Seus Interesses</h1>
                <p className="text-gray-500 font-medium mb-8">Selecione o que você gosta para personalizarmos seu feed.</p>
                
                <div className="flex flex-wrap gap-3">
                  {INTERESTS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`px-4 py-3 rounded-xl border font-black text-sm transition-all active:scale-95 ${interests.includes(tag) ? 'bg-primary text-dark border-primary shadow-md' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                
                {interests.length > 0 && (
                  <div className="mt-8 p-4 bg-primary/10 rounded-xl flex gap-3 items-start border border-primary/20">
                    <Sparkles className="text-secondary shrink-0 mt-0.5" size={20} />
                    <p className="text-sm text-dark font-bold">Ótima escolha! Vamos encontrar os melhores eventos de {interests[0]} para você.</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h1 className="text-3xl font-black text-dark mb-2 tracking-tight">Sua Organização</h1>
                <p className="text-gray-500 font-medium mb-8">Conte-nos um pouco sobre seus eventos.</p>
                
                <div className="space-y-4">
                  <Input label="Nome da Empresa / Produtora" placeholder="Ex: Master Events Ltda" icon={<Building2 size={18}/>} />
                  
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Nicho Principal</label>
                    <select className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary appearance-none font-medium">
                      <option>Selecione uma categoria...</option>
                      <option>Corporativo & Negócios</option>
                      <option>Tecnologia & Inovação</option>
                      <option>Educação & Treinamentos</option>
                      <option>Entretenimento</option>
                      <option>Religioso</option>
                    </select>
                  </div>

                  <Input label="Site ou Instagram (Opcional)" placeholder="@seuprojeto" />
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 pt-4 border-t border-gray-100">
        <Button 
          onClick={handleNext} 
          fullWidth 
          variant={role === 'organizer' ? 'secondary' : 'primary'}
          disabled={step === 1 && !role}
          isLoading={isLoading}
          className="shadow-lg font-black"
        >
          {step === 3 ? 'Finalizar Cadastro' : 'Continuar'}
          {!isLoading && step < 3 && <ArrowRight size={18} className="ml-2" />}
        </Button>
      </div>
    </div>
  );
};


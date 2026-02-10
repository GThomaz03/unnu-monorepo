
import React, { useState } from 'react';
import { Header, Button, Input, Badge } from '../../components/Common';
import { Building2, User, UserPlus, ArrowRight, Briefcase, Eye, Users, Landmark, Settings, LogOut, ChevronRight, ArrowLeft, ImageIcon, Globe, Instagram, Linkedin, Mail, MoreHorizontal, Plus, Camera, MapPin, Link as LinkIcon, Edit3, Bell, Lock, Shield, Moon, Smartphone, HelpCircle, FileText, Trash2, Copy, X, ShieldCheck, Zap, Scan, UserMinus, Tag } from 'lucide-react';
import { MOCK_EVENTS } from '../../services/mockData';

export const OrganizerProfile: React.FC<{ onLogout: () => void, onNavigate: (view: string) => void, onSwitchToAttendee: () => void, hasAttendeeProfile: boolean, onBecomeAttendee: () => void }> = ({ onLogout, onNavigate, onSwitchToAttendee, hasAttendeeProfile, onBecomeAttendee }) => {
    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white p-6 pt-12 pb-8 rounded-b-3xl shadow-sm mb-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center border-2 border-white shadow-lg">
                        <Building2 size={32}/>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-dark">Future Events</h2>
                        <p className="text-gray-500 text-sm">contato@futureevents.com</p>
                        <div className="flex gap-2 mt-2">
                            <Badge variant="default" >Organizador Verificado</Badge>
                        </div>
                    </div>
                </div>

                {hasAttendeeProfile ? (
                    <div className="p-4 bg-primary text-dark rounded-xl shadow-lg shadow-primary/20 flex items-center justify-between cursor-pointer active:scale-95 transition-transform" onClick={onSwitchToAttendee}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center"><User size={20}/></div>
                            <div><div className="font-bold text-sm">Modo Participante</div><div className="text-xs opacity-70">Acessar meus ingressos</div></div>
                        </div>
                        <ArrowRight size={18}/>
                    </div>
                ) : (
                     <div className="p-4 bg-primary text-dark rounded-xl shadow-lg shadow-primary/20 flex items-center justify-between cursor-pointer active:scale-95 transition-transform" onClick={onBecomeAttendee}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center"><UserPlus size={20}/></div>
                            <div><div className="font-bold text-sm">Criar Perfil Pessoal</div><div className="text-xs opacity-70">Para comprar ingressos</div></div>
                        </div>
                        <ArrowRight size={18}/>
                    </div>
                )}
            </div>

            <div className="px-6 space-y-3">
                {[
                    { icon: <Briefcase size={20} />, label: 'Dados da Empresa', action: () => onNavigate('edit') },
                    { icon: <Eye size={20} />, label: 'Meu Perfil Público', action: () => onNavigate('public_profile') },
                    { icon: <Tag size={20} />, label: 'Cupons de Desconto', action: () => onNavigate('coupons') },
                    { icon: <Users size={20} />, label: 'Minha Equipe', action: () => onNavigate('team') },
                    { icon: <Landmark size={20} />, label: 'Contas Bancárias', action: () => onNavigate('payouts') },
                    { icon: <Settings size={20} />, label: 'Configurações', action: () => onNavigate('settings') },
                ].map((item, i) => (
                    <button key={i} onClick={item.action} className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm active:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3 text-gray-600">
                            {item.icon}
                            <span className="font-bold text-dark">{item.label}</span>
                        </div>
                        <ChevronRight size={18} className="text-gray-300"/>
                    </button>
                ))}
                <button onClick={onLogout} className="w-full bg-red-50 p-4 rounded-xl flex items-center justify-between mt-6 text-red-600 active:bg-red-100 transition-colors">
                    <div className="flex items-center gap-3"><LogOut size={20} /><span className="font-bold">Sair da Conta</span></div>
                </button>
            </div>
        </div>
    );
};

export const OrganizerPublicProfileEditor: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState<'events' | 'about'>('events');
    const [profile, setProfile] = useState({
        name: 'Future Events',
        handle: '@future_events',
        bio: 'Criando experiências inesquecíveis no mundo da tecnologia e inovação. Junte-se à nossa comunidade!',
        location: 'São Paulo, SP',
        website: 'futureevents.com',
        instagram: 'future_events',
        linkedin: 'future-events',
        email: 'contato@future.com',
        followers: 1250,
        following: 45,
        coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop',
        avatarImage: '' // Empty means default icon
    });

    const events = MOCK_EVENTS.filter(e => e.organizerId === 'org1' || true).slice(0, 4); // Show some events

    return (
        <div className="min-h-screen bg-white">
            {/* Cover Image Area */}
            <div className="h-40 w-full relative bg-gray-200 overflow-hidden">
                <img src={profile.coverImage} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10"></div>
                
                {/* Header Actions */}
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
                    <button onClick={onBack} className="w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    {isEditing && (
                        <button className="bg-black/50 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 backdrop-blur-md border border-white/20">
                            <Camera size={14} /> Alterar Capa
                        </button>
                    )}
                </div>
            </div>

            {/* Profile Info Section */}
            <div className="px-6 relative">
                <div className="flex justify-between items-end -mt-10 mb-4">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md">
                            <div className="w-full h-full rounded-full bg-secondary text-white flex items-center justify-center overflow-hidden relative">
                                {profile.avatarImage ? <img src={profile.avatarImage} className="w-full h-full object-cover"/> : <Building2 size={40} />}
                                {isEditing && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer">
                                        <Camera size={20} className="text-white"/>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={() => setIsEditing(!isEditing)}
                        className={`px-6 py-2 rounded-full font-bold text-sm transition-all shadow-sm ${isEditing ? 'bg-dark text-white' : 'bg-white border border-gray-200 text-dark hover:bg-gray-50'}`}
                    >
                        {isEditing ? 'Salvar Perfil' : 'Editar Perfil'}
                    </button>
                </div>

                <div className="space-y-4 mb-6">
                    {isEditing ? (
                        <div className="space-y-3 animate-in fade-in duration-300">
                            <Input label="Nome de Exibição" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                            <Input label="Usuário (Handle)" value={profile.handle} onChange={e => setProfile({...profile, handle: e.target.value})} />
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Bio</label>
                                <textarea className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary h-20" value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} />
                            </div>
                            <div className="flex gap-2">
                                <Input icon={<MapPin size={16}/>} placeholder="Localização" value={profile.location} onChange={e => setProfile({...profile, location: e.target.value})} />
                                <Input icon={<LinkIcon size={16}/>} placeholder="Site" value={profile.website} onChange={e => setProfile({...profile, website: e.target.value})} />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Input icon={<Instagram size={16}/>} placeholder="Instagram (sem @)" value={profile.instagram} onChange={e => setProfile({...profile, instagram: e.target.value})} />
                                <Input icon={<Linkedin size={16}/>} placeholder="LinkedIn (usuário)" value={profile.linkedin} onChange={e => setProfile({...profile, linkedin: e.target.value})} />
                            </div>
                            <Input icon={<Mail size={16}/>} placeholder="Email Público" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
                        </div>
                    ) : (
                        <div className="animate-in fade-in duration-300">
                            <h1 className="text-2xl font-black text-dark leading-tight">{profile.name}</h1>
                            <div className="text-sm text-gray-500 font-medium mb-3">{profile.handle}</div>
                            <p className="text-dark leading-relaxed text-sm mb-3">
                                {profile.bio}
                            </p>
                            
                            {/* Social Icons & Location */}
                            <div className="flex flex-col gap-3 mb-4">
                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                    {profile.location && (
                                        <span className="flex items-center gap-1"><MapPin size={14} className="text-gray-400"/> {profile.location}</span>
                                    )}
                                </div>
                                
                                <div className="flex gap-2">
                                    {profile.website && (
                                        <a href={`https://${profile.website}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white transition-colors">
                                            <Globe size={16} />
                                        </a>
                                    )}
                                    {profile.instagram && (
                                        <a href={`https://instagram.com/${profile.instagram}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition-colors">
                                            <Instagram size={16} />
                                        </a>
                                    )}
                                    {profile.linkedin && (
                                        <a href={`https://linkedin.com/in/${profile.linkedin}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-colors">
                                            <Linkedin size={16} />
                                        </a>
                                    )}
                                    {profile.email && (
                                        <a href={`mailto:${profile.email}`} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-red-500 hover:text-white transition-colors">
                                            <Mail size={16} />
                                        </a>
                                    )}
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
                    )}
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
                            <div key={event.id} className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                                <div className="h-28 relative">
                                    <img src={event.image} className="w-full h-full object-cover" />
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[10px] font-bold">
                                        {event.category}
                                    </div>
                                </div>
                                <div className="p-3">
                                    <div className="text-[10px] font-bold text-secondary mb-1">{event.date}</div>
                                    <h4 className="font-bold text-dark text-xs line-clamp-2 leading-tight mb-2">{event.title}</h4>
                                    {isEditing && (
                                        <button className="w-full py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-500 hover:text-dark">Gerenciar</button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isEditing && (
                             <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
                                <Plus size={24} />
                                <span className="text-xs font-bold">Novo Evento</span>
                             </div>
                        )}
                    </div>
                ) : (
                    <div className="text-sm text-gray-500 leading-relaxed pb-24 text-center py-8">
                        <p>Informações detalhadas sobre a empresa apareceriam aqui.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export const OrganizerProfileEdit: React.FC<{ 
    onBack: () => void, 
    onSave: (data: any) => void,
    initialData?: any
}> = ({ onBack, onSave, initialData }) => {
    
    const [formData, setFormData] = useState(initialData || {
        companyName: "Future Events Ltda",
        cnpj: "00.000.000/0001-00",
        email: "contato@futureevents.com",
        site: "https://futureevents.com",
        bio: "Somos especialistas em criar eventos corporativos de alto impacto e workshops transformadores.",
        instagram: "@futureevents",
        linkedin: "linkedin.com/company/futureevents"
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    }

    return (
        <div className="min-h-screen bg-white pb-24">
            <Header title="Dados da Empresa" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} />
            <div className="p-6 space-y-6">
                <div className="flex justify-center"><div className="w-24 h-24 rounded-xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 relative"><ImageIcon size={24}/></div></div>
                
                <Input label="Razão Social" value={formData.companyName} onChange={e => handleChange('companyName', e.target.value)} />
                <Input label="CNPJ" value={formData.cnpj} onChange={e => handleChange('cnpj', e.target.value)} />
                
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Sobre a Organização (Bio)</label>
                    <textarea 
                        className="w-full bg-white border border-gray-200 text-dark rounded-xl px-4 py-3.5 focus:outline-none focus:border-secondary h-24" 
                        placeholder="Conte um pouco sobre vocês..."
                        value={formData.bio}
                        onChange={e => handleChange('bio', e.target.value)}
                    />
                </div>

                <div className="pt-2 border-t border-gray-100">
                    <h4 className="text-sm font-bold text-gray-500 mb-4 flex items-center gap-2"><Globe size={16}/> Redes Sociais</h4>
                    <div className="space-y-4">
                        <Input label="Site" value={formData.site} onChange={e => handleChange('site', e.target.value)} icon={<Globe size={18}/>} />
                        <Input label="Instagram" value={formData.instagram} onChange={e => handleChange('instagram', e.target.value)} icon={<Instagram size={18}/>} />
                        <Input label="LinkedIn" value={formData.linkedin} onChange={e => handleChange('linkedin', e.target.value)} icon={<Linkedin size={18}/>} />
                        <Input label="Email de Contato" value={formData.email} onChange={e => handleChange('email', e.target.value)} icon={<Mail size={18}/>} />
                    </div>
                </div>

                <Button fullWidth onClick={() => onSave(formData)}>Salvar Alterações</Button>
            </div>
        </div>
    );
};

export const OrganizerTeam: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [showManageMenu, setShowManageMenu] = useState<string | null>(null);
    const [showEditPermission, setShowEditPermission] = useState<string | null>(null);
    const [selectedRole, setSelectedRole] = useState<'adm' | 'gestor' | 'validador'>('validador');
    const [team, setTeam] = useState([
        { id: '1', name: 'Ana Clara', role: 'adm' as const },
        { id: '2', name: 'Pedro Souza', role: 'gestor' as const },
        { id: '3', name: 'Lucas M.', role: 'validador' as const },
    ]);
    
    const roles = [
        { id: 'adm', label: 'ADM', desc: 'Acesso total ao sistema, inclusive dados financeiros.', icon: <ShieldCheck size={18} />, labelFull: 'Admin' },
        { id: 'gestor', label: 'Gestor', desc: 'Pode criar eventos e validar ingressos. Sem acesso financeiro.', icon: <Zap size={18} />, labelFull: 'Gestor' },
        { id: 'validador', label: 'Validador', desc: 'Acesso exclusivo para leitura de QR Code e lista de presença.', icon: <Scan size={18} />, labelFull: 'Validador' },
    ] as const;

    const currentRoleInfo = roles.find(r => r.id === selectedRole);
    const inviteLink = `unnu.app/invite/team/${selectedRole}-x7k2-9p1m-44v8`;

    const handleDelete = (id: string) => {
        if (confirm("Deseja realmente remover este membro da equipe?")) {
            setTeam(prev => prev.filter(m => m.id !== id));
            setShowManageMenu(null);
        }
    };

    const handleUpdatePermission = (id: string) => {
        setTeam(prev => prev.map(m => m.id === id ? { ...m, role: selectedRole } : m));
        setShowEditPermission(null);
        alert("Permissão atualizada com sucesso!");
    };

    return (
        <div className="min-h-screen bg-white relative">
            <Header 
                title="Minha Equipe" 
                leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} 
                rightAction={<button onClick={() => { setSelectedRole('validador'); setShowInviteModal(true); }}><UserPlus size={24} className="text-secondary"/></button>}
            />
            
            <div className="p-6 space-y-4">
                {team.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl shadow-sm relative">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">{member.name.charAt(0)}</div>
                            <div>
                                <span className="font-bold text-dark text-sm block">{member.name}</span>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                                    {roles.find(r => r.id === member.role)?.labelFull}
                                </span>
                            </div>
                        </div>
                        <button onClick={() => setShowManageMenu(member.id)} className="p-2 hover:bg-gray-50 rounded-full text-gray-400">
                            <MoreHorizontal size={20} />
                        </button>

                        {/* Menu de Gestão flutuante */}
                        {showManageMenu === member.id && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowManageMenu(null)}></div>
                                <div className="absolute right-3 top-12 w-48 bg-white border border-gray-100 shadow-xl rounded-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                                    <button 
                                        onClick={() => {
                                            setSelectedRole(member.role);
                                            setShowEditPermission(member.id);
                                            setShowManageMenu(null);
                                        }}
                                        className="w-full text-left px-4 py-3 text-sm font-bold text-dark hover:bg-gray-50 flex items-center gap-3 transition-colors"
                                    >
                                        <Edit3 size={18} className="text-blue-500" /> Alterar Permissão
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(member.id)}
                                        className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 flex items-center gap-3 transition-colors border-t border-gray-50"
                                    >
                                        <UserMinus size={18} /> Excluir Membro
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* Modal de Alterar Permissão */}
            {showEditPermission && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowEditPermission(null)}></div>
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl animate-in zoom-in-95 duration-300">
                        <button onClick={() => setShowEditPermission(null)} className="absolute top-4 right-4 text-gray-400 p-1 hover:bg-gray-100 rounded-full transition-colors"><X size={20}/></button>
                        
                        <div className="text-center mb-8">
                            <h3 className="text-xl font-black text-dark">Alterar Permissão</h3>
                            <p className="text-xs text-gray-500 mt-1">Membro: {team.find(m => m.id === showEditPermission)?.name}</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 text-center">Novo Nível</label>
                                <div className="flex p-1 bg-gray-100 rounded-2xl gap-1">
                                    {roles.map(role => (
                                        <button 
                                            key={role.id}
                                            onClick={() => setSelectedRole(role.id)}
                                            className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all flex flex-col items-center gap-1 ${selectedRole === role.id ? 'bg-white text-secondary shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            {role.icon}
                                            {role.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 min-h-[60px]">
                                <p className="text-[11px] text-gray-500 leading-relaxed font-medium text-center italic">
                                    "{roles.find(r => r.id === selectedRole)?.desc}"
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button variant="outline" fullWidth onClick={() => setShowEditPermission(null)} className="rounded-2xl">Cancelar</Button>
                            <Button fullWidth onClick={() => handleUpdatePermission(showEditPermission)} variant="secondary" className="font-black rounded-2xl">Salvar</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Convite Minimalista */}
            {showInviteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowInviteModal(false)}></div>
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl animate-in zoom-in-95 duration-300">
                        <button onClick={() => setShowInviteModal(false)} className="absolute top-4 right-4 text-gray-400 p-1 hover:bg-gray-100 rounded-full transition-colors"><X size={20}/></button>
                        
                        <div className="text-center mb-8">
                            <h3 className="text-xl font-black text-dark">Convidar Membro</h3>
                            <p className="text-xs text-gray-500 mt-1">Selecione a permissão e envie o link abaixo.</p>
                        </div>

                        <div className="space-y-6">
                            {/* Horizontal Role Selector */}
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 text-center">Nível de Permissão</label>
                                <div className="flex p-1 bg-gray-100 rounded-2xl gap-1">
                                    {roles.map(role => (
                                        <button 
                                            key={role.id}
                                            onClick={() => setSelectedRole(role.id)}
                                            className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all flex flex-col items-center gap-1 ${selectedRole === role.id ? 'bg-white text-secondary shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            {role.icon}
                                            {role.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Dynamic Description Box */}
                            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 min-h-[60px] animate-in fade-in duration-500 key={selectedRole}">
                                <p className="text-[11px] text-gray-500 leading-relaxed font-medium text-center italic">
                                    "{currentRoleInfo?.desc}"
                                </p>
                            </div>

                            {/* Minimalist Invite Link */}
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 pl-1">Link de Convite</label>
                                <div className="group relative flex items-center bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-secondary transition-colors">
                                    <div className="flex-1 px-4 py-3.5 text-xs font-mono text-gray-500 truncate">
                                        {inviteLink}
                                    </div>
                                    <button 
                                        onClick={() => { alert("Link copiado!"); }}
                                        className="bg-secondary text-white px-4 py-3.5 flex items-center justify-center active:scale-95 transition-transform"
                                    >
                                        <Copy size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button fullWidth onClick={() => { alert("Convite gerado!"); setShowInviteModal(false); }} variant="secondary" className="h-14 font-black rounded-2xl">Fechar e Salvar</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export const OrganizerPayouts: React.FC<{ onBack: () => void }> = ({ onBack }) => (
    <div className="min-h-screen bg-white">
        <Header title="Contas Bancárias" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>} rightAction={<button><Plus size={24} className="text-secondary"/></button>}/>
        <div className="p-6">
            <div className="p-4 border border-secondary bg-secondary/5 rounded-xl flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Building2 className="text-secondary"/>
                    <div>
                        <div className="font-bold text-dark text-sm">Banco Inter (077)</div>
                        <div className="text-xs text-gray-500">Ag 0001 • Conta 1234-5</div>
                    </div>
                </div>
                <Badge className="bg-purple-100 text-purple-700">Padrão</Badge>
            </div>
        </div>
    </div>
);

export const OrganizerSettings: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    // States for toggles (mocked functionality)
    const [notifications, setNotifications] = useState({
        sales: true,
        summary: false,
        checkin: true
    });
    const [security, setSecurity] = useState({
        faceId: true,
        twoFactor: false
    });

    const ToggleRow = ({ label, icon, checked, onChange }: { label: string, icon: any, checked: boolean, onChange: () => void }) => (
        <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
            <div className="flex items-center gap-3 text-gray-600">
                {icon}
                <span className="text-sm font-medium text-dark">{label}</span>
            </div>
            <button 
                onClick={onChange}
                className={`w-11 h-6 rounded-full relative transition-colors ${checked ? 'bg-secondary' : 'bg-gray-200'}`}
            >
                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? 'translate-x-5' : ''}`}></div>
            </button>
        </div>
    );

    const LinkRow = ({ label, icon }: { label: string, icon: any }) => (
        <button className="w-full flex items-center justify-between py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3 text-gray-600">
                {icon}
                <span className="text-sm font-medium text-dark">{label}</span>
            </div>
            <ChevronRight size={16} className="text-gray-300"/>
        </button>
    );

    return (
        <div className="min-h-screen bg-white pb-24">
            <Header title="Configurações" leftAction={<button onClick={onBack}><ArrowLeft size={24}/></button>}/>
            <div className="p-6 space-y-8">
                {/* Notificações */}
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 pl-1">Notificações</h3>
                    <div className="bg-white border border-gray-100 rounded-xl px-4 shadow-sm">
                        <ToggleRow 
                            icon={<Bell size={18}/>} 
                            label="Nova Venda Realizada" 
                            checked={notifications.sales} 
                            onChange={() => setNotifications({...notifications, sales: !notifications.sales})}
                        />
                        <ToggleRow 
                            icon={<Users size={18}/>} 
                            label="Resumo de Check-in" 
                            checked={notifications.checkin} 
                            onChange={() => setNotifications({...notifications, checkin: !notifications.checkin})}
                        />
                        <ToggleRow 
                            icon={<Mail size={18}/>} 
                            label="Relatório Semanal por Email" 
                            checked={notifications.summary} 
                            onChange={() => setNotifications({...notifications, summary: !notifications.summary})}
                        />
                    </div>
                </div>

                {/* Segurança */}
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 pl-1">Segurança</h3>
                    <div className="bg-white border border-gray-100 rounded-xl px-4 shadow-sm">
                        <ToggleRow 
                            icon={<Smartphone size={18}/>} 
                            label="Entrar com FaceID" 
                            checked={security.faceId} 
                            onChange={() => setSecurity({...security, faceId: !security.faceId})}
                        />
                         <ToggleRow 
                            icon={<Shield size={18}/>} 
                            label="Autenticação em 2 Fatores" 
                            checked={security.twoFactor} 
                            onChange={() => setSecurity({...security, twoFactor: !security.twoFactor})}
                        />
                        <LinkRow icon={<Lock size={18}/>} label="Alterar Senha" />
                    </div>
                </div>

                {/* Preferências e Suporte */}
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 pl-1">Geral</h3>
                    <div className="bg-white border border-gray-100 rounded-xl px-4 shadow-sm">
                        <LinkRow icon={<Moon size={18}/>} label="Aparência (Em breve)" />
                        <LinkRow icon={<HelpCircle size={18}/>} label="Central de Ajuda" />
                        <LinkRow icon={<FileText size={18}/>} label="Termos e Privacidade" />
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="pt-4">
                    <button className="w-full py-3 flex items-center justify-center gap-2 text-red-500 bg-red-50 rounded-xl font-bold text-sm hover:bg-red-100 transition-colors">
                        <Trash2 size={18} />
                        Excluir Minha Conta
                    </button>
                    <p className="text-center text-[10px] text-gray-400 mt-4">Versão 1.0.0 (Beta)</p>
                </div>
            </div>
        </div>
    );
};

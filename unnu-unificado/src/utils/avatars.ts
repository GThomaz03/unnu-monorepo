// Sistema de Avatares por Profissão
// Avatares são gerados baseados na profissão/cargo do usuário para reduzir preconceitos

export interface AvatarConfig {
    emoji: string;
    bgColor: string;
    textColor: string;
}

// Mapeamento de profissões/cargos para avatares
const PROFESSION_AVATARS: Record<string, AvatarConfig> = {
    // Tech/Dev
    'desenvolvedor': { emoji: '👨‍💻', bgColor: '#3B82F6', textColor: '#FFFFFF' },
    'developer': { emoji: '👨‍💻', bgColor: '#3B82F6', textColor: '#FFFFFF' },
    'dev': { emoji: '👨‍💻', bgColor: '#3B82F6', textColor: '#FFFFFF' },
    'programador': { emoji: '👨‍💻', bgColor: '#3B82F6', textColor: '#FFFFFF' },
    'engenheiro': { emoji: '👨‍💻', bgColor: '#3B82F6', textColor: '#FFFFFF' },
    'cto': { emoji: '👨‍💼', bgColor: '#6366F1', textColor: '#FFFFFF' },
    'tech lead': { emoji: '👨‍💼', bgColor: '#6366F1', textColor: '#FFFFFF' },
    
    // Design
    'designer': { emoji: '🎨', bgColor: '#EC4899', textColor: '#FFFFFF' },
    'ux': { emoji: '🎨', bgColor: '#EC4899', textColor: '#FFFFFF' },
    'ui': { emoji: '🎨', bgColor: '#EC4899', textColor: '#FFFFFF' },
    
    // Marketing
    'marketing': { emoji: '📢', bgColor: '#F59E0B', textColor: '#FFFFFF' },
    'growth': { emoji: '📈', bgColor: '#F59E0B', textColor: '#FFFFFF' },
    'mkt': { emoji: '📢', bgColor: '#F59E0B', textColor: '#FFFFFF' },
    
    // Business
    'ceo': { emoji: '👔', bgColor: '#8B5CF6', textColor: '#FFFFFF' },
    'founder': { emoji: '🚀', bgColor: '#8B5CF6', textColor: '#FFFFFF' },
    'empreendedor': { emoji: '🚀', bgColor: '#8B5CF6', textColor: '#FFFFFF' },
    'cofounder': { emoji: '🚀', bgColor: '#8B5CF6', textColor: '#FFFFFF' },
    
    // Product
    'product': { emoji: '📦', bgColor: '#10B981', textColor: '#FFFFFF' },
    'pm': { emoji: '📦', bgColor: '#10B981', textColor: '#FFFFFF' },
    'produto': { emoji: '📦', bgColor: '#10B981', textColor: '#FFFFFF' },
    
    // Data
    'data': { emoji: '📊', bgColor: '#06B6D4', textColor: '#FFFFFF' },
    'analyst': { emoji: '📊', bgColor: '#06B6D4', textColor: '#FFFFFF' },
    'analista': { emoji: '📊', bgColor: '#06B6D4', textColor: '#FFFFFF' },
    'scientist': { emoji: '🔬', bgColor: '#06B6D4', textColor: '#FFFFFF' },
    
    // Sales
    'vendas': { emoji: '💼', bgColor: '#EF4444', textColor: '#FFFFFF' },
    'sales': { emoji: '💼', bgColor: '#EF4444', textColor: '#FFFFFF' },
    'comercial': { emoji: '💼', bgColor: '#EF4444', textColor: '#FFFFFF' },
    
    // Investment
    'investidor': { emoji: '💰', bgColor: '#FCD34D', textColor: '#92400E' },
    'investor': { emoji: '💰', bgColor: '#FCD34D', textColor: '#92400E' },
    'angel': { emoji: '💰', bgColor: '#FCD34D', textColor: '#92400E' },
    
    // HR/People
    'rh': { emoji: '👥', bgColor: '#14B8A6', textColor: '#FFFFFF' },
    'people': { emoji: '👥', bgColor: '#14B8A6', textColor: '#FFFFFF' },
    'recursos humanos': { emoji: '👥', bgColor: '#14B8A6', textColor: '#FFFFFF' },
    
    // Default
    'default': { emoji: '👤', bgColor: '#6B7280', textColor: '#FFFFFF' }
};

/**
 * Obtém avatar baseado na profissão/cargo
 */
export const getAvatarByProfession = (role: string): AvatarConfig => {
    if (!role) return PROFESSION_AVATARS.default;
    
    const normalizedRole = role.toLowerCase().trim();
    
    // Busca exata
    if (PROFESSION_AVATARS[normalizedRole]) {
        return PROFESSION_AVATARS[normalizedRole];
    }
    
    // Busca parcial
    for (const [key, avatar] of Object.entries(PROFESSION_AVATARS)) {
        if (key !== 'default' && normalizedRole.includes(key)) {
            return avatar;
        }
    }
    
    return PROFESSION_AVATARS.default;
};

/**
 * Renderiza componente de avatar
 */
export const renderAvatar = (role: string, size: number = 96): string => {
    const avatar = getAvatarByProfession(role);
    return avatar.emoji;
};


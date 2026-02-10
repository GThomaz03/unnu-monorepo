# 🎨 Guia de White Label - Unnu

## 📋 Visão Geral

O Unnu foi desenvolvido com suporte completo a **white label**, permitindo que empresas licenciem a plataforma com sua própria marca, cores e identidade visual.

---

## 🎯 O que é White Label?

White label permite que você:
- ✅ Customize cores da marca
- ✅ Substitua logo e favicon
- ✅ Altere nome da aplicação
- ✅ Personalize textos (futuro)
- ✅ Use domínio próprio
- ✅ Mantenha funcionalidades completas

---

## 🚀 Como Usar

### 1. Mudança Rápida de Cores

#### **Opção A: Via Design System (Recomendado)**

Edite `src/styles/design-system.ts`:

```typescript
export const colors = {
  primary: {
    DEFAULT: '#SUA_COR_PRIMARIA', // Ex: #3B82F6 (azul)
    light: '#SUA_COR_PRIMARIA_CLARA',
    dark: '#SUA_COR_PRIMARIA_ESCURA',
  },
  secondary: {
    DEFAULT: '#SUA_COR_SECUNDARIA', // Ex: #1E40AF
    light: '#SUA_COR_SECUNDARIA_CLARA',
    dark: '#SUA_COR_SECUNDARIA_ESCURA',
  },
  // ... resto das cores
};
```

**Vantagens:**
- ✅ Aplicação automática em toda a app
- ✅ Type-safe
- ✅ Fácil de manter

#### **Opção B: Via Sistema de Temas**

Use o sistema de temas pré-configurado:

```typescript
import { setTheme } from './hooks/useTheme';

// Em qualquer componente
const { setTheme } = useThemeContext();
setTheme('corporate-blue'); // Tema azul corporativo
```

**Temas Disponíveis:**
- `unnu-default` - Tema padrão (Lime + Purple)
- `corporate-blue` - Azul corporativo
- `corporate-green` - Verde corporativo

#### **Opção C: Criar Tema Customizado**

```typescript
import { createCustomTheme, applyTheme } from './styles/themes';

const meuTema = createCustomTheme(
  'minha-empresa',
  'Minha Empresa',
  '#3B82F6', // Primary
  '#1E40AF', // Secondary
  {
    name: 'Minha Empresa',
    logo: '/logo-minha-empresa.svg',
    favicon: '/favicon-minha-empresa.ico',
  }
);

applyTheme(meuTema);
```

### 2. Customizar Branding

#### **Logo**

1. Adicione seu logo em `public/logo.svg` (ou PNG)
2. Atualize o tema:

```typescript
branding: {
  logo: '/logo-minha-empresa.svg',
}
```

#### **Favicon**

1. Gere favicons em múltiplos tamanhos (16x16, 32x32, 192x192, 512x512)
2. Coloque em `public/`
3. Atualize `public/manifest.json`:

```json
{
  "icons": [
    {
      "src": "/favicon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

#### **Nome da Aplicação**

1. Atualize `public/manifest.json`:

```json
{
  "name": "Nome da Sua Empresa",
  "short_name": "SuaEmpresa"
}
```

2. Atualize `index.html`:

```html
<title>Nome da Sua Empresa</title>
```

### 3. Configuração via Variáveis de Ambiente

Crie arquivo `.env`:

```env
# Tema inicial
VITE_THEME_ID=corporate-blue

# Branding
VITE_APP_NAME=Minha Empresa
VITE_APP_LOGO=/logo-minha-empresa.svg
```

---

## 🎨 Sistema de Temas

### Estrutura de Tema

```typescript
interface Theme {
  id: string;                    // ID único do tema
  name: string;                  // Nome do tema
  colors: {
    primary: { DEFAULT, light, dark };
    secondary: { DEFAULT, light, dark };
    // ... outras cores
  };
  branding: {
    logo?: string;              // Caminho do logo
    name: string;               // Nome da marca
    favicon?: string;           // Caminho do favicon
  };
  customizations?: {
    borderRadius?: {...};       // Customizações opcionais
    fontFamily?: {...};         // Fontes customizadas
  };
}
```

### Adicionar Novo Tema

1. Edite `src/styles/themes.ts`:

```typescript
export const themes: Record<string, Theme> = {
  // ... temas existentes
  
  'meu-tema': {
    id: 'meu-tema',
    name: 'Meu Tema',
    colors: {
      primary: {
        DEFAULT: '#SUA_COR',
        light: '#COR_CLARA',
        dark: '#COR_ESCURA',
      },
      // ... resto
    },
    branding: {
      name: 'Minha Empresa',
      logo: '/logo.svg',
    },
  },
};
```

2. Use o tema:

```typescript
const { setTheme } = useThemeContext();
setTheme('meu-tema');
```

---

## 🔧 Implementação Técnica

### Como Funciona

1. **CSS Variables**: Cores são aplicadas como CSS variables no `:root`
2. **Tailwind Config**: Cores são injetadas no Tailwind via config
3. **Theme Provider**: React Context gerencia tema atual
4. **LocalStorage**: Tema é persistido localmente

### Fluxo de Aplicação

```
1. Tema é definido (via código ou env)
2. applyTheme() atualiza CSS variables
3. Tailwind usa as variáveis
4. Componentes re-renderizam com novas cores
5. Tema é salvo no localStorage
```

### CSS Variables

As seguintes variáveis são criadas:

```css
:root {
  --color-primary: #C9E567;
  --color-primary-light: #DDEFA0;
  --color-primary-dark: #B5DB2E;
  --color-secondary: #503A88;
  --color-secondary-light: #6046A3;
  --color-secondary-dark: #402E6D;
  --brand-logo: url('/logo.svg');
}
```

---

## 📝 Exemplos Práticos

### Exemplo 1: Mudança Rápida para Azul

```typescript
// src/styles/themes.ts
export const themes = {
  // ... existentes
  'azul-corporativo': {
    id: 'azul-corporativo',
    name: 'Azul Corporativo',
    colors: {
      primary: {
        DEFAULT: '#3B82F6',
        light: '#93C5FD',
        dark: '#2563EB',
      },
      secondary: {
        DEFAULT: '#1E40AF',
        light: '#3B82F6',
        dark: '#1E3A8A',
      },
      // ... resto igual ao default
    },
    branding: {
      name: 'Empresa Azul',
    },
  },
};
```

### Exemplo 2: Tema Dinâmico por Cliente

```typescript
// Em um componente de configuração
const { setTheme } = useThemeContext();

const handleClientChange = (clientId: string) => {
  // Buscar tema do cliente (de API ou config)
  const clientTheme = getClientTheme(clientId);
  setTheme(clientTheme.id);
};
```

### Exemplo 3: Múltiplos Temas na Mesma Instalação

```typescript
// Permitir usuário escolher tema
const ThemeSelector = () => {
  const { availableThemes, themeId, setTheme } = useThemeContext();
  
  return (
    <select value={themeId} onChange={(e) => setTheme(e.target.value)}>
      {availableThemes.map(theme => (
        <option key={theme.id} value={theme.id}>
          {theme.name}
        </option>
      ))}
    </select>
  );
};
```

---

## 🎯 Boas Práticas

### 1. **Contraste**
- ✅ Garantir contraste mínimo 4.5:1 (WCAG AA)
- ✅ Testar cores em diferentes backgrounds
- ✅ Usar ferramentas de contraste (WebAIM)

### 2. **Cores Semânticas**
- ✅ Manter cores de sucesso/erro/warning consistentes
- ✅ Não alterar cores que indicam estado (ex: vermelho para erro)

### 3. **Branding**
- ✅ Logo deve ter versão clara e escura
- ✅ Favicon em múltiplos tamanhos
- ✅ Manter proporção do logo

### 4. **Performance**
- ✅ Preferir SVG para logos
- ✅ Otimizar imagens (WebP quando possível)
- ✅ Lazy load de assets de branding

---

## 🐛 Troubleshooting

### Cores não estão mudando?

1. Verifique se `applyTheme()` foi chamado
2. Verifique se CSS variables estão sendo aplicadas (DevTools)
3. Limpe cache do navegador
4. Verifique se Tailwind está usando as variáveis

### Logo não aparece?

1. Verifique caminho do arquivo
2. Verifique se arquivo existe em `public/`
3. Verifique formato (SVG recomendado)
4. Verifique CORS se hospedado externamente

### Tema não persiste?

1. Verifique se localStorage está habilitado
2. Verifique se `saveTheme()` está sendo chamado
3. Verifique se `initializeTheme()` está sendo chamado no startup

---

## 📚 Referências

- `src/styles/themes.ts` - Definição de temas
- `src/hooks/useTheme.ts` - Hook de tema
- `src/components/ThemeProvider.tsx` - Provider de tema
- `src/styles/design-system.ts` - Design system base

---

## 🚀 Próximos Passos

### Melhorias Futuras

- [ ] Editor visual de temas (UI)
- [ ] Preview de tema em tempo real
- [ ] Geração automática de variações de cor
- [ ] Suporte a gradientes
- [ ] Temas dark/light mode
- [ ] Customização de fontes
- [ ] Customização de espaçamentos

---

**Última atualização:** 2026-02-08


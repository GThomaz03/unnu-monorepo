# 🚀 Guia de Migração - Estrutura Antiga → Nova

## 📋 O que mudou?

### Estrutura de Diretórios

**ANTES:**
```
unnu-unificado/
├── components/
├── views/
├── services/
├── types.ts
└── App.tsx
```

**AGORA:**
```
unnu-unificado/
├── src/
│   ├── components/
│   │   ├── ui/          # Componentes reutilizáveis
│   │   └── layout/      # Layouts
│   ├── features/        # Organizados por domínio
│   │   ├── auth/
│   │   ├── attendee/
│   │   └── organizer/
│   ├── hooks/           # Hooks globais
│   ├── services/        # API, Storage, PWA
│   ├── utils/           # Utilitários
│   ├── constants/       # Constantes
│   ├── types/           # Types centralizados
│   └── main.tsx         # Entry point
├── public/              # Assets públicos
│   ├── manifest.json    # PWA manifest
│   └── service-worker.js
└── index.html
```

## 🔄 Como usar a nova estrutura

### 1. Imports com path aliases

**ANTES:**
```typescript
import { Event } from '../../../types';
import { Button } from '../../../components/Common';
```

**AGORA:**
```typescript
import { Event } from '@types';
import { Button } from '@components/ui/Button';
```

### 2. Hooks customizados

**ANTES:**
```typescript
// Lógica dentro do componente
const handleLogin = (role) => {
  setRole(role);
  if (role === 'organizer') {
    setView('organizer_dashboard');
  }
};
```

**AGORA:**
```typescript
// Hook reutilizável
import { useAuth } from '@hooks/useAuth';

const { login, isAuthenticated } = useAuth({...});
```

### 3. Serviços

**ANTES:**
```typescript
// Mock direto no componente
const events = MOCK_EVENTS;
```

**AGORA:**
```typescript
// Serviço com abstração para API futura
import { eventsApi } from '@services/api/client';
const events = await eventsApi.getAll();
```

### 4. Constantes

**ANTES:**
```typescript
// Hardcoded
setView('organizer_dashboard');
```

**AGORA:**
```typescript
// Constantes tipadas
import { ROUTES } from '@constants/routes';
setView(ROUTES.ORGANIZER.DASHBOARD);
```

### 5. Utilities

**ANTES:**
```typescript
// Lógica inline
const formatted = `R$ ${value.toFixed(2)}`;
```

**AGORA:**
```typescript
// Função reutilizável
import { formatCurrency } from '@utils/format';
const formatted = formatCurrency(value);
```

## 📦 Componentes Organizados

### Componentes UI (Reutilizáveis)

Mova para `src/components/ui/`:
- Button
- Input
- Card
- Badge
- Header
- Modal
- etc.

### Componentes de Layout

Mova para `src/components/layout/`:
- AppLayout
- Navigation
- Sidebar
- etc.

### Componentes de Features

Mova para `src/features/[feature]/components/`:
- `src/features/attendee/components/EventCard.tsx`
- `src/features/organizer/components/DashboardWidget.tsx`

## 🎯 Próximos Passos

### 1. Migrar componentes existentes

```bash
# Os componentes já estão em views/
# Agora organize-os por feature:
views/attendee/* → src/features/attendee/components/
views/organizer/* → src/features/organizer/components/
```

### 2. Atualizar imports

Use find & replace para atualizar imports:
```
../types → @types
../components/Common → @components/ui/[Component]
../services/mockData → @services/api/mockData
```

### 3. Implementar hooks

Extraia lógica repetida para hooks:
- `useAuth` - Autenticação
- `useFavorites` - Favoritos
- `useNavigation` - Navegação
- `useEvents` - Eventos

### 4. PWA Setup

O PWA já está configurado! Apenas:
1. Gere os ícones em `public/icons/`
2. Teste em modo produção: `npm run build && npm run preview`
3. Instale o app no dispositivo

## 🔍 Estrutura de um Feature Module

```typescript
src/features/attendee/
├── components/
│   ├── EventCard.tsx
│   ├── EventList.tsx
│   └── EventFilters.tsx
├── hooks/
│   ├── useEvents.ts
│   └── useEventFilters.ts
├── utils/
│   └── eventHelpers.ts
├── types.ts (types específicos)
└── index.ts (barrel export)
```

## 🛠️ Tools e Commands

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Type check
npm run type-check
```

## ⚠️ Atenção

1. **Não delete** os arquivos antigos até confirmar que tudo funciona
2. **Teste cada migração** gradualmente
3. **Mantenha** commits pequenos e descritivos
4. **Documente** decisões importantes

## 🎓 Recursos

- [React Hooks](https://react.dev/reference/react)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [PWA](https://web.dev/progressive-web-apps/)
- [Tailwind CSS](https://tailwindcss.com/)

---

Qualquer dúvida, consulte o `BEST_PRACTICES.md` ou o `README.md`! 🚀


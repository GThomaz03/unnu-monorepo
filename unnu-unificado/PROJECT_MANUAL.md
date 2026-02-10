# 📘 Manual Completo do Projeto Unnu

**Versão:** 1.0.0  
**Última Atualização:** 2026-02-08  
**Status:** Desenvolvimento Ativo

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Sobre o Negócio](#sobre-o-negócio)
3. [Arquitetura Técnica](#arquitetura-técnica)
4. [Estrutura do Projeto](#estrutura-do-projeto)
5. [Design System](#design-system)
6. [Regras e Convenções](#regras-e-convenções)
7. [Fluxos de Usuário](#fluxos-de-usuário)
8. [White Label](#white-label)
9. [Desenvolvimento](#desenvolvimento)
10. [Deploy e Produção](#deploy-e-produção)
11. [FAQ](#faq)

---

## 🎯 Visão Geral

### O que é o Unnu?

**Unnu** é uma plataforma PWA (Progressive Web App) completa para descoberta de eventos, compra de ingressos e networking. O aplicativo serve dois públicos principais:

- **Participantes (Attendees)**: Descobrem eventos, compram ingressos, fazem networking
- **Organizadores (Organizers)**: Criam e gerenciam eventos, vendem ingressos, analisam performance

### Objetivo do Projeto

Criar uma plataforma escalável, moderna e fácil de usar que conecte organizadores de eventos (palestrantes, coaches, mentores) com participantes interessados, oferecendo uma experiência completa desde a descoberta até o pós-evento.

### Tecnologias Principais

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **PWA**: Service Worker + Manifest

---

## 💼 Sobre o Negócio

### Modelo de Negócio

#### Monetização (A Definir)

**Opções em Consideração:**

1. **Taxa por Transação**
   - Percentual sobre cada venda de ingresso (ex: 10%)
   - Vantagem: Alinhado com sucesso do organizador
   - Desvantagem: Receita variável

2. **Taxa Fixa Mensal**
   - Assinatura mensal por organizador
   - Vantagem: Receita previsível
   - Desvantagem: Pode ser barreira para pequenos organizadores

3. **Modelo Freemium**
   - Plano gratuito com limitações
   - Planos premium com features avançadas
   - Vantagem: Baixa barreira de entrada
   - Desvantagem: Complexidade de gestão

**Decisão Pendente:** Definir modelo final e valores

#### Público-Alvo

**Organizadores:**
- Palestrantes de consórcio
- Coaches e mentores
- Organizadores de workshops
- Criadores de conteúdo
- Pequenas e médias empresas

**Participantes:**
- Profissionais buscando networking
- Estudantes
- Empreendedores
- Pessoas interessadas em desenvolvimento pessoal

### Proposta de Valor

**Para Organizadores:**
- Plataforma completa de gestão de eventos
- Ferramentas de marketing e vendas
- Analytics e relatórios
- Sistema de check-in
- Gestão de ingressos e lotes

**Para Participantes:**
- Descoberta inteligente de eventos (IA)
- Compra fácil e segura de ingressos
- Networking por evento
- Gestão de ingressos digital
- Materiais exclusivos pós-evento
- Suporte a eventos presenciais, online e híbridos
- Acesso a eventos privados (com senha ou convite)

### Tipos de Eventos Suportados

O Unnu suporta três tipos principais de eventos:

1. **Presencial**
   - Eventos físicos em locais específicos
   - Requer endereço completo
   - Suporte a check-in presencial via QR Code
   - Informações de acesso físico

2. **Online**
   - Eventos totalmente virtuais
   - Requer plataforma (Zoom, Google Meet, Teams, etc.)
   - Link de acesso e instruções
   - Sem necessidade de local físico

3. **Híbrido**
   - Combinação de presencial + online
   - Requer tanto endereço quanto link online
   - Participantes escolhem formato
   - Ingressos diferenciados por formato

### Visibilidade de Eventos

**Público:**
- Qualquer pessoa pode visualizar e comprar
- Aparece em buscas e recomendações
- Sem restrições de acesso

**Privado:**
- Acesso restrito
- Opções de controle:
  - Senha de acesso (opcional)
  - Lista de convidados (emails/telefones autorizados)
- Não aparece em buscas públicas
- Apenas pessoas autorizadas podem visualizar e comprar

### Sistema de Notificações

#### Notificações Padrões da unnu
- Geradas automaticamente baseadas no cronograma do evento
- Uma notificação 5 minutos antes de cada atividade
- Não podem ser editadas ou excluídas pelo organizador
- Identificadas com badge "Automáticas"

#### Notificações Manuais
- Criadas pelo organizador
- Vinculadas a um tipo de ingresso específico
- Regras de negócio:
  - **Fora da última semana**: Máximo 1 notificação a cada 3 dias por tipo de ingresso
  - **Na última semana** (7 dias antes do evento): Máximo 1 por dia durante 7 dias por tipo de ingresso
- Validação automática ao criar/editar
- Podem ser editadas e excluídas

### White Label

O projeto foi desenvolvido pensando em **white label**, permitindo que empresas licenciem a plataforma com sua própria marca.

**Características:**
- Sistema de temas customizáveis
- Cores facilmente alteráveis
- Logo e branding configuráveis
- Domínio próprio
- Personalização de textos

---

## 🏗️ Arquitetura Técnica

### Stack Tecnológico

```
Frontend:
├── React 19.2.3
├── TypeScript 5.8.2
├── Vite 6.2.0
├── Tailwind CSS (CDN)
├── Lucide React (Icons)
└── Recharts (Gráficos)

PWA:
├── Service Worker
├── Manifest.json
└── Offline Support

Futuro Backend:
├── API REST ou GraphQL
├── Autenticação (JWT/OAuth)
├── Banco de Dados (PostgreSQL/MongoDB)
└── Storage (S3/Cloudinary)
```

### Arquitetura de Pastas

```
unnu-unificado/
├── public/              # Assets públicos e PWA
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── ui/         # UI primitivos (Button, Input, etc)
│   │   └── layout/     # Layouts (AppLayout, Navigation)
│   ├── features/       # Features por domínio
│   │   ├── auth/       # Autenticação
│   │   ├── attendee/   # Módulo participante
│   │   └── organizer/  # Módulo organizador
│   ├── hooks/          # Custom hooks globais
│   ├── services/       # Camada de serviços
│   │   ├── api/        # Cliente API
│   │   ├── storage/    # LocalStorage/SessionStorage
│   │   └── pwa/        # PWA utilities
│   ├── utils/          # Funções utilitárias
│   ├── constants/      # Constantes e configurações
│   ├── types/          # TypeScript types
│   ├── styles/         # Design system e estilos
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Entry point
├── views/              # Views organizadas (legado - migrar)
├── components/         # Componentes (legado - migrar)
└── services/           # Serviços (legado - migrar)
```

### Padrões Arquiteturais

#### 1. **Feature-Based Structure**
Cada feature é auto-contida com seus próprios componentes, hooks e utils.

```
features/attendee/
├── components/
│   ├── HomeView.tsx
│   ├── EventView.tsx
│   └── ...
├── hooks/
│   ├── useEvents.ts
│   └── useFavorites.ts
└── index.ts (barrel export)
```

#### 2. **Separation of Concerns**
- **Components**: Apenas apresentação
- **Hooks**: Lógica reutilizável
- **Services**: Comunicação externa (API, Storage)
- **Utils**: Funções puras

#### 3. **Type Safety**
- TypeScript em 100% do código
- Types centralizados em `src/types/`
- Interfaces bem definidas
- Sem `any` types

#### 4. **State Management**
- Estado local com `useState` quando possível
- Hooks customizados para lógica complexa
- Context API para estado global (quando necessário)
- Futuro: Considerar Zustand ou Redux se necessário

---

## 📁 Estrutura do Projeto

### Componentes Principais

#### **UI Components** (`src/components/ui/`)
Componentes primitivos reutilizáveis:
- `Button` - Botões com variantes (primary, secondary, outline, ghost)
- `Input` - Inputs de texto com label e ícone opcional
- `Card` - Containers com sombra e borda
- `Badge` - Badges para tags e status
- `Header` - Cabeçalho com título e ações

#### **Layout Components** (`src/components/layout/`)
- `AppLayout` - Layout principal com navegação
- Navegação adaptativa por role (attendee/organizer)

#### **Feature Components**
Organizados por domínio em `src/features/`

### Hooks Customizados

#### **Globais** (`src/hooks/`)
- `useAuth` - Autenticação e gerenciamento de roles
- `useFavorites` - Gerenciamento de favoritos
- `useNavigation` - Navegação entre telas

#### **Por Feature**
Hooks específicos em `src/features/[feature]/hooks/`

### Services

#### **API Service** (`src/services/api/`)
Cliente HTTP abstrato preparado para integração com backend:
- `eventsApi` - CRUD de eventos
- `ticketsApi` - Gestão de ingressos
- `authApi` - Autenticação
- `networkingApi` - Networking

#### **Storage Service** (`src/services/storage/`)
- `storage` - LocalStorage type-safe
- `sessionStore` - SessionStorage type-safe
- `STORAGE_KEYS` - Constantes de chaves

#### **PWA Service** (`src/services/pwa/`)
- `registerServiceWorker` - Registro do SW
- `requestNotificationPermission` - Permissões
- `isPWA` - Detecção de PWA
- `showInstallPrompt` - Prompt de instalação

### Types

Todos os types estão centralizados em `src/types/index.ts`:
- `Role` - Tipos de usuário (guest, attendee, organizer)
- `ViewState` - Estados de navegação
- `Event` - Modelo de evento
- `Ticket` - Modelo de ingresso
- Interfaces relacionadas

---

## 🎨 Design System

### Cores

#### **Paleta Principal**

```typescript
primary: {
  DEFAULT: '#C9E567', // Base Lime
  light: '#DDEFA0',   // Light Lime
  dark: '#B5DB2E',    // Rich Lime
}

secondary: {
  DEFAULT: '#503A88', // Deep Purple
  light: '#6046A3',   // Light Purple
  dark: '#402E6D',    // Dark Purple
}
```

#### **Cores Semânticas**

- `success`: Verde (#10b981)
- `warning`: Laranja (#f59e0b)
- `error`: Vermelho (#ef4444)
- `info`: Azul (#3b82f6)

#### **Grays**

Escala completa de cinzas (50-900) para textos e backgrounds.

### Tipografia

**Fonte:** Inter (Google Fonts)

**Escala:**
- `xs`: 12px
- `sm`: 14px
- `base`: 16px
- `lg`: 18px
- `xl`: 20px
- `2xl`: 24px
- `3xl`: 30px
- `4xl`: 36px

**Pesos:** 300, 400, 500, 600, 700, 800, 900

### Espaçamento

Sistema baseado em 4px:
- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px
- `6`: 24px
- `8`: 32px
- `12`: 48px

### Border Radius

- `rounded-lg`: 8px (cards pequenos)
- `rounded-xl`: 12px (cards médios, inputs)
- `rounded-2xl`: 16px (cards grandes)
- `rounded-full`: 9999px (botões circulares)

### Sombras

- `shadow-sm`: Sombra pequena
- `shadow`: Padrão
- `shadow-md`: Média
- `shadow-lg`: Grande
- `shadow-xl`: Extra grande

### Breakpoints

- `xs`: 320px (iPhone SE)
- `sm`: 375px (iPhone 12/13/14)
- `md`: 414px (iPhone 14 Pro Max)
- `lg`: 428px (iPhone 14 Plus)
- `tablet`: 768px
- `desktop`: 1024px
- `wide`: 1280px

### Design Tokens

Todos os tokens estão em `src/styles/design-system.ts` e devem ser usados consistentemente.

---

## 📐 Regras e Convenções

### Nomenclatura

#### **Arquivos**
- **Componentes**: PascalCase (`EventCard.tsx`)
- **Hooks**: camelCase com prefixo `use` (`useAuth.ts`)
- **Utils**: camelCase (`formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS`)
- **Types**: PascalCase (`Event`, `User`)

#### **Variáveis e Funções**
- **camelCase** para variáveis e funções
- **PascalCase** para componentes e classes
- **UPPER_SNAKE_CASE** para constantes

### Código

#### **TypeScript**
- ✅ Sempre tipar props e retornos
- ✅ Usar `interface` para objetos extensíveis
- ✅ Usar `type` para unions e primitivos
- ❌ Nunca usar `any` (usar `unknown` se necessário)

#### **React**
- ✅ Componentes funcionais
- ✅ Hooks customizados para lógica reutilizável
- ✅ Props tipadas com interfaces
- ✅ Memoização quando necessário (`useMemo`, `useCallback`)

#### **Styling**
- ✅ Mobile-first approach
- ✅ Usar classes Tailwind configuradas
- ✅ Evitar valores arbitrários quando possível
- ✅ Usar design tokens do design system

#### **Performance**
- ✅ Lazy loading para componentes grandes
- ✅ Code splitting por rota
- ✅ Otimizar imagens (lazy, WebP)
- ✅ Animações a 60fps

### Git

#### **Commits**
Formato: `tipo(escopo): descrição`

Tipos:
- `feat`: Nova feature
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Tarefas de manutenção

Exemplo: `feat(auth): adiciona login com Google`

#### **Branches**
- `main`: Produção
- `develop`: Desenvolvimento
- `feature/nome`: Nova feature
- `fix/nome`: Correção de bug
- `hotfix/nome`: Correção urgente

### Acessibilidade

#### **WCAG AA Compliance**
- Contraste mínimo 4.5:1 para texto normal
- Contraste mínimo 3:1 para texto grande
- Touch targets mínimos 44x44px
- Navegação por teclado
- Labels descritivos (`aria-label`)

---

## 🔄 Fluxos de Usuário

### Participante (Attendee)

#### **1. Descoberta de Eventos**
```
Splash → Home → Busca IA → Resultados → Detalhes do Evento
```

#### **2. Compra de Ingresso**
```
Detalhes → Seleção de Ingresso → Checkout → Pagamento → Sucesso → Carteira
```

#### **3. Networking**
```
Home → Networking → Seleção de Evento → Setup Perfil → Discovery → Matches → Chat
```

#### **4. Gestão de Ingressos**
```
Carteira → Lista de Ingressos → Detalhes → QR Code → Check-in
```

### Organizador

#### **1. Criação de Evento**
```
Dashboard → Eventos → Criar → Modo (Guiado/Manual) → Wizard → Rascunho → Publicação
```

**Passos da Criação Manual (7 etapas):**
1. **Informações Básicas**: Imagem, título, tags, público-alvo
2. **Data e Horário**: Suporte a eventos multi-dias com configuração por dia
3. **Tipo e Visibilidade**: Presencial/Online/Híbrido, Público/Privado
4. **Cronograma**: Atividades do evento (opcional)
5. **Materiais**: Pré e pós-evento (PDFs, vídeos, links)
6. **Lotes e Ingressos**: Criação de lotes com data de virada programável
7. **Canais de Suporte**: WhatsApp, Email, Horários
8. **Agendamento**: Data de publicação do evento
9. **Revisão Final**: Checklist de validação

#### **2. Gestão de Evento**
```
Eventos → Selecionar → Detalhes → Editar/Notificações/Cupons
```

**Central de Notificações:**
- Visualização de notificações padrões da unnu (automáticas, baseadas no cronograma)
- Criação e gestão de notificações manuais
- Seleção de tipo de ingresso para cada notificação
- Validação automática de regras de frequência:
  - Fora da última semana: 1 a cada 3 dias por tipo de ingresso
  - Na última semana: 1 por dia durante 7 dias por tipo de ingresso
- Edição e exclusão de notificações manuais

**Gestão de Lotes:**
- Primeiro lote sempre usa a data de publicação do evento
- Lotes adicionais podem ter data de virada programada (opcional)
- Controle de disponibilidade e preços por lote

**Central de Notificações:**
- Visualização de notificações padrões da unnu (automáticas)
- Criação e gestão de notificações manuais
- Seleção de tipo de ingresso para notificações
- Validação automática de regras de frequência
- Edição e exclusão de notificações manuais

**Gestão de Lotes:**
- Primeiro lote usa data de publicação do evento
- Lotes adicionais podem ter data de virada programada
- Controle de disponibilidade por lote

#### **3. Check-in**
```
Scanner → Selecionar Evento → Lista de Participantes → QR Code Scan → Check-in
```

#### **4. Analytics**
```
Dashboard → Filtros → Gráficos → Breakdown → Exportar
```

---

## 🎨 White Label

### Sistema de Temas

O projeto foi desenvolvido para suportar white label através de um sistema de temas customizáveis.

#### **Configuração de Tema**

Temas são definidos em `src/styles/themes.ts`:

```typescript
interface Theme {
  colors: {
    primary: string;
    secondary: string;
    // ...
  };
  branding: {
    logo: string;
    name: string;
    favicon: string;
  };
  customizations: {
    // Personalizações específicas
  };
}
```

#### **Como Alterar Cores**

1. **Via Design System** (Recomendado)
   - Editar `src/styles/design-system.ts`
   - Atualizar valores de `colors`
   - Aplicar automaticamente em toda a aplicação

2. **Via Tailwind Config**
   - Editar `tailwind.config.js` (se criado)
   - Atualizar `theme.extend.colors`
   - Rebuild necessário

3. **Via CSS Variables** (Futuro)
   - Implementar CSS custom properties
   - Permitir mudança em runtime
   - Ideal para white label dinâmico

#### **Personalização de Branding**

- **Logo**: Substituir em `public/logo.svg` ou via config
- **Nome**: Variável de ambiente ou config
- **Favicon**: Substituir em `public/favicon.ico`
- **Manifest**: Atualizar `public/manifest.json`

#### **Textos Customizáveis**

Textos devem ser externalizados para arquivos de i18n (futuro) ou constants:
- `src/constants/texts.ts` - Textos padrão
- Permitir override por tema

#### **Como Usar**

Consulte o **`WHITE_LABEL_GUIDE.md`** para instruções detalhadas sobre:
- Mudança rápida de cores
- Criação de temas customizados
- Personalização de branding
- Exemplos práticos
- Troubleshooting

---

## 💻 Desenvolvimento

### Setup Inicial

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Verificar tipos
npm run type-check
```

### Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento (porta 3000)
- `npm run build` - Build para produção
- `npm run preview` - Preview do build
- `npm run type-check` - Verificação de tipos TypeScript

### Variáveis de Ambiente

Criar arquivo `.env`:

```env
# API
VITE_API_URL=http://localhost:4000/api

# Gemini AI
GEMINI_API_KEY=your_key_here

# Features
VITE_ENABLE_NETWORKING=true
VITE_ENABLE_PAYMENTS=true
```

### Estrutura de Desenvolvimento

1. **Criar Feature**
   - Criar pasta em `src/features/[feature]/`
   - Adicionar componentes, hooks, utils
   - Exportar via `index.ts`

2. **Adicionar Componente UI**
   - Criar em `src/components/ui/`
   - Documentar props e uso
   - Adicionar ao design system se necessário

3. **Adicionar Hook**
   - Criar em `src/hooks/` (global) ou `src/features/[feature]/hooks/`
   - Tipar adequadamente
   - Documentar retorno

4. **Adicionar Service**
   - Criar em `src/services/[service]/`
   - Abstrair lógica de API/Storage
   - Tratar erros adequadamente

### Testes (Futuro)

```bash
# Testes unitários
npm run test

# Testes E2E
npm run test:e2e

# Coverage
npm run test:coverage
```

---

## 🚀 Deploy e Produção

### Build de Produção

```bash
npm run build
```

Output em `dist/`:
- HTML otimizado
- JavaScript minificado e code-split
- CSS otimizado
- Assets otimizados
- Service Worker
- Manifest.json

### Requisitos de Produção

#### **PWA**
- HTTPS obrigatório
- Service Worker registrado
- Manifest válido
- Ícones em múltiplos tamanhos

#### **Performance**
- Lighthouse score > 90
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Bundle size otimizado

#### **SEO** (Web)
- Meta tags completas
- Open Graph tags
- Twitter Cards
- Sitemap.xml
- robots.txt

### Hosting

**Opções Recomendadas:**
- **Vercel** - Ideal para React/Vite
- **Netlify** - Bom suporte a PWA
- **Cloudflare Pages** - Performance global
- **AWS S3 + CloudFront** - Controle total

### CI/CD (Futuro)

```yaml
# .github/workflows/deploy.yml
- Build
- Testes
- Deploy automático
- Notificações
```

---

## ❓ FAQ

### Geral

**Q: O que é o Unnu?**  
A: Plataforma PWA para descoberta de eventos, compra de ingressos e networking.

**Q: Qual a diferença entre participante e organizador?**  
A: Participantes descobrem e compram ingressos. Organizadores criam e gerenciam eventos.

**Q: O app funciona offline?**  
A: Sim, como PWA, funciona parcialmente offline com cache de assets e dados.

### Técnico

**Q: Por que React 19?**  
A: Versão mais recente com melhorias de performance e novas features.

**Q: Por que TypeScript?**  
A: Type safety, melhor DX, menos bugs, melhor refatoração.

**Q: Por que Vite?**  
A: Build tool moderna, rápida, com HMR excelente.

**Q: Como adicionar uma nova tela?**  
A: 
1. Criar componente em `src/features/[feature]/components/`
2. Adicionar `ViewState` em `src/types/index.ts`
3. Adicionar rota em `App.tsx`
4. Adicionar navegação se necessário

**Q: Como mudar cores do tema?**  
A: Editar `src/styles/design-system.ts` ou usar sistema de temas (white label).

**Q: Onde ficam os dados mockados?**  
A: `services/mockData.ts` (temporário, será substituído por API real).

**Q: Quais tipos de eventos são suportados?**  
A: Presencial, Online e Híbrido. Cada tipo tem campos específicos (local físico, link online, etc.).

**Q: Como funcionam eventos privados?**  
A: Eventos privados podem ter senha de acesso e/ou lista de convidados. Apenas pessoas autorizadas podem visualizar e comprar.

**Q: Como funcionam as notificações?**  
A: Há dois tipos: (1) Notificações padrões da unnu (automáticas, baseadas no cronograma) e (2) Notificações manuais (criadas pelo organizador, com regras de frequência).

**Q: Quais são as regras de notificações manuais?**  
A: Fora da última semana: 1 a cada 3 dias por tipo de ingresso. Na última semana: 1 por dia durante 7 dias por tipo de ingresso.

### Negócio

**Q: Como funciona a monetização?**  
A: A definir. Opções: taxa por transação, assinatura mensal, ou freemium.

**Q: Quais são os limites?**  
A: A definir. Depende do modelo de monetização escolhido.

**Q: Como funciona white label?**  
A: Sistema de temas permite customização de cores, logo e branding.

**Q: Quem pode usar a plataforma?**  
A: Qualquer pessoa pode se registrar como participante. Organizadores podem criar eventos após registro.

### Design

**Q: Posso mudar as cores?**  
A: Sim, através do design system ou sistema de temas.

**Q: Como adicionar uma nova cor?**  
A: Adicionar em `src/styles/design-system.ts` e usar via Tailwind.

**Q: Qual a paleta de cores padrão?**  
A: Primary (Lime #C9E567) e Secondary (Purple #503A88).

### Desenvolvimento

**Q: Como contribuir?**  
A: 
1. Fork o projeto
2. Criar branch (`feature/nome`)
3. Fazer alterações
4. Commit seguindo convenções
5. Push e abrir PR

**Q: Onde reportar bugs?**  
A: Criar issue no repositório com:
- Descrição clara
- Passos para reproduzir
- Screenshots (se aplicável)
- Ambiente (browser, OS, versão)

**Q: Como adicionar uma nova feature?**  
A: 
1. Discutir em issue primeiro
2. Criar branch `feature/nome`
3. Implementar seguindo padrões
4. Adicionar testes
5. Documentar
6. Abrir PR

---

## 📚 Documentação Relacionada

- `README.md` - Visão geral e quick start
- `ROADMAP.md` - Roadmap completo do projeto
- `BEST_PRACTICES.md` - Guia de boas práticas
- `STYLE_ISSUES.md` - Problemas de estilo identificados
- `MIGRATION_GUIDE.md` - Guia de migração
- `PROJECT_STRUCTURE.md` - Estrutura detalhada
- `WHITE_LABEL_GUIDE.md` - **Guia completo de white label e customização de temas**

---

## 🔄 Atualizações

Este documento é um **documento vivo** e será atualizado regularmente conforme o projeto evolui.

**Versões:**
- `1.0.1` (2026-02-08) - Adicionado: Tipos de eventos, visibilidade, sistema de notificações, dados mockados expandidos
- `1.0.0` (2026-02-08) - Versão inicial

**Próxima Revisão:** 2026-02-15

### Changelog

#### v1.0.1 (2026-02-08)
- ✅ Adicionado suporte a eventos presencial, online e híbrido
- ✅ Implementado sistema de visibilidade (público/privado)
- ✅ Criada Central de Notificações com regras de negócio
- ✅ Adicionado campo de data de virada de lote
- ✅ Expandidos dados mockados:
  - 10 eventos (presencial, online, híbrido, privado, rascunho)
  - 7 ingressos de diferentes eventos
  - 10 perfis de networking com imagens
  - 5 conversas ativas
  - Matches (likes/passes)
  - 6 faturas
  - 4 cupons de exemplo
- ✅ Documentação atualizada com novas funcionalidades

---

## 👥 Contato e Suporte

**Equipe de Desenvolvimento:** [A definir]  
**Email:** [A definir]  
**Repositório:** [A definir]

---

**Este manual deve ser a primeira referência para qualquer dúvida sobre o projeto Unnu.**


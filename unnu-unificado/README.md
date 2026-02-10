// ============================================
// README - Documentação do projeto
// ============================================

# 🎫 Unnu - Plataforma de Eventos

Plataforma PWA completa para descobrir eventos, comprar ingressos e fazer networking.

## 📋 Índice

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Tecnologias](#tecnologias)
- [Como Rodar](#como-rodar)
- [Scripts Disponíveis](#scripts-disponíveis)
- [PWA](#pwa)
- [Contribuindo](#contribuindo)

## 🎯 Sobre

O Unnu é uma plataforma que conecta participantes e organizadores de eventos, oferecendo:

- **Para Participantes**: Descoberta de eventos com IA, compra de ingressos, networking
- **Para Organizadores**: Gestão completa de eventos, check-in, relatórios financeiros

## ✨ Funcionalidades

### Participante (Attendee)
- 🔍 Busca inteligente de eventos com IA
- 🎟️ Compra e gerenciamento de ingressos
- 💳 Múltiplas formas de pagamento
- 🤝 Sistema de networking por evento
- 📱 QR Code para check-in
- ⭐ Favoritos e recomendações personalizadas

### Organizador
- 📊 Dashboard com métricas em tempo real
- 📝 Criação de eventos (modo manual ou guiado)
- 💰 Gestão financeira completa
- 🎫 Sistema de cupons e descontos
- ✅ Check-in via scanner QR Code
- 📧 Envio de notificações programadas
- 👥 Gestão de equipe

## 📁 Estrutura do Projeto

```
unnu-unificado/
├── public/                  # Arquivos públicos
│   ├── manifest.json       # PWA manifest
│   ├── service-worker.js   # Service Worker
│   └── icons/              # Ícones PWA
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── ui/            # Componentes de UI (Button, Input, etc)
│   │   └── layout/        # Componentes de layout
│   ├── features/          # Features organizadas por domínio
│   │   ├── auth/          # Autenticação
│   │   ├── attendee/      # Módulo do participante
│   │   └── organizer/     # Módulo do organizador
│   ├── hooks/             # Custom hooks globais
│   ├── services/          # Serviços (API, Storage, PWA)
│   ├── utils/             # Funções utilitárias
│   ├── constants/         # Constantes e configurações
│   ├── types/             # TypeScript types
│   ├── App.tsx            # Componente principal
│   └── main.tsx           # Entry point
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🛠️ Tecnologias

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Gráficos
- **PWA** - Progressive Web App

## 🚀 Como Rodar

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <repository-url>

# Entre na pasta
cd unnu-unificado

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## 📜 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build de produção
```

## 📱 PWA

O aplicativo é uma Progressive Web App completa com:

- ✅ Offline-first com Service Worker
- ✅ Instalável em dispositivos móveis e desktop
- ✅ Push notifications
- ✅ Background sync
- ✅ Cache estratégico para performance

### Estratégias de Cache

- **Network-first**: Chamadas API
- **Cache-first**: Assets estáticos (imagens, CSS, JS)
- **Stale-while-revalidate**: Navegação

## 🏗️ Arquitetura

### Princípios Aplicados

1. **Separation of Concerns**: Features isoladas por domínio
2. **DRY (Don't Repeat Yourself)**: Hooks e utils reutilizáveis
3. **Single Responsibility**: Cada módulo com uma responsabilidade
4. **Type Safety**: TypeScript em todo o código
5. **Performance**: Lazy loading, code splitting, otimização de bundle

### Padrões de Código

- **Hooks personalizados** para lógica reutilizável
- **Composição de componentes** ao invés de herança
- **Props typing** com interfaces TypeScript
- **Constants e enums** para valores fixos
- **Service layer** para chamadas API

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença privada.

## 👥 Autores

- Equipe Unnu

## 🔮 Roadmap

### Próximas Features

- [ ] Integração com backend real (REST/GraphQL)
- [ ] IA real para busca de eventos (OpenAI/Gemini)
- [ ] Sistema de pagamento real (Stripe/Mercado Pago)
- [ ] Chat em tempo real (WebSockets)
- [ ] Notificações push reais
- [ ] Versão web desktop responsiva
- [ ] Internacionalização (i18n)
- [ ] Analytics e tracking
- [ ] Testes automatizados (Jest, React Testing Library)
- [ ] CI/CD pipeline

---

Feito com ❤️ pela equipe Unnu


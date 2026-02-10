# 📊 Resumo dos Dados Mockados - Unnu

**Última Atualização:** 2026-02-08

---

## 📋 Visão Geral

Este documento resume todos os dados mockados disponíveis em `services/mockData.ts` para desenvolvimento e testes.

---

## 🎫 Eventos (MOCK_EVENTS)

**Total:** 10 eventos

### Tipos de Eventos

#### **Presencial** (6 eventos)
1. **FinTech Revolution Summit** (id: '1')
   - Status: Active, Recomendado
   - 1240 participantes
   - Networking: Habilitado
   - 2 lotes (Lote 1 esgotado, Lote 2 disponível)
   - 3 tipos de ingresso (Standard, Premium, VIP)
   - Cronograma completo
   - Notificações (2 unnu + 2 manuais)

2. **Workshop: Liderança Humanizada** (id: '2')
   - Status: Active, Recomendado
   - 45 participantes
   - Data distante (30 Dez) - para testar bloqueios
   - Networking: Habilitado

3. **Startups & Coffee Morning** (id: '3')
   - Status: Active
   - 20 participantes
   - Networking: Desabilitado
   - Evento simples

4. **Design Systems Conference** (id: '5')
   - Status: Active, Recomendado
   - 300 participantes
   - Networking: Habilitado

5. **Tech Week SP 2024** (id: '6')
   - Status: Active, Recomendado
   - 5400 participantes
   - Multi-dias (15-17 Ago)
   - Cronograma completo por dia
   - Networking: Habilitado

6. **Exclusivo: Mentoria com Investidores** (id: '9')
   - Status: Active
   - **PRIVADO** - Senha: ANGELS2024
   - Lista de convidados
   - 15 participantes
   - Gratuito

#### **Online** (1 evento)
7. **Masterclass: Inteligência Artificial para Negócios** (id: '7')
   - Status: Active, Recomendado
   - 320 participantes
   - Plataforma: Zoom
   - Link e instruções de acesso
   - Networking: Desabilitado

#### **Híbrido** (1 evento)
8. **Conferência de Marketing Digital 2024** (id: '8')
   - Status: Active, Recomendado
   - 850 participantes
   - Multi-dias (20-21 Set)
   - Plataforma: Google Meet
   - Endereço físico + Link online
   - 3 tipos de ingresso (Presencial, Online, VIP)

#### **Passado** (1 evento)
9. **Python Brasil 2023** (id: '4')
   - Status: Past
   - 500 participantes
   - Online
   - Materiais pós-evento disponíveis

#### **Rascunho** (1 evento)
10. **Workshop: Design Thinking na Prática** (id: '10')
    - Status: Draft
    - 0 participantes
    - Ainda não publicado

---

## 🎟️ Ingressos (MOCK_TICKETS)

**Total:** 7 ingressos

### Distribuição
- **Valid**: 5 ingressos (eventos futuros)
- **Used**: 1 ingresso (evento passado)
- **Expired**: 0

### Eventos com Ingressos
- FinTech Revolution Summit (Premium)
- Python Brasil 2023 (Standard) - usado
- Tech Week SP 2024 (Full Pass)
- Design Systems Conference (Standard)
- Masterclass IA (Participante + Material)
- Conferência Marketing Digital (Presencial)
- Workshop Liderança (Inscrição Única)

---

## 👥 Perfis de Networking (MOCK_PROFILES)

**Total:** 10 perfis

### Roles Diversificados
- CTO (Ana Souza)
- Investidor Anjo (Roberto Mendes)
- Head de Marketing (Juliana Paiva)
- Founder & CEO (Fernando Costa)
- Product Manager (Mariana Lima)
- Data Scientist (Rafael Santos)
- UX Designer (Patricia Alves)
- Venture Partner (Lucas Oliveira)
- DevOps Engineer (Camila Rodrigues)
- Blockchain Developer (Bruno Ferreira)

### Características
- Todos com imagens de perfil
- Tags variadas (Tech, Cloud, Marketing, Investimento, etc.)
- Alguns permitem mensagens diretas (sem match)
- Bios realistas e profissionais

---

## 💬 Conversas (MOCK_CHATS)

**Total:** 5 conversas ativas

### Conversas Disponíveis
1. **Ana Souza (p1)** - Sobre Cloud Computing
2. **Roberto Mendes (p2)** - Sobre startup em fintech
3. **Fernando Costa (p4)** - Sobre oportunidades de carreira
4. **Mariana Lima (p5)** - Sobre Product Management
5. **Lucas Oliveira (p8)** - Sobre projeto de investimento

### Características
- Histórico completo de mensagens
- Timestamps realistas
- Conversas naturais e contextuais
- Mix de matches e mensagens diretas

---

## ❤️ Matches (MOCK_MATCHES)

**Total:** 10 status de matches

### Distribuição
- **Like (Match Mútuo)**: 5 perfis (p1, p2, p4, p5, p8)
- **Pass**: 2 perfis (p3, p7)
- **None (Não avaliado)**: 3 perfis (p6, p9, p10)

---

## 💰 Faturas (MOCK_INVOICES)

**Total:** 6 faturas

### Status
- **Paid**: 4 faturas
- **Pending**: 2 faturas

### Valores
- Maior: R$ 8.900,00 (Tech Week SP 2024)
- Menor: R$ 1.250,00 (Workshop Liderança)

---

## 🎟️ Cupons (MOCK_COUPONS)

**Total:** 4 cupons

### Tipos
1. **BLACKFRIDAY2024** - 20% desconto, 45/100 usos
2. **PRIMEIROS50** - R$ 50 fixo, 12/50 usos
3. **AMIGO20** - 20% desconto, sem limite
4. **EXPIRED2023** - 15% desconto, expirado

### Características
- Percentage e Fixed
- Limites de uso configuráveis
- Restrição por CPF
- Validade configurável
- Aplicável a tipos de ingresso específicos

---

## 📊 Estatísticas Gerais

### Eventos
- **Total**: 10
- **Active**: 7
- **Past**: 1
- **Draft**: 1
- **Com Networking**: 6
- **Recomendados**: 5

### Tipos
- **Presencial**: 6
- **Online**: 1
- **Híbrido**: 1
- **Privado**: 1

### Ingressos
- **Total**: 7
- **Valid**: 5
- **Used**: 1

### Networking
- **Perfis**: 10
- **Conversas**: 5
- **Matches**: 5

### Financeiro
- **Faturas**: 6
- **Cupons**: 4

---

## 🎯 Casos de Uso Cobertos

### ✅ Participante (Attendee)
- [x] Visualizar eventos diversos
- [x] Comprar ingressos
- [x] Ver ingressos na carteira
- [x] Fazer networking
- [x] Conversar com matches
- [x] Ver eventos passados com materiais
- [x] Eventos online e híbridos
- [x] Eventos privados (com senha)

### ✅ Organizador (Organizer)
- [x] Ver eventos próprios
- [x] Eventos com diferentes status
- [x] Eventos presencial, online, híbrido
- [x] Eventos privados
- [x] Gestão de lotes
- [x] Notificações (unnu e manuais)
- [x] Faturas e receitas
- [x] Cupons de desconto
- [x] Eventos em rascunho

---

## 📝 Notas de Implementação

### Eventos
- Todos os eventos têm estrutura completa
- Suporte a multi-dias implementado
- Cronogramas detalhados
- Materiais pré e pós-evento
- Notificações agendadas

### Networking
- Perfis realistas e diversos
- Conversas contextuais
- Sistema de matches funcional
- Suporte a mensagens diretas

### Financeiro
- Faturas com diferentes status
- Cupons com regras variadas
- Valores realistas

---

## 🔄 Próximas Expansões Sugeridas

1. **Mais Eventos**
   - Eventos gratuitos
   - Eventos com diferentes categorias
   - Eventos de diferentes organizadores

2. **Mais Perfis**
   - Mais diversidade de roles
   - Perfis de diferentes eventos
   - Histórico de matches

3. **Mais Conversas**
   - Conversas de diferentes eventos
   - Conversas antigas
   - Conversas com múltiplos participantes

4. **Dados de Organizador**
   - Múltiplos organizadores
   - Eventos por organizador
   - Analytics mockados

---

**Última atualização:** 2026-02-08


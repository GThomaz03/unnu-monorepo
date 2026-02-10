# 🎨 Problemas de Estilo e Responsividade Identificados

## 📋 Resumo

Este documento lista todos os problemas de estilo, dimensionamento e responsividade identificados durante a revisão do código.

---

## 🔴 Críticos (Corrigir Imediatamente)

### 1. **Safe Area Insets (Notch/Home Indicator)**
**Problema:** O layout não considera safe areas em dispositivos com notch ou home indicator.

**Arquivos Afetados:**
- `components/Layout.tsx`
- Todas as telas com conteúdo fixo no topo/bottom

**Solução:**
- Adicionar `padding-top: env(safe-area-inset-top)` e `padding-bottom: env(safe-area-inset-bottom)`
- Criar classes utilitárias `.safe-area-inset-top` e `.safe-area-inset-bottom`

**Status:** ✅ Parcialmente corrigido

---

### 2. **Touch Targets Muito Pequenos**
**Problema:** Alguns botões e elementos clicáveis têm menos de 44x44px (padrão Apple HIG / Material Design).

**Arquivos Afetados:**
- `components/Layout.tsx` - NavItem
- Vários componentes com botões pequenos

**Solução:**
- Garantir mínimo de 44x44px para todos os elementos interativos
- Adicionar `min-h-[44px]` e `min-w-[44px]` onde necessário

**Status:** ✅ Parcialmente corrigido

---

### 3. **Overflow Horizontal**
**Problema:** Alguns elementos podem causar scroll horizontal indesejado em telas pequenas.

**Arquivos Afetados:**
- `views/attendee/HomeView.tsx` - Sugestões e filtros
- `views/organizer/Dashboard.tsx` - Gráficos

**Solução:**
- Adicionar `overflow-x-hidden` no container principal
- Usar `overflow-x-auto` apenas onde necessário com `no-scrollbar`

**Status:** ⏳ Pendente

---

## 🟡 Médios (Corrigir em Breve)

### 4. **Inconsistência de Espaçamento**
**Problema:** Espaçamentos variam entre componentes (px-4, px-6, p-4, p-6 misturados).

**Arquivos Afetados:**
- Todos os arquivos de views

**Solução:**
- Padronizar usando sistema de espaçamento (4px, 8px, 12px, 16px, 24px, 32px, 48px)
- Criar constantes de espaçamento

**Status:** ⏳ Pendente

---

### 5. **Tamanhos de Fonte Inconsistentes**
**Problema:** Uso de `text-[10px]`, `text-xs`, `text-sm` sem padrão claro.

**Arquivos Afetados:**
- Todos os arquivos

**Solução:**
- Usar apenas escala padrão: xs, sm, base, lg, xl, 2xl, 3xl
- Evitar valores arbitrários como `text-[10px]`

**Status:** ⏳ Pendente

---

### 6. **Cores Hardcoded**
**Problema:** Cores definidas diretamente em className ao invés de usar tokens.

**Arquivos Afetados:**
- Vários componentes

**Solução:**
- Usar classes Tailwind configuradas (primary, secondary, gray-*)
- Evitar cores hex diretas

**Status:** ⏳ Pendente

---

### 7. **Border Radius Inconsistente**
**Problema:** Uso misto de `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full`.

**Arquivos Afetados:**
- Todos os componentes

**Solução:**
- Padronizar:
  - `rounded-lg` (8px) - Cards pequenos
  - `rounded-xl` (12px) - Cards médios, inputs
  - `rounded-2xl` (16px) - Cards grandes
  - `rounded-full` - Botões circulares, badges

**Status:** ⏳ Pendente

---

### 8. **Sombras Inconsistentes**
**Problema:** Uso variado de sombras sem padrão.

**Solução:**
- Padronizar usando `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`
- Evitar sombras customizadas

**Status:** ⏳ Pendente

---

## 🟢 Baixos (Melhorias)

### 9. **Animações Não Otimizadas**
**Problema:** Algumas animações podem causar jank.

**Solução:**
- Usar `transform` e `opacity` ao invés de `width`/`height`
- Adicionar `will-change` onde apropriado
- Usar `transform: translateZ(0)` para GPU acceleration

**Status:** ⏳ Pendente

---

### 10. **Loading States Inconsistentes**
**Problema:** Diferentes componentes têm diferentes estilos de loading.

**Solução:**
- Criar componente `Loading` reutilizável
- Padronizar spinners e skeletons

**Status:** ⏳ Pendente

---

### 11. **Estados de Erro Não Padronizados**
**Problema:** Mensagens de erro aparecem de formas diferentes.

**Solução:**
- Criar componente `ErrorMessage` reutilizável
- Padronizar cores e ícones de erro

**Status:** ⏳ Pendente

---

## 📱 Responsividade Mobile Específica

### 12. **Breakpoints Não Utilizados**
**Problema:** Não há uso de breakpoints para adaptar layout em diferentes tamanhos.

**Solução:**
- Adicionar breakpoints para:
  - iPhone SE (320px)
  - iPhone 12/13/14 (375px)
  - iPhone 14 Pro Max (428px)
  - Tablets (768px+)

**Status:** ⏳ Pendente

---

### 13. **Imagens Não Responsivas**
**Problema:** Imagens podem quebrar layout em telas pequenas.

**Solução:**
- Adicionar `max-w-full h-auto` em todas as imagens
- Usar `object-cover` ou `object-contain` apropriadamente

**Status:** ⏳ Pendente

---

### 14. **Textos Muito Longos**
**Problema:** Textos longos podem quebrar layout.

**Solução:**
- Adicionar `truncate` ou `line-clamp-*` onde apropriado
- Garantir quebra de linha adequada

**Status:** ⏳ Pendente

---

## 🎯 Plano de Ação

### Fase 1: Correções Críticas (Esta Semana)
1. ✅ Safe area insets
2. ✅ Touch targets mínimos
3. ⏳ Overflow horizontal

### Fase 2: Padronização (Próxima Semana)
4. ⏳ Espaçamento
5. ⏳ Tipografia
6. ⏳ Cores
7. ⏳ Border radius
8. ⏳ Sombras

### Fase 3: Melhorias (Seguinte)
9. ⏳ Animações
10. ⏳ Loading states
11. ⏳ Error states
12. ⏳ Responsividade
13. ⏳ Imagens
14. ⏳ Textos

---

## 📝 Notas

- Este documento será atualizado conforme problemas são identificados e corrigidos
- Prioridades podem mudar baseado em feedback de usuários
- Algumas correções podem ser feitas em paralelo

---

**Última atualização:** 2026-02-08


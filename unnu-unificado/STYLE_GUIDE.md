# 🎨 Guia de Estilo - Unnu

## 📋 Visão Geral

Este guia documenta como usar os utilitários e componentes de estilo de forma consistente em toda a aplicação.

---

## 📏 Espaçamento

### Sistema Baseado em 4px

Use as constantes do sistema de espaçamento:

```typescript
import { SPACING, getPadding, getMargin, getGap } from '@utils/spacing';

// Constantes disponíveis
SPACING.xs      // 4px  (1)
SPACING.sm      // 8px  (2)
SPACING.md      // 12px (3)
SPACING.base    // 16px (4) - PADRÃO
SPACING.lg      // 20px (5)
SPACING.xl      // 24px (6)
SPACING['2xl']  // 32px (8)
SPACING['3xl']  // 40px (10)
SPACING['4xl']  // 48px (12)
```

### Uso Prático

#### **Padding**
```typescript
// Opção 1: Direto com Tailwind
<div className="p-4">  // 16px (base)

// Opção 2: Com helper
<div className={getPadding('base')}>  // p-4
<div className={getPadding('base', 'xl')}>  // px-4 py-6
```

#### **Margin**
```typescript
<div className="m-6">  // 24px (xl)

// Com helper
<div className={getMargin('xl')}>  // m-6
<div className={getMargin('base', 'xl')}>  // mx-4 my-6
```

#### **Gap**
```typescript
<div className="gap-4">  // 16px

// Com helper
<div className={getGap('base')}>  // gap-4
```

### Padrões Recomendados

- **Cards**: `p-4` ou `p-6` (16px ou 24px)
- **Seções**: `py-6` ou `py-8` (24px ou 32px)
- **Espaçamento entre elementos**: `gap-4` ou `gap-6` (16px ou 24px)
- **Padding de container**: `px-4` ou `px-6` (16px ou 24px)

---

## 📝 Tipografia

### Escala Padronizada

```typescript
import { FONT_SIZE, FONT_WEIGHT, getTextClasses } from '@utils/typography';

// Tamanhos
FONT_SIZE.xs     // 12px - Labels, badges
FONT_SIZE.sm     // 14px - Descrições, metadados
FONT_SIZE.base   // 16px - Corpo de texto (PADRÃO)
FONT_SIZE.lg     // 18px - Subtítulos
FONT_SIZE.xl     // 20px - Títulos pequenos
FONT_SIZE['2xl'] // 24px - Títulos médios
FONT_SIZE['3xl'] // 30px - Títulos grandes
FONT_SIZE['4xl'] // 36px - Títulos extra grandes

// Pesos
FONT_WEIGHT.light      // 300
FONT_WEIGHT.normal     // 400 (PADRÃO)
FONT_WEIGHT.medium     // 500
FONT_WEIGHT.semibold   // 600
FONT_WEIGHT.bold       // 700
FONT_WEIGHT.extrabold  // 800
FONT_WEIGHT.black      // 900
```

### Uso Prático

#### **Opção 1: Direto com Tailwind**
```typescript
<p className="text-sm font-semibold">Texto</p>
<h1 className="text-2xl font-bold">Título</h1>
```

#### **Opção 2: Com Helper**
```typescript
<p className={getTextClasses('sm', 'semibold', 'normal')}>
  Texto completo
</p>
```

### Padrões Recomendados

- **Títulos principais**: `text-2xl` ou `text-3xl` + `font-bold` ou `font-black`
- **Subtítulos**: `text-xl` + `font-semibold`
- **Corpo de texto**: `text-base` + `font-normal`
- **Descrições**: `text-sm` + `font-medium`
- **Labels/Badges**: `text-xs` + `font-semibold` ou `font-bold`

### ❌ Evitar

```typescript
// ❌ RUIM - Valores arbitrários
<p className="text-[10px]">
<p className="text-[9px]">
<p className="text-[8px]">

// ✅ BOM - Escala padronizada
<p className="text-xs">  // 12px
```

---

## 🎨 Cores

### Uso de Tokens

```typescript
// ✅ BOM - Usar classes Tailwind configuradas
<div className="bg-primary text-dark">
<div className="bg-secondary text-white">
<div className="text-gray-500">

// ❌ RUIM - Cores hardcoded
<div className="bg-[#C9E567]">
<div style={{ color: '#503A88' }}>
```

### Paleta Principal

- **Primary**: `bg-primary`, `text-primary`, `border-primary`
- **Secondary**: `bg-secondary`, `text-secondary`, `border-secondary`
- **Grays**: `bg-gray-100` até `bg-gray-900`, `text-gray-500`, etc.

### Cores Semânticas

- **Success**: `bg-success`, `text-success`
- **Warning**: `bg-warning`, `text-warning`
- **Error**: `bg-error`, `text-error`
- **Info**: `bg-info`, `text-info`

---

## 🔲 Border Radius

### Padrões

```typescript
rounded-lg    // 8px  - Cards pequenos
rounded-xl    // 12px - Cards médios, inputs (PADRÃO)
rounded-2xl   // 16px - Cards grandes
rounded-full  // 9999px - Botões circulares, badges
```

### Uso Recomendado

- **Inputs**: `rounded-xl`
- **Botões**: `rounded-xl`
- **Cards pequenos**: `rounded-lg`
- **Cards grandes**: `rounded-2xl`
- **Badges circulares**: `rounded-full`

---

## 🌑 Sombras

### Padrões

```typescript
shadow-sm   // Sombra pequena - Cards sutis
shadow      // Padrão - Cards normais
shadow-md   // Média - Cards destacados
shadow-lg   // Grande - Modais, overlays
shadow-xl   // Extra grande - Elementos flutuantes
```

### Uso Recomendado

- **Cards normais**: `shadow-sm` ou `shadow`
- **Cards interativos**: `shadow-md`
- **Modais**: `shadow-lg` ou `shadow-xl`
- **Botões destacados**: `shadow-md` ou `shadow-lg`

---

## 🎭 Componentes de Feedback

### Loading

```typescript
import { Loading, LoadingSpinner, Skeleton } from '@components/ui';

// Loading completo
<Loading text="Carregando eventos..." />

// Full screen
<Loading fullScreen text="Carregando..." />

// Spinner inline
<LoadingSpinner size="sm" />

// Skeleton
<Skeleton width="w-full" height="h-4" />
<Skeleton width="w-1/2" height="h-8" />
```

### ErrorMessage

```typescript
import { ErrorMessage, EmptyState } from '@components/ui';

// Erro padrão
<ErrorMessage message="Erro ao carregar dados" />

// Com título e fechar
<ErrorMessage 
  message="Não foi possível salvar"
  title="Erro"
  onClose={() => {}}
/>

// Banner (sticky top)
<ErrorMessage 
  message="Erro de conexão"
  variant="banner"
  onClose={() => {}}
/>

// Estado vazio
<EmptyState 
  title="Nenhum evento encontrado"
  description="Tente ajustar seus filtros"
  icon={<Calendar size={48} />}
/>
```

---

## 📱 Responsividade

### Breakpoints

```typescript
// Mobile-first approach
<div className="w-full md:w-1/2 lg:w-1/3">

// Breakpoints disponíveis
xs: 320px    // iPhone SE
sm: 375px    // iPhone 12/13/14
md: 414px    // iPhone 14 Pro Max
lg: 428px    // iPhone 14 Plus
tablet: 768px
desktop: 1024px
wide: 1280px
```

### Padrões Mobile

- **Container principal**: `max-w-md` (448px)
- **Padding horizontal**: `px-4` ou `px-6` (16px ou 24px)
- **Gap entre elementos**: `gap-4` ou `gap-6` (16px ou 24px)

---

## ✅ Checklist de Estilo

Antes de commitar, verifique:

- [ ] Espaçamentos usam sistema padronizado (4px base)
- [ ] Tipografia usa escala padrão (xs, sm, base, lg, xl, 2xl, 3xl)
- [ ] Cores usam tokens do design system
- [ ] Border radius segue padrões (lg, xl, 2xl, full)
- [ ] Sombras seguem padrões (sm, md, lg, xl)
- [ ] Touch targets têm mínimo 44x44px
- [ ] Não há overflow horizontal
- [ ] Imagens são responsivas
- [ ] Textos longos têm truncate ou line-clamp

---

## 📚 Referências

- `src/utils/spacing.ts` - Utilitários de espaçamento
- `src/utils/typography.ts` - Utilitários de tipografia
- `src/styles/design-system.ts` - Design tokens completos
- `src/components/ui/` - Componentes reutilizáveis

---

**Última atualização:** 2026-02-08


# 🔄 Guia de Migração de Tipografia

## 📋 Objetivo

Migrar todos os valores arbitrários de tamanho de fonte (`text-[*px]`) para a escala padronizada do design system.

---

## 🎯 Mapeamento de Migração

### Tamanhos Pequenos → xs (12px)

```typescript
// ❌ ANTES
text-[8px]   // 8px
text-[9px]   // 9px
text-[10px]  // 10px
text-[11px]  // 11px

// ✅ DEPOIS
text-xs      // 12px (melhor legibilidade)
```

**Justificativa:** 12px é o mínimo recomendado para legibilidade em mobile. Valores menores que 12px são difíceis de ler.

### Tamanhos Médios

```typescript
// ❌ ANTES
text-[13px]  // 13px

// ✅ DEPOIS
text-sm      // 14px
```

```typescript
// ❌ ANTES
text-[15px]  // 15px

// ✅ DEPOIS
text-base    // 16px
```

---

## 📝 Checklist de Migração

### Arquivos Prioritários

#### **Alta Prioridade** (Muitas ocorrências)
- [ ] `views/organizer/EventCreationWizard.tsx` - ~10 ocorrências
- [ ] `views/organizer/Events.tsx` - ~8 ocorrências
- [ ] `views/organizer/Dashboard.tsx` - Verificar
- [ ] `views/organizer/Profile.tsx` - Verificar
- [ ] `views/organizer/Finance.tsx` - Verificar

#### **Média Prioridade**
- [ ] `views/attendee/EventView.tsx` - Verificar
- [ ] `views/attendee/ProfileView.tsx` - Verificar
- [ ] `views/attendee/WalletView.tsx` - Verificar
- [ ] `views/attendee/NetworkingView.tsx` - Verificar

#### **Baixa Prioridade**
- [ ] Outros arquivos de views
- [ ] Componentes diversos

---

## 🔍 Como Encontrar

### Buscar no Projeto

```bash
# Buscar todos os text-[*px]
grep -r "text-\[" unnu-unificado/views/
grep -r "text-\[" unnu-unificado/components/
```

### Padrões a Buscar

```regex
text-\[8px\]
text-\[9px\]
text-\[10px\]
text-\[11px\]
text-\[13px\]
text-\[15px\]
```

---

## ✅ Exemplos de Migração

### Exemplo 1: Labels Pequenos

```typescript
// ❌ ANTES
<label className="text-[10px] font-bold text-gray-400 uppercase">
  Nome do Lote
</label>

// ✅ DEPOIS
<label className="text-xs font-bold text-gray-400 uppercase">
  Nome do Lote
</label>
```

### Exemplo 2: Badges

```typescript
// ❌ ANTES
<span className="text-[9px] font-bold">
  Benefício
</span>

// ✅ DEPOIS
<span className="text-xs font-bold">
  Benefício
</span>
```

### Exemplo 3: Textos de Ajuda

```typescript
// ❌ ANTES
<p className="text-[11px] text-gray-500 italic">
  Dica importante
</p>

// ✅ DEPOIS
<p className="text-xs text-gray-500 italic">
  Dica importante
</p>
```

### Exemplo 4: Botões Pequenos

```typescript
// ❌ ANTES
<button className="text-[10px] font-bold uppercase">
  Adicionar
</button>

// ✅ DEPOIS
<button className="text-xs font-semibold uppercase">
  Adicionar
</button>
```

---

## 🎨 Considerações de Design

### Legibilidade

- **Mínimo recomendado**: 12px (text-xs)
- **Ideal para corpo**: 16px (text-base)
- **Labels pequenos**: 12px (text-xs) é aceitável
- **Badges**: 12px (text-xs) é aceitável

### Hierarquia

Após migração, garantir hierarquia visual:
- **Títulos**: text-2xl, text-3xl
- **Subtítulos**: text-xl
- **Corpo**: text-base
- **Descrições**: text-sm
- **Labels/Badges**: text-xs

---

## 🚀 Processo de Migração

### Passo a Passo

1. **Buscar ocorrências**
   ```bash
   grep -r "text-\[" .
   ```

2. **Identificar contexto**
   - É um label? → text-xs
   - É um badge? → text-xs
   - É descrição? → text-sm
   - É corpo? → text-base

3. **Substituir**
   - Usar find & replace com cuidado
   - Revisar cada substituição

4. **Testar**
   - Verificar legibilidade
   - Verificar hierarquia visual
   - Testar em diferentes tamanhos de tela

5. **Commit**
   - Commits pequenos e focados
   - Mensagem: `style(typography): migrar text-[*px] para escala padrão`

---

## 📊 Progresso

### Arquivos Migrados
- [x] `views/attendee/HomeView.tsx`
- [x] `components/Layout.tsx`
- [ ] `views/organizer/EventCreationWizard.tsx`
- [ ] `views/organizer/Events.tsx`
- [ ] Outros arquivos...

### Estatísticas
- **Total de ocorrências encontradas**: ~30-40
- **Migradas**: ~5
- **Pendentes**: ~25-35

---

## ⚠️ Atenção

### Não Migrar
- Valores que fazem sentido (ex: `text-[12rem]` para watermarks grandes)
- Valores em componentes de preview/demo
- Valores que são intencionalmente muito pequenos para efeito visual específico

### Sempre Migrar
- Labels e badges
- Textos de ajuda
- Metadados
- Descrições pequenas

---

**Última atualização:** 2026-02-08


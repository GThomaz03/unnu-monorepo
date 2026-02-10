# 🎨 Guia de Boas Práticas - Unnu

## 📋 Índice

- [Estrutura de Código](#estrutura-de-código)
- [TypeScript](#typescript)
- [React](#react)
- [Styling](#styling)
- [Performance](#performance)
- [Acessibilidade](#acessibilidade)
- [PWA](#pwa)

## 🏗️ Estrutura de Código

### Organização de Arquivos

```
feature/
├── components/      # Componentes específicos da feature
├── hooks/           # Hooks customizados da feature
├── utils/           # Utilitários da feature
├── types.ts         # Types específicos
└── index.ts         # Barrel export
```

### Nomenclatura

- **Componentes**: PascalCase (ex: `EventCard.tsx`)
- **Hooks**: camelCase com prefixo `use` (ex: `useAuth.ts`)
- **Utils**: camelCase (ex: `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (ex: `API_ENDPOINTS`)
- **Types**: PascalCase (ex: `Event`, `User`)

## 📘 TypeScript

### Types vs Interfaces

```typescript
// ✅ Use interface para objetos que podem ser estendidos
interface User {
  id: string;
  name: string;
}

// ✅ Use type para unions, intersections, primitivos
type Role = 'admin' | 'user' | 'guest';
type Callback = (data: string) => void;
```

### Type Safety

```typescript
// ✅ BOM - Types explícitos
const fetchUser = async (id: string): Promise<User> => {
  // ...
};

// ❌ RUIM - Any types
const fetchUser = async (id: any): Promise<any> => {
  // ...
};
```

## ⚛️ React

### Componentes Funcionais

```typescript
// ✅ BOM - Props tipadas, componente funcional
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary' 
}) => {
  return <button onClick={onClick}>{children}</button>;
};
```

### Hooks

```typescript
// ✅ BOM - Hooks customizados reutilizáveis
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // lógica...
  
  return { user, loading, login, logout };
};
```

### Performance

```typescript
// ✅ BOM - useMemo para cálculos pesados
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// ✅ BOM - useCallback para funções passadas como props
const handleClick = useCallback(() => {
  doSomething();
}, [dependency]);
```

### Estado

```typescript
// ✅ BOM - Estado co-localizado
const EventCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  // ...
};

// ❌ RUIM - Estado global desnecessário
// Evite colocar estado local em contexto global
```

## 🎨 Styling

### Tailwind CSS

```typescript
// ✅ BOM - Classes organizadas
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">

// ✅ BOM - Variantes com template strings
<button className={`px-4 py-2 rounded-lg ${
  variant === 'primary' ? 'bg-primary text-dark' : 'bg-secondary text-white'
}`}>

// ❌ RUIM - Classes inline desorganizadas
<div className="p-4 flex bg-white rounded-lg shadow-sm justify-between items-center">
```

### Responsividade

```typescript
// ✅ BOM - Mobile-first
<div className="w-full md:w-1/2 lg:w-1/3">

// Breakpoints:
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
```

## ⚡ Performance

### Code Splitting

```typescript
// ✅ BOM - Lazy loading de componentes grandes
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

### Memoization

```typescript
// ✅ BOM - Memoize componentes pesados
export const ExpensiveComponent = React.memo(({ data }) => {
  // renderização pesada
});
```

### Otimização de Imagens

```typescript
// ✅ BOM - Lazy loading de imagens
<img 
  src={url} 
  alt={alt} 
  loading="lazy"
  decoding="async"
/>
```

## ♿ Acessibilidade

### ARIA Labels

```typescript
// ✅ BOM - Labels descritivos
<button aria-label="Fechar modal">
  <X size={24} />
</button>
```

### Navegação por Teclado

```typescript
// ✅ BOM - Suporte a teclado
<div 
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
>
```

### Contraste

```typescript
// ✅ BOM - Contraste adequado (WCAG AA)
// Texto em fundo claro: text-dark
// Texto em fundo escuro: text-white
```

## 📱 PWA

### Service Worker

- Cache estratégico por tipo de recurso
- Network-first para APIs
- Cache-first para assets estáticos

### Manifest

- Ícones em múltiplos tamanhos
- Screenshots para app stores
- Shortcuts para ações rápidas

### Offline-First

```typescript
// ✅ BOM - Tratamento de erros offline
try {
  const data = await api.fetch();
} catch (error) {
  if (!navigator.onLine) {
    // Usar dados cacheados
    const cached = await cache.get();
    return cached;
  }
  throw error;
}
```

## 🔒 Segurança

### Sanitização

```typescript
// ✅ BOM - Nunca confie em input do usuário
const sanitizedInput = DOMPurify.sanitize(userInput);
```

### API Keys

```typescript
// ✅ BOM - Use variáveis de ambiente
const API_KEY = import.meta.env.VITE_API_KEY;

// ❌ RUIM - Hardcode de keys
const API_KEY = 'abc123...';
```

## 🧪 Testing (Futuro)

### Unit Tests

```typescript
// ✅ BOM - Testes unitários para funções puras
describe('formatCurrency', () => {
  it('should format BRL correctly', () => {
    expect(formatCurrency(100)).toBe('R$ 100,00');
  });
});
```

### Component Tests

```typescript
// ✅ BOM - Testes de componentes
render(<Button onClick={mockFn}>Click</Button>);
const button = screen.getByText('Click');
fireEvent.click(button);
expect(mockFn).toHaveBeenCalled();
```

## 📝 Documentação

### JSDoc

```typescript
/**
 * Formata valor monetário para BRL
 * @param value - Valor numérico
 * @returns String formatada com R$
 * @example
 * formatCurrency(100) // "R$ 100,00"
 */
export const formatCurrency = (value: number): string => {
  // ...
};
```

### README

- Sempre documente features complexas
- Mantenha exemplos de uso atualizados
- Documente decisões arquiteturais importantes

---

## 🎯 Checklist de Code Review

- [ ] Código está tipado corretamente?
- [ ] Componentes estão otimizados (memo, useMemo, useCallback)?
- [ ] Não há lógica duplicada?
- [ ] Acessibilidade foi considerada?
- [ ] Mobile-first foi aplicado?
- [ ] Erros são tratados adequadamente?
- [ ] Código está documentado quando necessário?
- [ ] Não há console.logs esquecidos?
- [ ] Performance foi considerada?
- [ ] Segurança foi considerada?

---

**Lembre-se**: Código limpo é código que outros podem entender e manter facilmente! 🚀


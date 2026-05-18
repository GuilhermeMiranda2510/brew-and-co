# Componente: Button

**Arquivo:** `components/ui/Button.tsx`

## Visão Geral

O botão é o CTA principal da interface. O botão primário usa gold-500 com texto espresso-950 — a combinação tem ratio 7.2:1 (WCAG AAA). Nunca use botão primário em excesso: um por seção como regra geral.

---

## Variantes

### Primary
O botão de ação principal. Gold como fundo, espresso como texto.

```
Background:   gold-500 (#D4A843)
Text:         espresso-950 (#1A0A04)
Shadow:       shadow-gold
Hover bg:     gold-600 (#B88C2A)
Hover:        translateY(-1px) + shadow-gold
Active:       translateY(0) + shadow reduzida
```

### Secondary
Ação secundária importante. Outline escuro sobre fundo claro.

```
Background:   transparent
Border:       1.5px solid espresso-950
Text:         espresso-950
Hover bg:     espresso-950 (fill)
Hover text:   cream-100
```

### Ghost
Ação terciária ou em contextos com fundo escuro.

```
Background:   transparent
Border:       nenhuma
Text:         fg (adaptativo)
Hover bg:     bg-muted (sutil)
```

### Destructive
Para ações irreversíveis (deletar, cancelar compra).

```
Background:   error (#DC2626)
Text:         branco
Hover bg:     error-dark (#7F1D1D)
```

### Gold Ghost (para fundo escuro)
Ghost que funciona em backgrounds espresso.

```
Background:   transparent
Border:       1px solid gold-500
Text:         gold-400
Hover bg:     rgba(212, 168, 67, 0.12)
```

---

## Tamanhos

| Tamanho | Height | Padding X | Font | Radius |
|---------|--------|-----------|------|--------|
| `sm` | 32px (h-8) | 12px (px-3) | text-sm | rounded-md |
| `md` | 40px (h-10) | 20px (px-5) | text-base | rounded-lg |
| `lg` | 48px (h-12) | 28px (px-7) | text-base | rounded-lg |
| `xl` | 56px (h-14) | 36px (px-9) | text-lg | rounded-xl |
| `icon` | igual ao size | — | — | rounded-lg ou rounded-full |

---

## Estados

```
default   → aparência padrão
hover     → animação de elevação
focus     → outline gold, 2px
active    → ligeiro afundamento (scale 0.98)
disabled  → opacity-50, cursor-not-allowed, sem hover effects
loading   → spinner substituindo conteúdo, disabled
```

---

## Props

```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'gold-ghost'
  size?:    'sm' | 'md' | 'lg' | 'xl' | 'icon'
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  asChild?: boolean  // para usar como Link (Slot pattern)
}
```

---

## Uso

```tsx
import { Button } from '@/components/ui'

// CTA principal
<Button variant="primary" size="lg">
  Adicionar ao Carrinho
</Button>

// Ação secundária
<Button variant="secondary">
  Ver Detalhes
</Button>

// Com ícone
<Button variant="primary" leftIcon={<ShoppingCart size={16} />}>
  Comprar Agora
</Button>

// Loading
<Button variant="primary" loading>
  Processando...
</Button>

// Disabled
<Button variant="primary" disabled>
  Esgotado
</Button>

// Full width (formulário)
<Button variant="primary" fullWidth>
  Finalizar Pedido
</Button>

// Icon only
<Button variant="ghost" size="icon" aria-label="Favoritar">
  <Heart size={20} />
</Button>
```

---

## Anatomia

```
┌─────────────────────────────────────────┐
│  [ícone esq]  [  Label texto  ]  [ícone]│
└─────────────────────────────────────────┘
     ↑                                 ↑
  gap-2 (8px) entre ícone e texto
```

---

## Acessibilidade

- `<button>` nativo sempre — nunca `<div>` clicável
- `disabled` atributo nativo (não apenas visual)
- `aria-disabled="true"` quando loading (botão ainda recebe foco)
- `aria-label` obrigatório em icon-only buttons
- Focus ring visível com `outline: 2px solid gold-500`
- Tamanho mínimo de toque: 44×44px (cumprido em `md` e acima)

---

## Composição com Link

```tsx
// Para navegação (usar next/link)
import Link from 'next/link'

<Button variant="primary" asChild>
  <Link href="/cardapio">
    Explorar o Cardápio
  </Link>
</Button>
```

---

## Não Faça

- ❌ Múltiplos botões primários na mesma área visual
- ❌ Texto do botão muito longo (máx ~30 chars)
- ❌ Botão primary sem shadow-gold
- ❌ Ícone sem `aria-label` em icon buttons
- ❌ Botão destructive como ação padrão de um formulário
- ❌ Usar `disabled` quando deveria ser loading

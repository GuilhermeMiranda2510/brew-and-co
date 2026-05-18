# Componente: Badge

**Arquivo:** `components/ui/Badge.tsx`

## Visão Geral

Badges são elementos inline para categorização, status, e labels de produto. No contexto do NATCOFFEE, são frequentemente usados para tipo de torra, origem, e status de estoque.

---

## Variantes

### Default
Para categorias e tags neutras.
```
Background:  cream-200 (light) / espresso-700 (dark)
Text:        espresso-700 (light) / cream-200 (dark)
Border:      1px solid cream-400 (light) / espresso-600 (dark)
```

### Accent (Gold)
Para destaques, promoções, lançamentos.
```
Background:  gold-100
Text:        gold-800
Border:      1px solid gold-300
```

### Dark
Para uso em fundo claro onde precisamos de contraste máximo.
```
Background:  espresso-950
Text:        cream-100
```

### Success
Para disponibilidade, confirmações, in-stock.
```
Background:  success-light (#D1FAE5)
Text:        success-dark (#064E3B)
```

### Warning
Para baixo estoque, última chance, preço aumentando.
```
Background:  warning-light (#FEF3C7)
Text:        warning-dark (#78350F)
```

### Error
Para esgotado, erro, cancelado.
```
Background:  error-light (#FEE2E2)
Text:        error-dark (#7F1D1D)
```

### Outline
Para uso em fundos complexos onde filled seria pesado.
```
Background:  transparent
Border:      1.5px solid current color
Text:        current color
```

---

## Tamanhos

| Tamanho | Height | Padding | Font | Radius |
|---------|--------|---------|------|--------|
| `sm` | 20px | px-2 py-0.5 | text-label (11px) | rounded-sm |
| `md` | 24px | px-2.5 py-1 | text-xs (12px) | rounded-md |
| `lg` | 28px | px-3 py-1 | text-sm (14px) | rounded-md |
| `pill` | auto | px-3 py-1 | text-xs | rounded-full |

Todos os badges usam `font-weight: 600` e `text-transform: uppercase` com `letter-spacing: widest` para tags de categoria.

---

## Props

```tsx
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'dark' | 'success' | 'warning' | 'error' | 'outline'
  size?:    'sm' | 'md' | 'lg' | 'pill'
  dot?:     boolean    // indicador de status com ponto colorido
  icon?:    React.ReactNode
}
```

---

## Uso

```tsx
import { Badge } from '@/components/ui'

// Categoria de produto
<Badge variant="default">Torra Média</Badge>

// Lançamento / destaque
<Badge variant="accent">Novo</Badge>

// Status de estoque
<Badge variant="success" dot>Em Estoque</Badge>
<Badge variant="warning" dot>Últimas unidades</Badge>
<Badge variant="error" dot>Esgotado</Badge>

// Tag de origem
<Badge variant="dark" size="pill">Etiópia</Badge>

// Com ícone
<Badge variant="accent" icon={<Star size={10} />}>Destaque</Badge>

// Em card de produto (múltiplos)
<div className="flex gap-2 flex-wrap">
  <Badge variant="default">Torra Média</Badge>
  <Badge variant="accent">Single Origin</Badge>
  <Badge variant="success" dot>Em Estoque</Badge>
</div>
```

---

## Contextos de Uso no NATCOFFEE

| Badge | Variante | Quando Usar |
|-------|---------|------------|
| Torra Clara / Média / Escura | `default` | Tipo de torra do café |
| Single Origin | `accent` | Café de origem única |
| Blend | `default` | Blend de múltiplas origens |
| Novo | `accent` + dot animado | Produto recém-lançado |
| Promoção | `warning` | Desconto ativo |
| Esgotado | `error` | Sem estoque |
| Em Estoque | `success` | Disponível para compra |
| Orgânico | `success` outline | Certificação orgânica |
| Etiópia / Brasil / Colômbia | `dark` pill | País de origem |
| Descafeinado | `default` | Tipo especial |
| Edição Limitada | `accent` | Lote pequeno/sazonal |

---

## Anatomia

```
[ • ] [ TEXTO ]          ← com dot de status
[  ⭐  TEXTO  ]          ← com ícone
[    TEXTO    ]          ← padrão
```

### Dot de Status
O dot usa animação `goldPulse` para badges de "Novo" e permanece estático para outros status.

```css
.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}
.badge-dot.pulse {
  animation: goldPulse 2s infinite;
}
```

---

## Acessibilidade

- Usar `role="status"` para badges que indicam estado mutável (estoque)
- `aria-label` quando o contexto visual não é suficiente
- Nunca usar apenas cor para transmitir informação — sempre acompanhar com texto
- Dot decorativo: `aria-hidden="true"`

---

## Não Faça

- ❌ Badge com texto muito longo (máx ~20 chars)
- ❌ Mais de 3 badges em um mesmo card
- ❌ Badge accent para informação negativa (usa error)
- ❌ Badge sem uppercase em tamanho sm (fica ilegível)

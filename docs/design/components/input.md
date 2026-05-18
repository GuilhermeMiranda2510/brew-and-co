# Componente: Input

**Arquivo:** `components/ui/Input.tsx`

## Visão Geral

Campos de formulário são pontos de fricção — o design deve reduzi-la ao mínimo. Cada campo é composto por: label, campo, mensagem de ajuda/erro. O gold-500 como cor de foco cria consistência com o accent da marca.

---

## Variantes

### Text Input
Campo de texto single-line padrão.

```
┌─────────────────────────────────────────┐
│  Label *                                │
│ ┌─────────────────────────────────────┐ │
│ │  Placeholder ou valor               │ │
│ └─────────────────────────────────────┘ │
│  Texto de ajuda opcional               │
└─────────────────────────────────────────┘
```

### Search Input
Input com ícone de busca integrado.

```
│ ┌──────────────────────────────────────┐ │
│ │  🔍  Buscar cafés, origens...        │ │
│ └──────────────────────────────────────┘ │
```

### Textarea
Campo de texto multi-linha.

```
│ ┌─────────────────────────────────────┐ │
│ │  Mensagem...                        │ │
│ │                                     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│  0 / 500 caracteres                    │
```

### Select
Seleção de uma opção de uma lista.

```
│ ┌───────────────────────────── ▾ ─────┐ │
│ │  Selecione a torra                  │ │
│ └─────────────────────────────────────┘ │
```

### Quantity Input
Para quantidade de produtos.

```
│ ┌────────────────────────────────────┐ │
│ │  [−]      2      [+]              │ │
│ └────────────────────────────────────┘ │
```

---

## Estados

### Default
```
Border:      1px solid input-border (cream-400)
Background:  input-bg (branco)
Text:        fg (espresso-950)
Placeholder: fg-subtle (espresso-300)
```

### Hover
```
Border:      1px solid espresso-300
```

### Focus
```
Border:      2px solid input-ring (gold-500)
Box-shadow:  0 0 0 3px rgba(212, 168, 67, 0.15)
Outline:     none (substituído pelo box-shadow)
```

### Filled (tem valor)
```
Border:      1px solid espresso-300 (ligeiramente mais escuro)
```

### Error
```
Border:      2px solid error (#DC2626)
Box-shadow:  0 0 0 3px rgba(220, 38, 38, 0.12)
```

### Disabled
```
Background:  cream-100 (mais sutil)
Text:        fg-subtle
Cursor:      not-allowed
```

### Read-only
```
Background:  cream-50
Border:      1px solid cream-300
Cursor:      default
```

---

## Specs do Campo

```
Height:         44px (h-11)
Padding:        0 16px (px-4)
Border-radius:  8px (rounded-md)
Font:           DM Sans, text-base
Font-weight:    400
Transition:     border 150ms, box-shadow 150ms
```

---

## Label

```
Font:        DM Sans
Weight:      500 (medium)
Size:        text-sm (14px)
Color:       espresso-800 (light) / cream-300 (dark)
Gap:         6px abaixo da label (gap-1.5)
Required:    * em gold-500 (aria-required="true" no campo)
```

---

## Mensagem de Ajuda / Erro

```
Font:       DM Sans
Weight:     400
Size:       text-xs (12px)
Gap:        4px abaixo do campo

Helper:     fg-muted (espresso-400)
Error:      error (#DC2626) + ícone ⚠️
Success:    success (#059669) + ícone ✓
```

---

## Props

```tsx
// Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:       string
  helperText?:  string
  error?:       string
  success?:     string
  leftIcon?:    React.ReactNode
  rightIcon?:   React.ReactNode
  required?:    boolean
  fullWidth?:   boolean
}

// Textarea
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?:       string
  helperText?:  string
  error?:       string
  maxLength?:   number
  showCount?:   boolean
  rows?:        number
}
```

---

## Uso

```tsx
import { Input } from '@/components/ui'

// Campo simples
<Input
  label="Nome completo"
  placeholder="Seu nome"
  required
/>

// Com erro
<Input
  label="E-mail"
  type="email"
  placeholder="seu@email.com"
  error="E-mail inválido"
  required
/>

// Search
<Input
  type="search"
  placeholder="Buscar cafés, origens, torradores..."
  leftIcon={<Search size={16} />}
/>

// Com ajuda
<Input
  label="CEP"
  placeholder="00000-000"
  helperText="Usado para calcular o frete"
/>

// Desabilitado
<Input
  label="Código do pedido"
  value="NAT-2024-001847"
  disabled
/>
```

---

## Formulário de Exemplo (Checkout)

```
Nome                    [________________________________]
E-mail                  [________________________________]
CPF                     [________________________________]

Endereço de Entrega
CEP                     [__________]  [Buscar]
Rua                     [________________________________]
Número     Complemento  [______]      [________________]
Bairro                  [________________________________]
Cidade                  Estado        [________________]  [__]

Método de Pagamento
○ Cartão de Crédito
○ Pix
○ Boleto

[          FINALIZAR PEDIDO          ]
```

---

## Acessibilidade

- Toda `<input>` tem `<label>` associada via `htmlFor` ou wrapper implícito
- `aria-required="true"` nos campos obrigatórios
- `aria-invalid="true"` e `aria-describedby` apontando para a mensagem de erro
- `aria-describedby` apontando para o helper text quando presente
- Placeholder **não substitui** a label — são complementares
- Ícones decorativos: `aria-hidden="true"`

---

## Não Faça

- ❌ Label apenas como placeholder (desaparece no foco)
- ❌ Campo sem `name` em formulários submetidos ao servidor
- ❌ Erro apenas por mudança de cor (sempre adicionar ícone + texto)
- ❌ Required sem indicador visual (* ou texto "Obrigatório")
- ❌ Autocomplete desabilitado sem justificativa (prejudica UX)

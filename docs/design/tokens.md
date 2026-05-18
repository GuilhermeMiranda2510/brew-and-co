# Design Tokens

Todos os tokens são definidos em `app/globals.css` via `@theme` (Tailwind CSS v4) e ficam disponíveis tanto como utilitários Tailwind quanto como custom properties CSS.

---

## Como Usar

### Via Tailwind CSS (recomendado em componentes)
```tsx
// Cor
<div className="bg-espresso-950 text-cream-100">

// Sombra
<div className="shadow-lg">

// Border radius
<button className="rounded-xl">
```

### Via CSS Custom Properties (recomendado em globals/animações)
```css
.meu-componente {
  background: var(--color-gold-500);
  box-shadow: var(--shadow-gold);
  transition: all var(--duration-base) var(--ease-default);
}
```

### Via Variáveis Semânticas (recomendado para theming)
```css
.meu-componente {
  background: var(--bg);
  color: var(--fg);
  border-color: var(--border);
}
```

---

## Tokens de Cor

### Paleta Espresso

| Token | Valor | Uso Principal |
|-------|-------|---------------|
| `--color-espresso-50` | `#FAF6F3` | Backgrounds muito claros |
| `--color-espresso-100` | `#F2E9E3` | Hover states em light |
| `--color-espresso-200` | `#E0CEBC` | Bordas sutis |
| `--color-espresso-300` | `#C9A98B` | Texto muito muted |
| `--color-espresso-400` | `#B08560` | Texto muted |
| `--color-espresso-500` | `#8B6040` | Texto secundário |
| `--color-espresso-600` | `#6B3315` | **Mahogany** — bordas, elementos mid |
| `--color-espresso-700` | `#4A2010` | Dark backgrounds secundários |
| `--color-espresso-800` | `#3D1A08` | **Roast** — dark alt bg |
| `--color-espresso-900` | `#2A1005` | Dark card background |
| `--color-espresso-950` | `#1A0A04` | **Espresso** — texto principal, dark bg |

### Paleta Gold

| Token | Valor | Uso Principal |
|-------|-------|---------------|
| `--color-gold-50` | `#FDF9EC` | Background accent muito sutil |
| `--color-gold-100` | `#FAF0CC` | Background accent sutil |
| `--color-gold-200` | `#F3DD94` | Accent claro |
| `--color-gold-300` | `#EBC85A` | Accent médio-claro |
| `--color-gold-400` | `#E2B433` | **Accent dark mode** |
| `--color-gold-500` | `#D4A843` | **ACCENT PRINCIPAL** — botões, ícones |
| `--color-gold-600` | `#B88C2A` | Hover do accent |
| `--color-gold-700` | `#8F6B1A` | Accent escuro |
| `--color-gold-800` | `#6B4E12` | Borda accent |
| `--color-gold-900` | `#4A340A` | — |
| `--color-gold-950` | `#2C1E05` | — |

### Paleta Cream

| Token | Valor | Uso Principal |
|-------|-------|---------------|
| `--color-cream-50` | `#FDFCFA` | Background card (light) |
| `--color-cream-100` | `#FAF7F1` | **Background principal (light)** |
| `--color-cream-200` | `#F5EFE4` | Background secundário |
| `--color-cream-300` | `#EDE4D4` | Bordas sutis (light) |
| `--color-cream-400` | `#E0D2BC` | Bordas (light) |
| `--color-cream-500` | `#CEBCA2` | Texto muted (dark) |
| `--color-cream-600` | `#B09A82` | Texto muted médio |
| `--color-cream-700` | `#8C7B65` | — |
| `--color-cream-800` | `#695C4C` | — |
| `--color-cream-900` | `#463D32` | — |
| `--color-cream-950` | `#231F19` | — |

### Cores Semânticas

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-success` | `#059669` | Confirmações, sucesso |
| `--color-warning` | `#D97706` | Alertas, baixo estoque |
| `--color-error` | `#DC2626` | Erros, cancelamentos |

---

## Tokens Semânticos (Theming)

Estes tokens mudam entre light/dark mode automaticamente:

| Token | Light | Dark |
|-------|-------|------|
| `--bg` | `cream-100` | `espresso-950` |
| `--bg-muted` | `cream-200` | `espresso-800` |
| `--bg-subtle` | `cream-50` | `espresso-900` |
| `--fg` | `espresso-950` | `cream-100` |
| `--fg-muted` | `espresso-600` | `cream-400` |
| `--fg-subtle` | `espresso-400` | `cream-600` |
| `--accent` | `gold-500` | `gold-400` |
| `--accent-hover` | `gold-600` | `gold-300` |
| `--border` | `cream-400` | `espresso-700` |
| `--card-bg` | `cream-50` | `espresso-900` |
| `--input-bg` | `#FFFFFF` | `espresso-800` |
| `--nav-bg` | `espresso-950` | `espresso-950` |

---

## Tokens de Tipografia

| Token | Valor | Uso |
|-------|-------|-----|
| `--font-display` | `'Josefin Sans', sans-serif` | Títulos, logo, headings |
| `--font-body` | `'DM Sans', sans-serif` | Corpo, UI, labels |
| `--font-mono` | `'JetBrains Mono', monospace` | Código, preços |

### Escala de Tamanho

| Token | Valor | px equivalente |
|-------|-------|----------------|
| `--text-display` | `clamp(3rem, 6vw, 4.5rem)` | 48–72px |
| `--text-h1` | `clamp(2.25rem, 4vw, 3.5rem)` | 36–56px |
| `--text-h2` | `clamp(1.75rem, 3vw, 2.5rem)` | 28–40px |
| `--text-h3` | `clamp(1.375rem, 2.5vw, 2rem)` | 22–32px |
| `--text-h4` | `1.5rem` | 24px |
| `--text-h5` | `1.25rem` | 20px |
| `--text-h6` | `1rem` | 16px |
| `--text-lg` | `1.125rem` | 18px |
| `--text-base` | `1rem` | 16px |
| `--text-sm` | `0.875rem` | 14px |
| `--text-xs` | `0.75rem` | 12px |
| `--text-label` | `0.6875rem` | 11px |

### Letter Spacing

| Token | Valor | Uso |
|-------|-------|-----|
| `--tracking-tighter` | `-0.04em` | Display grande |
| `--tracking-tight` | `-0.02em` | H1, H2 |
| `--tracking-normal` | `0em` | Body |
| `--tracking-wide` | `0.04em` | — |
| `--tracking-wider` | `0.08em` | — |
| `--tracking-widest` | `0.16em` | Labels uppercase, marca |

---

## Tokens de Espaçamento

Base: `4px` (0.25rem)

| Token CSS | Tailwind equiv. | px |
|-----------|----------------|-----|
| — | `p-0.5`, `m-0.5` | 2px |
| — | `p-1`, `m-1` | 4px |
| — | `p-2`, `m-2` | 8px |
| — | `p-3`, `m-3` | 12px |
| — | `p-4`, `m-4` | 16px |
| — | `p-5`, `m-5` | 20px |
| — | `p-6`, `m-6` | 24px |
| — | `p-8`, `m-8` | 32px |
| — | `p-10`, `m-10` | 40px |
| — | `p-12`, `m-12` | 48px |
| — | `p-16`, `m-16` | 64px |
| — | `p-20`, `m-20` | 80px |
| — | `p-24`, `m-24` | 96px |

---

## Tokens de Border Radius

| Token | Valor | Tailwind | Uso |
|-------|-------|----------|-----|
| `--radius-none` | `0` | `rounded-none` | — |
| `--radius-xs` | `0.125rem` | `rounded-xs` | Tags pequenas |
| `--radius-sm` | `0.25rem` | `rounded-sm` | Badges, chips |
| `--radius-md` | `0.5rem` | `rounded-md` | Inputs, botões sm |
| `--radius-lg` | `0.75rem` | `rounded-lg` | Botões, cards sm |
| `--radius-xl` | `1rem` | `rounded-xl` | Cards |
| `--radius-2xl` | `1.5rem` | `rounded-2xl` | Cards destacados |
| `--radius-3xl` | `2rem` | `rounded-3xl` | Hero cards |
| `--radius-full` | `9999px` | `rounded-full` | Pills, avatares |

---

## Tokens de Sombra

| Token | Uso |
|-------|-----|
| `--shadow-xs` | Hover sutil em elementos flat |
| `--shadow-sm` | Cards padrão, inputs |
| `--shadow-md` | Cards elevados, dropdowns |
| `--shadow-lg` | Modais, popovers |
| `--shadow-xl` | Elementos flutuantes máximos |
| `--shadow-gold` | Botões primários com glow dourado |
| `--shadow-inner` | Inputs pressionados, estados recessed |

---

## Tokens de Animação

### Duração

| Token | Valor | Uso |
|-------|-------|-----|
| `--duration-instant` | `75ms` | Feedback imediato (ripple, flash) |
| `--duration-fast` | `150ms` | Hover, focus |
| `--duration-base` | `200ms` | Transições padrão |
| `--duration-slow` | `300ms` | Entrada de modais, slides |
| `--duration-slower` | `500ms` | Page transitions, hero animations |

### Easing

| Token | Curva | Uso |
|-------|-------|-----|
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Maioria das transições |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Saída de elementos |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Entrada de elementos |
| `--ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Micro-interações delicadas |
| `--ease-smooth` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Scrolls, parallax |

---

## Tokens de Z-Index

| Token | Valor | Uso |
|-------|-------|-----|
| `--z-behind` | `-1` | Pseudo-elementos de fundo |
| `--z-base` | `0` | Elementos normais |
| `--z-above` | `10` | Elementos levemente elevados |
| `--z-dropdown` | `100` | Dropdowns, menus |
| `--z-sticky` | `200` | Header sticky, bottom bar |
| `--z-overlay` | `300` | Overlay de modal |
| `--z-modal` | `400` | Modal/dialog |
| `--z-toast` | `500` | Notificações toast |
| `--z-tooltip` | `600` | Tooltips |

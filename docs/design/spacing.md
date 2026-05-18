# Espaçamento & Layout

## Sistema de Espaçamento

Base unit: **4px** (0.25rem). Todo espaçamento é múltiplo de 4px.

O Tailwind CSS v4 usa a escala padrão (`spacing-*`) que segue este padrão.

---

## Escala de Espaçamento

| Token | rem | px | Tailwind | Uso |
|-------|-----|-----|----------|-----|
| 0 | 0 | 0 | `p-0` | Reset |
| 0.5 | 0.125rem | 2px | `p-0.5` | Micro gaps (icon padding) |
| 1 | 0.25rem | 4px | `p-1` | Gap entre ícone e texto |
| 2 | 0.5rem | 8px | `p-2` | Padding interno compacto |
| 3 | 0.75rem | 12px | `p-3` | Padding badge, chip |
| 4 | 1rem | 16px | `p-4` | Padding button sm, card tight |
| 5 | 1.25rem | 20px | `p-5` | — |
| 6 | 1.5rem | 24px | `p-6` | Padding card padrão |
| 8 | 2rem | 32px | `p-8` | Padding card grande, section tight |
| 10 | 2.5rem | 40px | `p-10` | — |
| 12 | 3rem | 48px | `p-12` | Padding section |
| 16 | 4rem | 64px | `p-16` | Padding section grande |
| 20 | 5rem | 80px | `p-20` | Section vertical |
| 24 | 6rem | 96px | `p-24` | Section vertical grande |
| 32 | 8rem | 128px | `p-32` | Hero padding vertical |
| 40 | 10rem | 160px | `p-40` | Hero padding máximo |

---

## Densidades de Componente

### Compacto (tight)
Para espaços com muita informação (tabelas, listas densas, dropdowns).
```
padding: 8px 12px   (py-2 px-3)
gap:     4px–8px    (gap-1 a gap-2)
```

### Padrão (default)
Para a maioria dos componentes UI.
```
padding: 12px 16px  (py-3 px-4)
gap:     8px–12px   (gap-2 a gap-3)
```

### Confortável (comfortable)
Para cards de conteúdo e formulários.
```
padding: 16px 24px  (py-4 px-6)
gap:     12px–16px  (gap-3 a gap-4)
```

### Espaçoso (spacious)
Para seções de destaque e hero.
```
padding: 32px 40px  (py-8 px-10)
gap:     24px–32px  (gap-6 a gap-8)
```

---

## Grid & Containers

### Container Principal

```css
max-width: 1280px   (max-w-screen-xl)
padding:   0 24px   (px-6)
margin:    0 auto   (mx-auto)

/* Responsivo */
@media (min-width: 640px)  { padding: 0 32px; }
@media (min-width: 1024px) { padding: 0 48px; }
```

### Grid de Colunas

| Contexto | Colunas | Gap |
|----------|---------|-----|
| Mobile | 1 | 16px |
| Tablet (≥640px) | 2 | 24px |
| Desktop (≥1024px) | 3 | 24px |
| Wide (≥1280px) | 4 | 32px |

```tsx
// Grid de produtos
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 xl:gap-8">

// Grid de features (2 colunas)
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

// Grid editorial (texto + imagem)
<div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12">
```

---

## Breakpoints

Usando os breakpoints padrão do Tailwind:

| Prefixo | Min-width | Dispositivo |
|---------|-----------|-------------|
| `sm:` | 640px | Tablet pequeno |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop small |
| `xl:` | 1280px | Desktop |
| `2xl:` | 1536px | Wide |

---

## Espaçamento Vertical de Seções

Seções da página devem ter espaçamento vertical consistente:

```
Mobile:   py-12 (48px topo e base)
Tablet:   py-16 (64px)
Desktop:  py-20 (80px)
Hero:     py-24 md:py-32 (96px–128px)
```

Exemplo:
```tsx
<section className="py-12 md:py-16 lg:py-20">
```

---

## Espaçamento de Componentes

### Botões

```
height sm:     32px  (h-8)
height md:     40px  (h-10)
height lg:     48px  (h-12)

padding sm:    0 12px  (px-3)
padding md:    0 20px  (px-5)
padding lg:    0 28px  (px-7)

gap icon:      6px  (gap-1.5)
border-radius: 8px  (rounded-md)
```

### Cards

```
padding sm:    16px  (p-4)
padding md:    24px  (p-6)
padding lg:    32px  (p-8)

border-radius: 12px–16px  (rounded-xl)
gap interna:   12px–16px  (gap-3–4)
```

### Inputs

```
height:        44px  (h-11)
padding:       0 16px  (px-4)
border-radius: 8px  (rounded-md)
gap label:     6px  (gap-1.5)
gap helper:    4px  (gap-1)
```

### Navigation

```
height:        64px  (h-16)
padding x:     24px–48px
gap items:     32px  (gap-8)
```

---

## Regras de Espaçamento

1. **Nunca usar valores fora da escala** — sem `margin: 7px`, sempre `8px` ou `6px`
2. **Relação visual** — elementos relacionados têm menos espaço entre si do que com elementos externos
3. **Respiro de seção** — toda seção precisa de pelo menos `py-12` vertical
4. **Consistência de densidade** — um card e sua versão hover têm o mesmo padding (sem mudar espaçamento no hover)
5. **Sem overflow horizontal** — containers sempre com `overflow-hidden` quando necessário

---

## Composição Espacial

### Proximidade (Gestalt)

```
Título do card
↕ 4px
Subtítulo / categoria     ← Proximidade forte

↕ 16px                    ← Separação clara

Descrição do produto...   ← Bloco separado
```

### Hierarquia Espacial

```
Page Section
  ↕ 80px
Page Section
  
  Container
    ↕ 48px
  Container
  
    Grid Item
      ↕ 24px
    Grid Item
    
      Card (padding 24px interno)
```

---

## Flexbox Comum

```tsx
// Stack vertical
<div className="flex flex-col gap-4">

// Row com alinhamento
<div className="flex items-center gap-3">

// Space between
<div className="flex items-center justify-between">

// Centered
<div className="flex items-center justify-center">

// Card body
<div className="flex flex-col gap-3 p-6">
```

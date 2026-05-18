# Componente: Navigation

**Arquivo:** `components/ui/Navigation.tsx`

## Visão Geral

A navegação principal usa fundo `espresso-950` em todas as situações — light e dark mode. É o elemento de ancoragem escuro que contrasta com os fundos claros do conteúdo. Logo aparece em branco/creme à esquerda, links centralizados, ações à direita.

---

## Layout Desktop

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  [NATCOFFEE logo]    Cardápio   Origens   Nossa História         │
│                      ──────────────────────────────   [🔍] [🛒2]│
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
     ↑                      ↑                           ↑
  Logo (esq)           Links (centro)               Ações (dir)
```

**Specs Desktop:**
- Height: `64px` (`h-16`)
- Background: `espresso-950`
- Padding x: `24px–48px` dependendo do container
- Font: Josefin Sans, `text-sm`, `font-600`, uppercase, `tracking-widest`
- Link color: `cream-100`
- Link hover: `gold-400` com underline sutil
- Link active (página atual): `gold-400`
- Ícones de ação: `cream-100` → `gold-400` no hover

---

## Layout Mobile

```
┌──────────────────────────────────┐
│  [NATCOFFEE]                [☰] │  ← Header
└──────────────────────────────────┘

                    ↓ menu aberto

┌──────────────────────────────────┐
│  [NATCOFFEE]                [✕] │
├──────────────────────────────────┤
│                                  │
│  CARDÁPIO                   →    │
│  ORIGENS                    →    │
│  NOSSA HISTÓRIA             →    │
│                                  │
│  ─────────────────────────────   │
│                                  │
│  [🔍] Buscar                     │
│  [🛒] Carrinho (2)               │
│                                  │
└──────────────────────────────────┘
```

**Specs Mobile:**
- Hamburger: `rounded-md`, padding `p-2`, ícone `20×20`
- Drawer: `position: fixed`, `inset: 0`, slide from left ou full-screen
- Drawer bg: `espresso-950`
- Links mobile: `text-h5`, cream-100, `py-4` entre links
- Overlay: `rgba(26, 10, 4, 0.7)` + `backdrop-filter: blur(4px)`

---

## Estados da Nav

### Transparent (topo da página, hero)
Quando o hero é escuro, a nav pode ser `transparent` inicialmente.
```
Background:   transparent
Border:       none
Shadow:       none
```

### Default (scrollada ou páginas sem hero)
```
Background:   espresso-950
Border-bottom: 1px solid espresso-800
Shadow:        shadow-md
```

### Sticky
A nav vira sticky após scroll de ~80px do topo.
```
position:     sticky
top:          0
z-index:      var(--z-sticky)
transition:   background 200ms, shadow 200ms
```

---

## Link States

```
Default:   cream-300, no underline
Hover:     gold-400, underline 1px solid gold-500
Active:    gold-400, font-weight: 700
Focus:     outline 2px solid gold-400, outline-offset 2px
Current:   gold-400, possivelmente com indicador abaixo
```

### Current Page Indicator

```css
/* Linha dourada abaixo do link ativo */
.nav-link.current::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--color-gold-400);
  border-radius: 1px;
}
```

---

## Submenu (Dropdown)

Para "Cardápio" que pode ter subcategorias:

```
Cardápio ▾
  ┌────────────────────────────────────┐
  │  Grãos Especiais                   │
  │  Blends                            │
  │  Cappuccino e Blends Lacteos       │
  │  ─────────────────────────────     │
  │  Equipamentos                      │
  │  Acessórios                        │
  └────────────────────────────────────┘
```

**Specs dropdown:**
- Background: `espresso-900`
- Border: `1px solid espresso-700`
- Border-radius: `rounded-xl`
- Shadow: `shadow-lg`
- Padding: `p-2`
- Items: `py-2.5 px-4`, hover `bg-espresso-800`
- Animation: `scaleIn` 150ms, `transform-origin: top center`

---

## Logo na Nav

```
Font:        Josefin Sans, font-bold
Size:        text-xl (20px)
Color:       cream-100 (sempre)
Letter-spacing: tracking-widest
```

Se usar logo-imagem SVG, usar versão invertida (branca/creme).

---

## Ações da Nav

### Busca
- Ícone: `Search`, `20px`, cream-100
- Hover: gold-400
- Click: abre search overlay full-screen

### Carrinho
- Ícone: `ShoppingBag`, `20px`, cream-100
- Badge com quantidade: `rounded-full`, `bg-gold-500`, `text-espresso-950`, `text-label`, `min-w-[18px]`, `h-[18px]`
- Posição do badge: `top-0 right-0` relativo ao ícone

### Conta (opcional)
- Ícone: `User`, `20px`, cream-100
- Hover: gold-400

---

## Props

```tsx
interface NavigationProps {
  links: NavLink[]
  transparent?: boolean  // para uso sobre hero
  sticky?: boolean       // default: true
}

interface NavLink {
  label: string
  href: string
  children?: NavLink[]   // para submenu
}
```

---

## Uso

```tsx
import { Navigation } from '@/components/ui'

const navLinks = [
  { label: 'Cardápio', href: '/cardapio' },
  { label: 'Origens', href: '/origens' },
  { label: 'Nossa História', href: '/historia' },
]

// No layout
<Navigation links={navLinks} />

// Com hero transparente
<Navigation links={navLinks} transparent />
```

---

## Acessibilidade

- `<nav>` com `aria-label="Navegação principal"`
- Link atual: `aria-current="page"`
- Menu mobile: `aria-expanded`, `aria-controls`, `aria-label`
- Submenu: `role="menu"`, `aria-haspopup="true"`, `aria-expanded`
- Fechar com `Escape`
- Trap focus no mobile drawer
- Skip link: `<a href="#main-content" className="sr-only focus:not-sr-only">Ir para o conteúdo</a>`

---

## Não Faça

- ❌ Nav com fundo claro (cream/white) — sempre espresso-950
- ❌ Mais de 5 itens de navegação principais
- ❌ Links sem indicador de página atual
- ❌ Mobile menu sem possibilidade de fechar com Escape
- ❌ Logo sem texto alternativo quando for imagem

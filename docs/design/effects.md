# Efeitos Visuais

## Sombras

Todas as sombras usam a cor base `espresso-950` com opacidade, nunca cinza neutro. Isso preserva a temperatura quente em toda a interface.

### Escala de Sombra

```
shadow-xs   — Hover sutil, feedback de elevação mínima
shadow-sm   — Card padrão, input em foco
shadow-md   — Card elevado, dropdown, floating button
shadow-lg   — Modal sheet, drawer aberto
shadow-xl   — Overlay máximo, hero card
shadow-gold — Botão primário (glow dourado especial)
shadow-inner — Input pressionado, estado recessed
```

### Valores CSS

```css
--shadow-xs:    0 1px 2px 0 rgba(26, 10, 4, 0.05);
--shadow-sm:    0 2px 8px 0 rgba(26, 10, 4, 0.08),
                0 1px 2px rgba(26, 10, 4, 0.04);
--shadow-md:    0 4px 16px 0 rgba(26, 10, 4, 0.10),
                0 2px 4px rgba(26, 10, 4, 0.06);
--shadow-lg:    0 8px 32px 0 rgba(26, 10, 4, 0.12),
                0 4px 8px rgba(26, 10, 4, 0.06);
--shadow-xl:    0 16px 48px 0 rgba(26, 10, 4, 0.15),
                0 8px 16px rgba(26, 10, 4, 0.08);
--shadow-gold:  0 4px 24px rgba(212, 168, 67, 0.35);
--shadow-inner: inset 0 2px 4px rgba(26, 10, 4, 0.06);
```

### Uso por Componente

| Componente | Estado Padrão | Estado Hover | Estado Ativo |
|------------|--------------|-------------|-------------|
| Card | `shadow-sm` | `shadow-md` | — |
| Button Primary | `shadow-gold` | `shadow-gold` + elevação | sombra reduzida |
| Button Secondary | nenhuma | `shadow-sm` | — |
| Input | nenhuma | — | `shadow-inner` |
| Dropdown | `shadow-lg` | — | — |
| Modal | `shadow-xl` | — | — |
| Navigation | `shadow-md` (sticky) | — | — |

---

## Border Radius

O raio de borda segue uma lógica de **escala por tamanho de componente**: componentes maiores têm raio maior.

### Escala

| Token | Valor | px | Uso |
|-------|-------|-----|-----|
| `rounded-none` | 0 | 0 | Dividers, separators |
| `rounded-xs` | 0.125rem | 2px | Micro tags |
| `rounded-sm` | 0.25rem | 4px | Badges compactos |
| `rounded-md` | 0.5rem | 8px | Inputs, botões sm |
| `rounded-lg` | 0.75rem | 12px | Botões padrão |
| `rounded-xl` | 1rem | 16px | Cards, popovers |
| `rounded-2xl` | 1.5rem | 24px | Cards de destaque |
| `rounded-3xl` | 2rem | 32px | Hero cards, imagens |
| `rounded-full` | 9999px | — | Pills, avatares, ícones circulares |

### Mapeamento por Componente

```
Button sm:      rounded-md (8px)
Button md:      rounded-lg (12px)
Button lg:      rounded-lg (12px)
Button pill:    rounded-full

Input:          rounded-md (8px)
Select:         rounded-md (8px)
Textarea:       rounded-md (8px)

Badge sm:       rounded-sm (4px)
Badge md:       rounded-md (8px)
Badge pill:     rounded-full

Card:           rounded-xl (16px)
Card destaque:  rounded-2xl (24px)
Card hero:      rounded-3xl (32px)

Image (card):   rounded-xl (topo) + 0 (base)
Avatar:         rounded-full
Icon container: rounded-lg ou rounded-full
Modal:          rounded-2xl
Dropdown:       rounded-xl
Tooltip:        rounded-md
```

---

## Bordas

### Espessuras

```
border        → 1px (padrão)
border-2      → 2px (selecionado, ativo)
border-4      → 4px (destaque forte)
```

### Estilos

```css
/* Borda padrão */
border: 1px solid var(--border);

/* Borda forte */
border: 1px solid var(--border-strong);

/* Borda accent */
border: 2px solid var(--accent);

/* Borda ghost (outline button) */
border: 1.5px solid var(--fg);

/* Borda card dark */
border: 1px solid var(--color-espresso-700);

/* Divider decorativo */
border-top: 1px solid var(--border);

/* Linha accent (decoration) */
border-bottom: 2px solid var(--accent);
```

### Separadores Decorativos

Para adicionar personalidade às seções:

```css
/* Linha dourada de destaque */
.divider-gold {
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--color-gold-500) 30%,
    var(--color-gold-300) 70%,
    transparent 100%
  );
  border: none;
}

/* Divider simples */
.divider {
  height: 1px;
  background: var(--border);
}
```

---

## Transições & Animações

### Princípios

1. **Performance:** preferir `transform` e `opacity` — não animar `width`, `height`, `top`, `left`
2. **Duração correta:** hover = 150ms, entrada = 200–300ms, page = 500ms
3. **Easing natural:** nunca `linear` exceto para loops/rotações contínuas
4. **Reduzir movimento:** sempre respeitar `prefers-reduced-motion`

### Transições Padrão

```css
/* Hover básico (cor, sombra, opacidade) */
transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);

/* Transform (elevação, escala) */
transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
            box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1);

/* Entrada de dropdown */
transition: opacity 150ms cubic-bezier(0, 0, 0.2, 1),
            transform 150ms cubic-bezier(0, 0, 0.2, 1);

/* Micro bounce (feedback de clique) */
transition: transform 75ms cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Animações Keyframe

```css
/* Fade in up (entrada de card, modal) */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Fade in (overlay) */
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* Scale in (dropdown, tooltip) */
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
}

/* Shimmer (skeleton loading) */
@keyframes shimmer {
  from { background-position: -200% 0; }
  to   { background-position: 200% 0; }
}

/* Float (hero decoration) */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}

/* Gold pulse (badge accent, notification) */
@keyframes goldPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(212, 168, 67, 0.4); }
  50%       { box-shadow: 0 0 0 8px rgba(212, 168, 67, 0); }
}
```

### Hover States Padrão

```css
/* Card hover */
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

/* Button primary hover */
.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-gold);
}

/* Link hover */
.link:hover {
  color: var(--accent-hover);
}

/* Image hover (zoom dentro do container) */
.img-container:hover img {
  transform: scale(1.04);
}
```

---

## Backgrounds Decorativos

### Textura de Ruído (para hero/sections escuros)

```css
.bg-noise {
  position: relative;
}
.bg-noise::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,..."); /* noise SVG */
  opacity: 0.04;
  pointer-events: none;
}
```

### Mesh Gradient (hero background)

```css
.hero-bg {
  background:
    radial-gradient(ellipse at 20% 50%, rgba(212, 168, 67, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(61, 26, 8, 0.3) 0%, transparent 60%),
    var(--color-espresso-950);
}
```

### Pattern de Pontos (section decoration)

```css
.dot-pattern {
  background-image: radial-gradient(
    circle,
    rgba(212, 168, 67, 0.2) 1px,
    transparent 1px
  );
  background-size: 24px 24px;
}
```

---

## Skeleton Loading

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-cream-200) 25%,
    var(--color-cream-100) 50%,
    var(--color-cream-200) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

/* Dark mode */
[data-theme="dark"] .skeleton {
  background: linear-gradient(
    90deg,
    var(--color-espresso-800) 25%,
    var(--color-espresso-700) 50%,
    var(--color-espresso-800) 75%
  );
  background-size: 200% 100%;
}
```

---

## Focus Ring

```css
/* Focus visível (acessibilidade) */
:focus-visible {
  outline: 2px solid var(--ring);      /* gold-500 */
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Focus ring customizado para componentes */
.focus-ring {
  outline: none;
  box-shadow: 0 0 0 3px rgba(212, 168, 67, 0.4);
}
```

---

## Reducão de Movimento

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Overlay

```css
/* Overlay de modal */
.overlay {
  background: rgba(26, 10, 4, 0.7);    /* espresso com 70% opacidade */
  backdrop-filter: blur(4px);
}

/* Overlay de imagem (card) */
.img-overlay {
  background: linear-gradient(
    to top,
    rgba(26, 10, 4, 0.8) 0%,
    rgba(26, 10, 4, 0.2) 50%,
    transparent 100%
  );
}
```

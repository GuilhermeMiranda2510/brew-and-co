# Componente: Card

**Arquivo:** `components/ui/Card.tsx`

## Visão Geral

Cards são os blocos fundamentais da interface de produto. Eles existem em três contextos principais: produto, editorial e feature. Cada contexto tem proporções e hierarquia de conteúdo diferentes.

---

## Variantes

### Product Card
Para exibição de produtos no catálogo (grãos, blends, equipment).

```
┌────────────────────────┐
│                        │
│       [Imagem]         │  ← aspect-ratio: 4/3, object-cover
│                        │     rounded-xl topo, 0 base
├────────────────────────┤
│ [TORRA MÉDIA]          │  ← label, uppercase, gold-500, text-label
│ Yirgacheffe Natural    │  ← H4, espresso-950
│ Notas de jasmim...     │  ← Body sm, muted, 2 linhas max
│                        │
│ R$ 68,00    [★ 4.8]   │  ← DM Sans 700 | estrelas gold
│ [     VER PRODUTO    ] │  ← Button secondary sm, fullWidth
└────────────────────────┘
```

**Specs:**
- Background: `card-bg`
- Border: `1px solid card-border`
- Border radius: `rounded-2xl`
- Shadow: `shadow-sm` → `shadow-md` no hover
- Hover: `translateY(-4px)`, `shadow-md`
- Transition: `200ms ease-default`
- Imagem overflow: `hidden` com `rounded-2xl` no topo

### Feature Card (dark)
Para destaques editoriais, origem do café, blog posts.

```
┌──────────────────────────────────┐
│                                  │
│           [Imagem]               │  ← Ocupa 100% do card, overlay
│                                  │
│ overlay gradient: bottom → top   │
│                                  │
│  [ETIÓPIA · SINGLE ORIGIN]       │  ← label, gold-400, uppercase
│  Yirgacheffe                     │  ← H3, cream-100, bold
│  A 1.800m de altitude, onde...   │  ← Body sm, cream-300, 3 linhas
│                                  │
│  [Descobrir →]                   │  ← Link com seta, cream
└──────────────────────────────────┘
```

**Specs:**
- Background: `espresso-900` ou imagem com overlay
- Border radius: `rounded-2xl`
- Padding: `p-6` (sobre o overlay)
- Texto: branco/creme (sempre)
- Hover: image scale `1.04` (dentro do overflow:hidden)

### Info Card
Para features, benefícios, USPs — sem imagem.

```
┌─────────────────────────────┐
│  ◈  [Ícone gold]            │  ← Container rounded-xl, gold-100 bg
│                             │
│  Título da Feature          │  ← H5, espresso-950
│  Descrição breve do         │  ← Body sm, muted
│  benefício em 2 linhas.     │
└─────────────────────────────┘
```

**Specs:**
- Background: `card-bg`
- Border: `1px solid card-border`
- Border radius: `rounded-xl`
- Padding: `p-6`
- Ícone: `48px`, container `rounded-xl`, `bg-gold-100`

### Testimonial Card
Para depoimentos e avaliações.

```
┌──────────────────────────────────┐
│  ❝  texto do depoimento aqui... │  ← DM Sans italic, espresso-700
│     completando a citação.      │
│                                  │
│  [Avatar] Nome do Cliente        │  ← DM Sans 600
│           São Paulo, SP          │  ← text-xs, muted
│                                  │
│  ★★★★★                          │  ← gold-400
└──────────────────────────────────┘
```

---

## Props (Componentes)

```tsx
// Card base (primitivo)
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'dark' | 'ghost'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

// Subcomponentes
CardHeader  // topo do card, geralmente imagem
CardBody    // conteúdo principal
CardFooter  // ações do card
CardLabel   // eyebrow label uppercase
```

---

## Uso

```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui'

// Card de produto
<Card>
  <CardHeader>
    <img src="..." alt="Yirgacheffe" className="aspect-[4/3] object-cover" />
  </CardHeader>
  <CardBody>
    <CardLabel>Torra Média · Single Origin</CardLabel>
    <h4>Yirgacheffe Natural</h4>
    <p className="text-sm text-muted">
      Notas de jasmim, mirtilo e chocolate amargo.
    </p>
    <div className="flex items-center justify-between mt-2">
      <span className="font-bold text-lg">R$ 68,00</span>
      <Stars rating={4.8} count={124} />
    </div>
  </CardBody>
  <CardFooter>
    <Button variant="secondary" fullWidth>Ver Produto</Button>
  </CardFooter>
</Card>
```

---

## Estados

```
default   → shadow-sm, border padrão
hover     → translateY(-4px), shadow-md
focus     → outline ring (quando card é focusável)
selected  → border 2px solid accent (em contextos de seleção)
loading   → skeleton shimmer nos content areas
```

---

## Imagens em Cards

```
aspect-ratio: 4/3  → Product cards (padrão)
aspect-ratio: 16/9 → Feature/editorial cards
aspect-ratio: 1/1  → Avatar / profile cards
aspect-ratio: 3/4  → Portrait / story cards
```

Sempre usar `object-fit: cover` e `object-position: center`.
Sempre usar `overflow: hidden` no container da imagem.

---

## Grid de Cards

```tsx
// Catálogo de produtos
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {products.map(p => <ProductCard key={p.id} {...p} />)}
</div>

// Features (2 colunas)
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map(f => <InfoCard key={f.id} {...f} />)}
</div>
```

---

## Acessibilidade

- Cards clicáveis: `<article>` ou `<a>` envolvendo todo o card
- Imagens com `alt` descritivo
- Preço legível: `<span aria-label="Preço: 68 reais">R$ 68,00</span>`
- Rating: `<span aria-label="Avaliação: 4.8 de 5">★★★★☆</span>`
- Cards selecionáveis: `aria-selected`, `role="option"`

---

## Não Faça

- ❌ Card sem altura mínima definida quando sem imagem
- ❌ Texto truncado sem `title` ou tooltip com conteúdo completo
- ❌ Múltiplas ações de igual peso em um card (máx 1 primária)
- ❌ Card feature com texto sem contraste sobre imagem sem overlay
- ❌ Hover sem transição (mudança abrupta)

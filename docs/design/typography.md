# Tipografia

## Fontes da Marca

O sistema usa **duas famílias** com personalidades distintas e complementares.

---

### Josefin Sans — Display & Headings

```
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789 !@#$%&
```

**Origem:** Google Fonts ([josefin-sans](https://fonts.google.com/specimen/Josefin+Sans))
**Carregamento:** `next/font/google`
**Pesos disponíveis:** 100, 200, 300, 400, 600, 700

**Por que Josefin Sans:**
- Geométrica, como a NEXA da referência de marca
- Traços uniformes que funcionam bem em uppercase
- Excelente legibilidade em tamanhos grandes
- Personalidade: confiante, artesanal, contemporânea

**Usos:**
- Todos os headings (H1–H6)
- Wordmark / logotipo tipográfico
- Labels em uppercase
- Hero copy
- Navigation items (uppercase)
- Botão texto (em bold)

---

### DM Sans — Body & UI

```
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789 !@#$%&
```

**Origem:** Google Fonts ([dm-sans](https://fonts.google.com/specimen/DM+Sans))
**Carregamento:** `next/font/google`
**Pesos disponíveis:** 300, 400, 500, 600, 700

**Por que DM Sans:**
- Humanista, amigável — complementa a rigidez geométrica da Josefin
- Excelente legibilidade em body text pequeno
- Optical size functions bem em 14–18px
- Personalidade: calorosa, clara, acessível

**Usos:**
- Texto corrido, parágrafos
- Descrições de produto
- Labels de formulário
- Metadados (data, categoria, autor)
- Preços e números UI
- Tooltips e captions

---

## Carregamento de Fontes (Next.js)

```tsx
// app/layout.tsx
import { Josefin_Sans, DM_Sans } from 'next/font/google'

const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${josefinSans.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

---

## Escala Tipográfica

### Display

```
Font:     Josefin Sans
Weight:   700 (Bold)
Size:     clamp(3rem, 6vw, 4.5rem)  ← 48px → 72px
L-height: 1.1
Tracking: -0.04em (tighter)
Case:     Normal ou UPPERCASE
```

Uso exclusivo: Hero principal, splash screens, landing page above-the-fold.

---

### H1

```
Font:     Josefin Sans
Weight:   700
Size:     clamp(2.25rem, 4vw, 3.5rem)  ← 36px → 56px
L-height: 1.15
Tracking: -0.02em (tight)
```

Uma por página. Título principal da seção de destaque.

---

### H2

```
Font:     Josefin Sans
Weight:   700
Size:     clamp(1.75rem, 3vw, 2.5rem)  ← 28px → 40px
L-height: 1.2
Tracking: -0.02em
```

Títulos de seção principais.

---

### H3

```
Font:     Josefin Sans
Weight:   600
Size:     clamp(1.375rem, 2.5vw, 2rem)  ← 22px → 32px
L-height: 1.25
Tracking: 0
```

Títulos de subseção, títulos de card destaque.

---

### H4

```
Font:     Josefin Sans
Weight:   600
Size:     1.5rem (24px)
L-height: 1.35
Tracking: 0
```

Títulos de card padrão, títulos de accordion, títulos de sidebar.

---

### H5

```
Font:     Josefin Sans
Weight:   600
Size:     1.25rem (20px)
L-height: 1.4
Tracking: 0
```

Sub-títulos de card, títulos de componente menor.

---

### H6 / Section Label

```
Font:     Josefin Sans
Weight:   700
Size:     1rem (16px)
L-height: 1.5
Tracking: +0.16em (widest)
Case:     UPPERCASE
Color:    gold-500 (accent) ou espresso-400 (muted)
```

Eyebrow text, labels de seção acima de H1/H2, categorias.

---

### Body Large

```
Font:     DM Sans
Weight:   400
Size:     1.125rem (18px)
L-height: 1.65
Tracking: 0
```

Lead paragraph, primeiro parágrafo de artigo, descrição de hero.

---

### Body

```
Font:     DM Sans
Weight:   400
Size:     1rem (16px)
L-height: 1.6
Tracking: 0
```

Texto corrido padrão. Maioria do conteúdo editorial.

---

### Body Small

```
Font:     DM Sans
Weight:   400
Size:     0.875rem (14px)
L-height: 1.57
Tracking: 0
```

Metadados, datas, notas de rodapé, texto de legenda de imagem.

---

### Caption / Micro

```
Font:     DM Sans
Weight:   400
Size:     0.75rem (12px)
L-height: 1.5
Tracking: 0
Color:    fg-muted
```

Legendas de imagem, copyright, texto auxiliar mínimo.

---

### Label / Tag

```
Font:     DM Sans (ou Josefin Sans)
Weight:   600
Size:     0.6875rem (11px)
L-height: 1.45
Tracking: +0.16em (widest)
Case:     UPPERCASE
```

Tags de produto, labels de badge, labels de formulário em uppercase.

---

## Pesos e Seus Usos

| Peso | Nome | Uso |
|------|------|-----|
| 300 | Light | Subtítulos em tamanho grande, eyebrow refinado |
| 400 | Regular | Body text, descrições |
| 500 | Medium | UI labels, preços, botões secundários |
| 600 | SemiBold | H3–H5, botões, nav links |
| 700 | Bold | H1–H2, botão primário, destaques |

---

## Medida de Linha (Measure)

A largura ideal de uma coluna de texto é **60–75 caracteres** por linha.

| Contexto | Max-width |
|----------|-----------|
| Artigo / Longo | `65ch` |
| Descrição de produto | `50ch` |
| Heading H1 | `20ch` |
| Card body | `40ch` |
| Caption | sem restrição |

---

## Hierarquia na Prática

### Produto Page

```
[ORIGEM — ETIÓPIA]          ← H6 / label, gold-500, uppercase
Yirgacheffe Natural        ← H1
Notas de jasmim, mirtilo   ← Body Large, muted
e chocolate amargo.

R$ 68,00 / 250g            ← DM Sans 600, espresso-950
★★★★☆ (124 avaliações)    ← Body Small, muted

[ADICIONAR AO CARRINHO]    ← Button primary, gold-500 bg
[FAVORITAR]                ← Button ghost, espresso
```

### Card de Produto

```
[Imagem]
[TORRA MÉDIA]              ← label, uppercase, gold-500
Cerrado Mineiro            ← H4
Chocolate e caramelo       ← Body Small, muted

R$ 45,00                   ← DM Sans 700
[Ver produto →]            ← Body Small, link
```

---

## Boas Práticas

**Faça:**
- Use Josefin Sans em **uppercase** para labels e eyebrow text — é onde ela brilha
- Combine H6 uppercase em gold-500 acima de H1 para criar eyebrow dinâmico
- Mantenha parágrafos com máximo 75ch de largura
- Use `font-weight: 700` para Josefin em tamanhos pequenos (evita parecer light demais)

**Evite:**
- Usar DM Sans em uppercase — perde personalidade
- Texto itálico como estilo decorativo
- Mais de 3 tamanhos de fonte na mesma view
- Josefin Sans em body text (peso e geometria cansam em longos blocos)
- Misturar mais de duas famílias tipográficas

---

## Implementação com Tailwind v4

```tsx
// Heading display
<h1 className="font-display text-h1 font-bold tracking-tight text-espresso-950">
  Café da Montanha
</h1>

// Eyebrow label
<p className="font-display text-label font-bold uppercase tracking-widest text-gold-500">
  Origem Etiópia
</p>

// Body text
<p className="font-body text-base text-espresso-700 leading-relaxed">
  Cultivado a 1.800m de altitude...
</p>

// Caption
<span className="font-body text-xs text-espresso-400">
  Dados de 2024 · NATCOFFEE
</span>
```

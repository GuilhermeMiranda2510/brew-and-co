# NATCOFFEE — Design System

**Versão:** 1.0.0 · **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript 5

> Um sistema de design para uma marca de café de aventura — onde o aroma da montanha encontra o ritual do espresso.

---

## Navegação

| Documento | Descrição |
|-----------|-----------|
| [Marca](./brand.md) | Identidade visual, logo, voz e valores |
| [Tokens](./tokens.md) | Todos os tokens CSS como custom properties |
| [Cores](./color.md) | Paleta completa, semântica e acessibilidade |
| [Tipografia](./typography.md) | Escala de tipos, fontes, hierarquia |
| [Espaçamento](./spacing.md) | Sistema de espaçamento, grid e layout |
| [Efeitos](./effects.md) | Sombras, bordas, raios, animações |
| **Componentes** | |
| [Button](./components/button.md) | Botões — variantes, tamanhos, estados |
| [Card](./components/card.md) | Cards — produto, blog, feature |
| [Badge](./components/badge.md) | Badges e tags |
| [Input](./components/input.md) | Campos de formulário |
| [Navigation](./components/navigation.md) | Barra de navegação |

---

## Princípios de Design

### 1. Autenticidade sobre Perfeição
O café tem imperfeições que são belas — o crema irregular, a névoa do vapor. O design pode ter textura e caráter sem ser imperfeito tecnicamente.

### 2. Calor como Intenção
Cada cor, sombra e espaçamento deve evocar calor. Não a frieza de tech corporativo, mas o aconchego de uma cafeteria na montanha.

### 3. Hierarquia por Contraste
A paleta espresso-dourado funciona em polaridade. Nunca use cores do meio da escala como fundo principal — aposte nos extremos.

### 4. Movimento Deliberado
Animações existem para guiar atenção, não decorar. Uma transição bem colocada vale mais que dez efeitos dispersos.

### 5. Tipografia como Voz
NATCOFFEE fala alto e com confiança (Josefin Sans, uppercase, tracking wide) mas também sussurra com elegância (DM Sans, body size, generoso line-height).

---

## Arquitetura de Implementação

```
app/
└── globals.css          ← Tokens @theme + estilos base

components/
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    ├── Badge.tsx
    ├── Input.tsx
    ├── Navigation.tsx
    └── index.ts         ← Barrel export

docs/
└── design/
    ├── index.md         ← Este arquivo
    ├── brand.md
    ├── tokens.md
    ├── color.md
    ├── typography.md
    ├── spacing.md
    ├── effects.md
    ├── components/
    │   ├── button.md
    │   ├── card.md
    │   ├── badge.md
    │   ├── input.md
    │   └── navigation.md
    └── references/
        └── 1.png        ← Referência da marca
```

---

## Stack & Convenções

- **Tailwind v4:** tokens definidos via `@theme` em `globals.css` — não usar `tailwind.config.js`
- **Componentes:** React functional components com TypeScript + `cva` para variantes quando aplicável
- **Fontes:** `next/font/google` — Josefin Sans (display) + DM Sans (body)
- **Dark mode:** via atributo `data-theme="dark"` no `<html>` — não usar `prefers-color-scheme` automaticamente
- **Acessibilidade:** todos os componentes devem ter `aria-*` adequados e foco visível

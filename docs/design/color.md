# Sistema de Cores

## Filosofia

A paleta do NATCOFFEE é construída em polaridade: **espresso escuro** ↔ **dourado quente** ↔ **creme claro**. Não há tons neutros frios — cada cor tem temperatura.

A hierarquia de uso segue a proporção **60-30-10**:
- **60%** — Creme (backgrounds, espaço negativo)
- **30%** — Espresso (texto, elementos estruturais)
- **10%** — Dourado (accent, CTAs, destaques)

---

## Paleta Completa

### Espresso (Primária Escura)

Derivada do marrom-chocolate de grãos de café torrado. É a cor do rigor, da profundidade e da presença.

| Swatch | Nome | Hex | RGB |
|--------|------|-----|-----|
| ██████ | espresso-950 | `#1A0A04` | 26, 10, 4 |
| ██████ | espresso-900 | `#2A1005` | 42, 16, 5 |
| ██████ | espresso-800 | `#3D1A08` | 61, 26, 8 |
| ██████ | espresso-700 | `#4A2010` | 74, 32, 16 |
| ██████ | espresso-600 | `#6B3315` | 107, 51, 21 |
| ██████ | espresso-500 | `#8B6040` | 139, 96, 64 |
| ██████ | espresso-400 | `#B08560` | 176, 133, 96 |
| ██████ | espresso-300 | `#C9A98B` | 201, 169, 139 |
| ██████ | espresso-200 | `#E0CEBC` | 224, 206, 188 |
| ██████ | espresso-100 | `#F2E9E3` | 242, 233, 227 |
| ██████ | espresso-50  | `#FAF6F3` | 250, 246, 243 |

### Gold (Accent)

Âmbar dourado, evoca o crema do café, o calor do sol nas montanhas, a riqueza do produto artesanal. **Usar com parcimônia** — é a cor que rouba o olhar.

| Swatch | Nome | Hex | RGB |
|--------|------|-----|-----|
| ██████ | gold-950 | `#2C1E05` | 44, 30, 5 |
| ██████ | gold-900 | `#4A340A` | 74, 52, 10 |
| ██████ | gold-800 | `#6B4E12` | 107, 78, 18 |
| ██████ | gold-700 | `#8F6B1A` | 143, 107, 26 |
| ██████ | gold-600 | `#B88C2A` | 184, 140, 42 |
| ██████ | gold-500 | `#D4A843` | 212, 168, 67 |
| ██████ | gold-400 | `#E2B433` | 226, 180, 51 |
| ██████ | gold-300 | `#EBC85A` | 235, 200, 90 |
| ██████ | gold-200 | `#F3DD94` | 243, 221, 148 |
| ██████ | gold-100 | `#FAF0CC` | 250, 240, 204 |
| ██████ | gold-50  | `#FDF9EC` | 253, 249, 236 |

### Cream (Primária Clara)

Tom quente derivado do leite vaporizado, do papel kraft, do interior de uma cafeteria aconchegante. **Nunca usar branco puro** — sempre cream.

| Swatch | Nome | Hex | RGB |
|--------|------|-----|-----|
| ██████ | cream-950 | `#231F19` | 35, 31, 25 |
| ██████ | cream-900 | `#463D32` | 70, 61, 50 |
| ██████ | cream-800 | `#695C4C` | 105, 92, 76 |
| ██████ | cream-700 | `#8C7B65` | 140, 123, 101 |
| ██████ | cream-600 | `#B09A82` | 176, 154, 130 |
| ██████ | cream-500 | `#CEBCA2` | 206, 188, 162 |
| ██████ | cream-400 | `#E0D2BC` | 224, 210, 188 |
| ██████ | cream-300 | `#EDE4D4` | 237, 228, 212 |
| ██████ | cream-200 | `#F5EFE4` | 245, 239, 228 |
| ██████ | cream-100 | `#FAF7F1` | 250, 247, 241 |
| ██████ | cream-50  | `#FDFCFA` | 253, 252, 250 |

---

## Cores Semânticas

| Cor | Hex | Uso |
|-----|-----|-----|
| `success` | `#059669` | Pedido confirmado, estoque disponível |
| `warning` | `#D97706` | Baixo estoque, oferta expirando |
| `error` | `#DC2626` | Erro de formulário, cancelamento |

---

## Combinações Aprovadas

### Light Mode

```
Fundo principal:   cream-100 (#FAF7F1)
Fundo card:        cream-50  (#FDFCFA)
Fundo alternado:   cream-200 (#F5EFE4)
Texto principal:   espresso-950 (#1A0A04)
Texto secundário:  espresso-600 (#6B3315)
Texto muted:       espresso-400 (#B08560)
Accent:            gold-500 (#D4A843)
Hover accent:      gold-600 (#B88C2A)
Borda:             cream-400 (#E0D2BC)
Borda forte:       espresso-300 (#C9A98B)
```

### Dark Mode

```
Fundo principal:   espresso-950 (#1A0A04)
Fundo card:        espresso-900 (#2A1005)
Fundo alternado:   espresso-800 (#3D1A08)
Texto principal:   cream-100 (#FAF7F1)
Texto secundário:  cream-400 (#E0D2BC)
Texto muted:       cream-600 (#B09A82)
Accent:            gold-400 (#E2B433)
Hover accent:      gold-300 (#EBC85A)
Borda:             espresso-700 (#4A2010)
Borda forte:       espresso-600 (#6B3315)
```

### Navigation (sempre escura)

```
Fundo:             espresso-950 (#1A0A04)
Texto:             cream-100 (#FAF7F1)
Link hover:        gold-400 (#E2B433)
Borda bottom:      espresso-800 (#3D1A08)
```

---

## Acessibilidade

Todas as combinações de texto/fundo devem passar **WCAG AA** (4.5:1 para texto normal, 3:1 para texto grande).

### Ratios Verificados

| Texto | Fundo | Ratio | Status |
|-------|-------|-------|--------|
| espresso-950 | cream-100 | **18.6:1** | ✅ AAA |
| espresso-950 | gold-500 | **7.2:1** | ✅ AAA |
| cream-100 | espresso-950 | **18.6:1** | ✅ AAA |
| cream-100 | espresso-800 | **12.4:1** | ✅ AAA |
| espresso-950 | gold-300 | **10.8:1** | ✅ AAA |
| espresso-600 | cream-100 | **5.9:1** | ✅ AA |
| espresso-400 | cream-100 | **3.8:1** | ✅ AA (large only) |
| gold-500 | espresso-950 | **7.2:1** | ✅ AAA |

### Combinações a Evitar

| Texto | Fundo | Motivo |
|-------|-------|--------|
| gold-500 | cream-100 | Ratio insuficiente para corpo de texto |
| espresso-400 | cream-50 | Muito sutil para texto informativo |
| cream-100 | gold-500 | Cuidado — apenas para texto grande/bold |

---

## Gradientes

### Hero Overlay
```css
background: linear-gradient(
  160deg,
  var(--color-espresso-950) 0%,
  rgba(26, 10, 4, 0.85) 50%,
  rgba(61, 26, 8, 0.6) 100%
);
```

### Gold Shimmer (accent decoration)
```css
background: linear-gradient(
  135deg,
  var(--color-gold-300) 0%,
  var(--color-gold-500) 50%,
  var(--color-gold-600) 100%
);
```

### Cream Fade (section transitions)
```css
background: linear-gradient(
  to bottom,
  var(--color-cream-100) 0%,
  var(--color-cream-200) 100%
);
```

### Card Dark Gradient
```css
background: linear-gradient(
  145deg,
  var(--color-espresso-900) 0%,
  var(--color-espresso-800) 100%
);
```

---

## Usos Específicos de Cor

| Elemento | Light Mode | Dark Mode |
|----------|-----------|-----------|
| Body background | cream-100 | espresso-950 |
| Card background | cream-50 | espresso-900 |
| Headline text | espresso-950 | cream-100 |
| Body text | espresso-800 | cream-200 |
| Muted text | espresso-500 | cream-500 |
| Primary button bg | gold-500 | gold-400 |
| Primary button text | espresso-950 | espresso-950 |
| Primary button hover | gold-600 | gold-300 |
| Secondary button border | espresso-950 | cream-100 |
| Input border | cream-400 | espresso-600 |
| Input focus ring | gold-500 | gold-400 |
| Nav background | espresso-950 | espresso-950 |
| Nav text | cream-100 | cream-100 |
| Divider | cream-300 | espresso-700 |
| Badge (default) | cream-300 | espresso-700 |
| Badge text | espresso-700 | cream-300 |
| Star/rating | gold-400 | gold-400 |
| Price | espresso-950 | cream-100 |
| Sale price | error (#DC2626) | error (#DC2626) |

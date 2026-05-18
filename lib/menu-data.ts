export type MenuBadge = "popular" | "house-favourite" | "new" | null

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number       // em centavos de libra
  pexelsImage: string
  badge: MenuBadge
}

export type MenuCategory = "espresso" | "cold-drinks" | "food"

export interface MenuSection {
  id: MenuCategory
  label: string
  items: MenuItem[]
}

export function formatPrice(pence: number): string {
  return `£${(pence / 100).toFixed(2)}`
}

export function badgeLabel(badge: MenuBadge): string {
  const map: Record<NonNullable<MenuBadge>, string> = {
    popular: "Popular",
    "house-favourite": "Favorito da Casa",
    new: "Novo",
  }
  return badge ? map[badge] : ""
}

export const menuSections: MenuSection[] = [
  {
    id: "espresso",
    label: "Bebidas de Espresso",
    items: [
      {
        id: "single-espresso",
        name: "Espresso Simples",
        description: "Um único shot extraído lentamente com nossos grãos Yirgacheffe torrados semanalmente. Crema dourada intensa, acidez cítrica e finalização de chocolate amargo.",
        price: 295,
        pexelsImage: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "double-espresso",
        name: "Espresso Duplo",
        description: "Dois shots encorpados para quando um não é suficiente. Crema densa, amargor equilibrado e um finalização longa e aconchegante.",
        price: 350,
        pexelsImage: "https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "house-cappuccino",
        name: "Cappuccino da Casa",
        description: "Um cappuccino italiano clássico 1:1:1 — espresso duplo, leite com microespuma densa, sem xaropes, sem atalhos. Exatamente como deve ser.",
        price: 425,
        pexelsImage: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "house-favourite",
      },
      {
        id: "flat-white",
        name: "Flat White",
        description: "Ristretto duplo com leite vaporizado aveludado em proporção menor — mais intenso que um latte, mais suave que um macchiato.",
        price: 450,
        pexelsImage: "https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "honey-latte",
        name: "Latte com Mel",
        description: "Espresso duplo com leite integral vaporizado e uma colher generosa de mel silvestre britânico. Adoçado pela natureza, não pela fábrica.",
        price: 475,
        pexelsImage: "https://images.pexels.com/photos/373888/pexels-photo-373888.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "vanilla-macchiato",
        name: "Macchiato de Baunilha",
        description: "Um shot de espresso coberto com uma colherada de espuma firme e extrato puro de baunilha de Madagáscar. Pequeno, potente e aromático.",
        price: 440,
        pexelsImage: "https://images.pexels.com/photos/1799414/pexels-photo-1799414.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "dark-mocha",
        name: "Mocha Escuro",
        description: "Espresso duplo com chocolate amargo 70% dissolvido no leite integral vaporizado. Para quem merece uma recompensa de verdade.",
        price: 495,
        pexelsImage: "https://images.pexels.com/photos/684776/pexels-photo-684776.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "house-favourite",
      },
    ],
  },
  {
    id: "cold-drinks",
    label: "Bebidas Geladas",
    items: [
      {
        id: "nitro-cold-brew",
        name: "Cold Brew Nitro",
        description: "Cold brew macerado por 18 horas, depois infundido com nitrogênio e servido da torneira. Textura aveludada, zero açúcar, naturalmente adocicado.",
        price: 525,
        pexelsImage: "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "iced-latte",
        name: "Latte Gelado",
        description: "Espresso duplo resfriado rapidamente e servido com gelo e leite integral frio. Refrescante, crocante e irresistível.",
        price: 450,
        pexelsImage: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "salted-caramel-cold-brew",
        name: "Cold Brew com Caramelo Salgado",
        description: "Cold brew concentrado com calda de caramelo artesanal e uma pitada de flor de sal Maldon. Servido com cubos de gelo cortados à mão.",
        price: 510,
        pexelsImage: "https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "iced-matcha-latte",
        name: "Latte de Matcha Gelado",
        description: "Matcha japonês de grau ceremonial batido em tigela de bambu e emulsionado com leite de aveia frio sobre gelo. Para os aventureiros além do café.",
        price: 495,
        pexelsImage: "https://images.pexels.com/photos/3678074/pexels-photo-3678074.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "new",
      },
      {
        id: "espresso-frappe",
        name: "Frappé de Espresso",
        description: "Espresso duplo batido com gelo, leite e baunilha até ficar perfeitamente cremoso. Coberto com chantilly artesanal e cacau em pó.",
        price: 550,
        pexelsImage: "https://images.pexels.com/photos/4109743/pexels-photo-4109743.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "espresso-tonic",
        name: "Tônica de Espresso",
        description: "Um espresso gelado derramado sobre água tônica com gelo e raspas de laranja. Amargo, efervescente e surpreendentemente delicioso.",
        price: 480,
        pexelsImage: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "new",
      },
      {
        id: "iced-chocolate",
        name: "Chocolate Gelado",
        description: "Chocolate belga 54% derretido e resfriado, servido com leite integral e gelo. Rico, encorpado e sem pedir desculpas por ser indulgente.",
        price: 460,
        pexelsImage: "https://images.pexels.com/photos/3621483/pexels-photo-3621483.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
    ],
  },
  {
    id: "food",
    label: "Comidas",
    items: [
      {
        id: "ham-gruyere-croissant",
        name: "Croissant de Presunto & Gruyère",
        description: "Croissant folhado assado diariamente recheado com presunto cozido italiano, queijo Gruyère suíço e mostarda Dijon. Tostado até dourar profundamente.",
        price: 695,
        pexelsImage: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "smoked-beef-brioche",
        name: "Brioche de Carne Defumada",
        description: "Pão brioche com carne bovina defumada em fogo baixo e lento, rúcula selvagem, creme de raiz-forte e cebola roxa em conserva. O prato que os clientes fiéis sempre pedem.",
        price: 1050,
        pexelsImage: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "house-favourite",
      },
      {
        id: "pesto-chicken-wrap",
        name: "Wrap de Frango ao Pesto",
        description: "Frango grelhado marinado em ervas com pesto de manjericão fresco, tomates cereja assados e mozzarella de búfala em tortilla de trigo.",
        price: 875,
        pexelsImage: "https://images.pexels.com/photos/3184188/pexels-photo-3184188.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
      {
        id: "burrata-focaccia",
        name: "Focaccia de Burrata e Tomate Assado",
        description: "Focaccia assada em pedra com burrata cremosa, tomates cereja assados lentamente, azeite extravirgem e folhas de manjericão fresco.",
        price: 950,
        pexelsImage: "https://images.pexels.com/photos/3944282/pexels-photo-3944282.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "house-favourite",
      },
      {
        id: "salmon-bagel",
        name: "Bagel de Salmão Defumado Escandinavo",
        description: "Bagel de gergelim com cream cheese de ervas, salmão defumado norueguês, alcaparras, fitas de pepino e endro fresco.",
        price: 1095,
        pexelsImage: "https://images.pexels.com/photos/3756523/pexels-photo-3756523.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: "popular",
      },
      {
        id: "caprese-ciabatta",
        name: "Ciabatta Caprese",
        description: "Ciabatta artesanal tostada com mozzarella de búfala fresca, tomates italianos maduros, manjericão e redução de balsâmico envelhecido.",
        price: 795,
        pexelsImage: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800",
        badge: null,
      },
    ],
  },
]

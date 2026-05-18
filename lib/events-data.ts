export interface CafeEvent {
  id: string
  title: string
  date: string        // ISO "YYYY-MM-DD"
  time: string        // "HH:MM – HH:MM"
  description: string
  pexelsImage: string
  badge?: string
}

export function formatEventDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
}

export const upcomingEvents: CafeEvent[] = [
  {
    id: "open-mic-jun",
    title: "Noite de Palco Aberto",
    date: "2026-06-05",
    time: "19:00 – 22:00",
    description:
      "Nossa amada noite de palco aberto está de volta — toda sexta-feira à noite. Poetas, cantores, comediantes. Venha só ou traga seu número.",
    pexelsImage:
      "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800",
    badge: "Entrada Gratuita",
  },
  {
    id: "latte-art-jun",
    title: "Workshop de Latte Art",
    date: "2026-06-07",
    time: "10:00 – 12:00",
    description:
      "Aprenda a texturizar o leite e fazer latte art em uma sessão prática e intimista com nosso barista-chefe Tom. Nenhuma experiência necessária.",
    pexelsImage:
      "https://images.pexels.com/photos/6802983/pexels-photo-6802983.jpeg?auto=compress&cs=tinysrgb&w=800",
    badge: "£18 por pessoa",
  },
  {
    id: "origins-tasting-jun",
    title: "Degustação de Origens",
    date: "2026-06-21",
    time: "10:30 – 12:00",
    description:
      "Cupping lado a lado de grãos de origem única da Etiópia, Colômbia e Guatemala. Guiado pela Clara. Toda manhã de sábado.",
    pexelsImage:
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800",
    badge: "£12 por pessoa",
  },
]

const navLinks = [
  { label: 'Cardápio', href: '/menu' },
  { label: 'Sobre', href: '/about' },
]

export default function Footer() {
  return (
    <footer className="bg-espresso-950 border-t border-espresso-800">
      <div className="mx-auto max-w-screen-xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Marca */}
        <div>
          <p className="font-display text-xl font-bold tracking-widest uppercase text-cream-100">
            Brew &amp; Co
          </p>
          <p className="text-cream-500 text-sm mt-3 leading-relaxed max-w-xs">
            Café especial e comida de temporada no coração de Shoreditch, Londres.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              aria-label="Instagram"
              className="text-cream-600 hover:text-gold-400 transition-colors duration-fast"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Navegação */}
        <nav aria-label="Navegação do rodapé">
          <p className="text-label text-gold-500 mb-4 font-display font-bold uppercase tracking-widest">
            Explorar
          </p>
          <ul className="flex flex-col gap-3">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-cream-400 hover:text-cream-100 text-sm transition-colors duration-fast"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Endereço */}
        <address className="not-italic">
          <p className="text-label text-gold-500 mb-4 font-display font-bold uppercase tracking-widest">
            Nos Encontre
          </p>
          <p className="text-cream-400 text-sm leading-loose">
            14 Redchurch Street
            <br />
            Shoreditch
            <br />
            London E2 7DD
            <br />
            <a
              href="tel:+442071234567"
              className="hover:text-cream-100 transition-colors duration-fast"
            >
              +44 (0)20 7123 4567
            </a>
          </p>
          <p className="text-cream-600 text-xs mt-4">
            Seg–Sex: 07:30 – 18:00
            <br />
            Sáb–Dom: 08:00 – 17:00
          </p>
        </address>
      </div>

      <div className="border-t border-espresso-800 py-6 px-6 text-center">
        <p className="text-cream-700 text-xs">
          &copy; {new Date().getFullYear()} Brew &amp; Co. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

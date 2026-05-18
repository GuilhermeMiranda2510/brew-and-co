'use client'

import React from 'react'

interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}

interface NavigationProps {
  links: NavLink[]
  transparent?: boolean
  cartCount?: number
  logoHref?: string
  logoText?: string
}

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M3 5h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2zm0 4h14a1 1 0 010 2H3a1 1 0 010-2z" clipRule="evenodd" />
  </svg>
)

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
)

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <circle cx="9" cy="9" r="6" />
    <path d="M13.5 13.5L17 17" strokeLinecap="round" />
  </svg>
)

const BagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d="M6 9V7a4 4 0 018 0v2" strokeLinecap="round" />
    <rect x="3" y="9" width="14" height="9" rx="2" />
  </svg>
)

export const Navigation = ({
  links,
  transparent = false,
  cartCount = 0,
  logoHref = '/',
  logoText = 'NATCOFFEE',
}: NavigationProps) => {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    if (!transparent) return
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [transparent])

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isVisible = !transparent || scrolled

  return (
    <>
      <header
        className={[
          'sticky top-0 z-[200] h-16 w-full',
          'transition-all duration-base ease-default',
          isVisible
            ? 'bg-espresso-950 shadow-md border-b border-espresso-800'
            : 'bg-transparent border-b border-transparent',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="mx-auto flex h-full max-w-screen-xl items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <a
            href={logoHref}
            className="font-display text-xl font-bold tracking-widest uppercase text-cream-100 transition-colors duration-fast hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
            aria-label={`${logoText} — Home`}
          >
            {logoText}
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm font-semibold uppercase tracking-widest text-cream-300 transition-colors duration-fast hover:text-gold-400 relative group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-gold-500 rounded-full transition-all duration-base group-hover:w-full"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              aria-label="Buscar"
              className="p-2 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-espresso-800 transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <SearchIcon />
            </button>
            <button
              aria-label={`Carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
              className="relative p-2 rounded-lg text-cream-300 hover:text-gold-400 hover:bg-espresso-800 transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <BagIcon />
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-gold-500 text-espresso-950 font-display text-[10px] font-bold leading-none px-1"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile: search + basket + menu toggle */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              aria-label="Buscar"
              className="p-2 rounded-lg text-cream-300 hover:text-gold-400 transition-colors duration-fast"
            >
              <SearchIcon />
            </button>
            <button
              aria-label={`Carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
              className="relative p-2 rounded-lg text-cream-300 hover:text-gold-400 transition-colors duration-fast"
            >
              <BagIcon />
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-gold-500 text-espresso-950 font-display text-[10px] font-bold leading-none px-1"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
            <button
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 rounded-lg text-cream-100 hover:text-gold-400 hover:bg-espresso-800 transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[300] lg:hidden"
          onClick={(e) => { if (e.target === e.currentTarget) setMobileOpen(false) }}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-espresso-950/70 backdrop-blur-sm"
            aria-hidden="true"
          />
          {/* Drawer */}
          <nav
            id="mobile-nav"
            aria-label="Mobile menu"
            className="absolute top-16 left-0 right-0 bottom-0 bg-espresso-950 border-t border-espresso-800 flex flex-col px-6 pt-8 pb-12 gap-2 overflow-y-auto"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-lg font-semibold uppercase tracking-widest text-cream-200 py-4 border-b border-espresso-800 last:border-0 flex items-center justify-between hover:text-gold-400 transition-colors duration-fast"
              >
                {link.label}
                <span aria-hidden="true" className="text-espresso-500 text-base">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}

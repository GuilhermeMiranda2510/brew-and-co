import type { Metadata } from 'next'
import { Navigation } from '@/components/ui/Navigation'
import Footer from '@/components/Footer'
import MenuTabs from '@/components/MenuTabs'
import { menuSections } from '@/lib/menu-data'

export const metadata: Metadata = { title: 'Cardápio' }

const navLinks = [
  { label: 'Cardápio', href: '/menu' },
  { label: 'Sobre', href: '/about' },
]

export default function MenuPage() {
  return (
    <>
      <Navigation
        logoText="BREW & CO"
        logoHref="/"
        transparent={false}
        links={navLinks}
      />

      {/* ── Menu Hero ── */}
      <section
        style={{
          background: 'var(--color-espresso-950)',
          padding: '7rem 1.5rem 4.5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Faint radial glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 60% 50% at 50% 110%, rgba(212,168,67,0.09), transparent)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />
        <div className="mx-auto max-w-2xl" style={{ position: 'relative', zIndex: 1 }}>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-500)',
              marginBottom: '1.25rem',
            }}
          >
            Nosso Cardápio
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: 'var(--color-cream-50)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
            }}
          >
            Feito com cuidado,
            <br />servido com carinho.
          </h1>
          <div
            className="gold-rule"
            style={{ maxWidth: '120px', margin: '1.5rem auto' }}
          />
          <p
            style={{
              color: 'var(--color-cream-500)',
              fontSize: '0.9375rem',
              lineHeight: 1.65,
              maxWidth: '38ch',
              margin: '0 auto',
            }}
          >
            Tudo preparado fresquinho na nossa cozinha na Redchurch Street — do primeiro espresso à última migalha.
          </p>
        </div>
      </section>

      {/* ── Menu Tabs + Grid ── */}
      <div className="bg-cream-50 min-h-screen">
        <MenuTabs menuSections={menuSections} />
      </div>

      <Footer />
    </>
  )
}

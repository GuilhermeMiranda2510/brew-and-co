import type { Metadata } from 'next'
import Image from 'next/image'
import { Navigation } from '@/components/ui/Navigation'
import { FeatureCard } from '@/components/ui/Card'
import HomeClient from '@/components/HomeClient'
import Footer from '@/components/Footer'
import { menuSections, formatPrice } from '@/lib/menu-data'
import { upcomingEvents, formatEventDate } from '@/lib/events-data'

export const metadata: Metadata = {
  title: 'Brew & Co — Café Especial, Shoreditch',
}

const navLinks = [
  { label: 'Cardápio', href: '/menu' },
  { label: 'Sobre', href: '/about' },
]

const popularItems = menuSections
  .flatMap((s) => s.items)
  .filter((i) => i.badge === 'popular')
  .slice(0, 4)

export default function HomePage() {
  return (
    <>
      <Navigation
        logoText="BREW & CO"
        logoHref="/"
        transparent
        links={navLinks}
      />

      {/* ── Hero ── */}
      <section
        className="grain relative min-h-screen flex items-center -mt-16"
        style={{ overflow: 'hidden' }}
      >
        <Image
          src="https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Brew & Co interior — warm café atmosphere in Shoreditch"
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        {/* Gradient overlay — heavier on left to let text breathe */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(26,10,4,0.92) 0%, rgba(26,10,4,0.7) 50%, rgba(26,10,4,0.3) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Hero content — left-aligned editorial layout */}
        <div
          className="relative z-10 w-full mx-auto max-w-screen-xl px-8 sm:px-16"
          style={{ animation: 'fadeIn 0.9s ease-out both' }}
        >
          {/* Gold vertical rule */}
          <div
            className="mb-6"
            style={{
              width: '1px',
              height: '4rem',
              background: 'linear-gradient(to bottom, transparent, var(--color-gold-500), transparent)',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-400)',
              marginBottom: '1.25rem',
            }}
          >
            Shoreditch, Londres
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(4.5rem, 13vw, 10rem)',
              letterSpacing: '-0.045em',
              lineHeight: 0.88,
              color: 'var(--color-cream-50)',
              textTransform: 'uppercase',
            }}
          >
            BREW
            <br />
            &amp; CO
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--color-cream-400)',
              lineHeight: 1.65,
              marginTop: '2rem',
              maxWidth: '28ch',
            }}
          >
            Café especial, comida fresca,
            <br />e uma recepção calorosa — todo dia.
          </p>
          <HomeClient />
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-8 sm:left-16 flex flex-col items-center gap-3"
          style={{ opacity: 0.55 }}
          aria-hidden="true"
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.5rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--color-cream-500)',
              writingMode: 'vertical-rl',
              marginBottom: '0.25rem',
            }}
          >
            Role
          </span>
          {/* Animated gold pulse line */}
          <div
            style={{
              width: '1px',
              height: '48px',
              background: 'linear-gradient(to bottom, var(--color-gold-500), transparent)',
              animation: 'pulseGold 1.8s ease-in-out infinite',
            }}
          />
        </div>
      </section>

      {/* ── Our Favourites ── */}
      <section style={{ background: 'var(--color-espresso-950)', padding: '6rem 1.5rem' }}>
        <div className="mx-auto max-w-screen-xl">
          {/* Section header */}
          <div style={{ marginBottom: '3rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.6875rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-500)',
                marginBottom: '0.75rem',
              }}
            >
              Da Nossa Cozinha &amp; Bar
            </p>
            <div className="flex items-end justify-between gap-4">
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                  color: 'var(--color-cream-50)',
                }}
              >
                Nossos Favoritos
              </h2>
              <a
                href="/menu"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.6875rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--color-cream-600)',
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--color-gold-600)',
                  paddingBottom: '2px',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                Cardápio Completo →
              </a>
            </div>
            <div
              className="gold-rule"
              style={{ marginTop: '1.25rem', maxWidth: '80px' }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularItems.map((item, index) => (
              <a
                key={item.id}
                href="/menu"
                className="menu-card group block rounded-xl overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, var(--color-espresso-900), var(--color-espresso-800))',
                  border: '1px solid rgba(255,255,255,0.06)',
                  textDecoration: 'none',
                  animation: `fadeSlideUp 0.45s ease-out ${index * 80}ms both`,
                }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                  <Image
                    src={item.pexelsImage}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover menu-card-img"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(26,10,4,0.72) 0%, transparent 55%)',
                    }}
                  />
                  <div className="absolute bottom-3 right-4" style={{ zIndex: 10 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '1.15rem',
                        color: 'var(--color-cream-50)',
                        textShadow: '0 1px 6px rgba(0,0,0,0.6)',
                      }}
                    >
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '1rem 1.1rem 1.1rem' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      letterSpacing: '-0.01em',
                      color: 'var(--color-cream-50)',
                      lineHeight: 1.25,
                      marginBottom: '0.35rem',
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--color-cream-600)',
                      lineHeight: 1.55,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
                <div
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--color-gold-500) 30%, var(--color-gold-300) 70%, transparent)',
                    transitionDuration: '200ms',
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's On ── */}
      <section style={{ background: 'var(--color-espresso-900)', padding: '6rem 1.5rem' }}>
        <div className="mx-auto max-w-screen-xl">
          <div style={{ marginBottom: '3rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.6875rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-500)',
                marginBottom: '0.75rem',
              }}
            >
              Eventos &amp; Novidades
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                letterSpacing: '-0.03em',
                lineHeight: 0.95,
                color: 'var(--color-cream-100)',
              }}
            >
              O Que Rola Por Aqui
            </h2>
            <p
              style={{
                color: 'var(--color-cream-500)',
                fontSize: '0.9375rem',
                marginTop: '0.75rem',
                maxWidth: '44ch',
                lineHeight: 1.65,
              }}
            >
              Palco aberto toda sexta. Degustação de café toda manhã de sábado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <FeatureCard
                key={event.id}
                imageSrc={event.pexelsImage}
                imageAlt={event.title}
                label={event.badge ?? formatEventDate(event.date)}
                title={event.title}
                description={`${event.time} — ${event.description}`}
                ctaLabel="Saiba mais →"
                style={{ minHeight: '380px' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Visit Banner ── */}
      <section
        style={{
          background: 'linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))',
          padding: '5rem 1.5rem',
        }}
      >
        <div className="mx-auto max-w-screen-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                letterSpacing: '-0.03em',
                color: 'var(--color-espresso-950)',
                lineHeight: 1.1,
              }}
            >
              Venha nos visitar.
            </h2>
            <p
              style={{
                color: 'var(--color-espresso-700)',
                fontSize: '0.9375rem',
                marginTop: '0.5rem',
              }}
            >
              14 Redchurch Street, Shoreditch — abrimos às 07:30 todos os dias.
            </p>
          </div>
          <a
            href="/about"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '3rem',
              padding: '0 2rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              background: 'var(--color-espresso-950)',
              color: 'var(--color-cream-100)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              transition: 'background 150ms ease',
            }}
          >
            Nossa História →
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}

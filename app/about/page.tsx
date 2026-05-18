import type { Metadata } from 'next'
import Image from 'next/image'
import { Navigation } from '@/components/ui/Navigation'
import { CardLabel } from '@/components/ui/Card'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Sobre Nós' }

const navLinks = [
  { label: 'Cardápio', href: '/menu' },
  { label: 'Sobre', href: '/about' },
]

const CoffeeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 8h1a4 4 0 010 8h-1" />
    <path d="M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8z" />
    <line x1="6" y1="2" x2="6" y2="4" />
    <line x1="10" y1="2" x2="10" y2="4" />
    <line x1="14" y1="2" x2="14" y2="4" />
  </svg>
)

const PeopleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </svg>
)

const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 20A7 7 0 014 13c0-5.5 4-9 9-9a9 9 0 019 9c0 3.5-2 6.5-5 8" />
    <path d="M11 20c-2.5-2.5-3-7-3-7s4.5.5 7 3" />
  </svg>
)

export default function AboutPage() {
  return (
    <>
      <Navigation
        logoText="BREW & CO"
        logoHref="/"
        transparent={false}
        links={navLinks}
      />

      {/* ── About Hero ── */}
      <section className="grain relative min-h-[70vh] flex items-end" style={{ overflow: 'hidden' }}>
        <Image
          src="https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Interior aconchegante do Brew & Co em Shoreditch"
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(26,10,4,0.95) 0%, rgba(26,10,4,0.55) 45%, rgba(26,10,4,0.15) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-8 sm:px-16 pb-16">
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-400)',
              marginBottom: '1rem',
            }}
          >
            Nossa História
          </p>
          <div
            style={{
              width: '1px',
              height: '3rem',
              background: 'linear-gradient(to bottom, transparent, var(--color-gold-500), transparent)',
              marginBottom: '1.25rem',
            }}
          />
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: 'var(--color-cream-50)',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              letterSpacing: '-0.04em',
              lineHeight: 0.92,
              animation: 'fadeSlideUp 0.7s ease-out 0.1s both',
            }}
          >
            Um Copo,
            <br />Um Cantinho,
            <br />Uma Comunidade
          </h1>
        </div>
      </section>

      {/* ── Founders' Story ── */}
      <section className="bg-cream-50 py-24 px-6" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Watermark year */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-1rem',
            bottom: '-2rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(8rem, 20vw, 18rem)',
            letterSpacing: '-0.06em',
            color: 'var(--color-espresso-950)',
            opacity: 0.04,
            lineHeight: 1,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          2019
        </div>
        <div className="mx-auto max-w-screen-xl grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center" style={{ position: 'relative', zIndex: 1 }}>
          {/* Photo */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg order-2 md:order-1">
            <Image
              src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Clara e James, fundadores do Brew & Co"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          {/* Text */}
          <div className="order-1 md:order-2 flex flex-col gap-6">
            <div>
              <CardLabel className="mb-2">Fundada em 2019</CardLabel>
              <h2
                className="font-display font-bold text-espresso-950"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}
              >
                Clara &amp; James
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-espresso-700 text-base leading-relaxed">
              <p>
                O Brew &amp; Co nasceu de um aperto de mão entre dois amigos de infância que foram parar em extremos opostos do mundo do café. Clara Whitmore passou seis anos como compradora de cafés especiais em Bermondsey, viajando entre Etiópia, Colômbia e Guatemala — construindo relações com produtores e aprendendo a história por trás de cada colheita. James Okafor cresceu em Hackney, se formou como chef e descobriu sua paixão pela precisão e pelo ritual em um pequeno bar de espresso onde o leite estava sempre na temperatura certa.
              </p>
              <p>
                No inverno de 2019, Clara encontrou um espaço estreito de estilo vitoriano na Redchurch Street — pequeno demais para a maioria, mas perfeito para eles. Passaram três meses pintando as paredes, garimpando móveis de segunda mão no Brick Lane e calibrando sua primeira máquina de espresso. Em 14 de março de 2020, três dias antes do primeiro lockdown, abriram as portas.
              </p>
              <p>
                O que aconteceu depois surpreendeu a todos, incluindo eles mesmos. Vizinhos que nunca tinham se falado passaram a fazer fila juntos para pegar café para viagem. Artistas, escritores e trabalhadores da construção entravam pela mesma porta. Quando as restrições foram levantadas, os clientes habituais voltaram — e trouxeram seus amigos. O Brew &amp; Co havia se tornado algo que nem Clara nem James tinham planejado: um bar de bairro de verdade.
              </p>
              <p>
                Hoje, Clara ainda seleciona pessoalmente cada grão que usamos, e James ainda aprova cada prato que sai da cozinha. Nada chega aqui por acidente — e nada sai sem valer a pena.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="h-px flex-1 bg-cream-400" aria-hidden="true" />
              <p className="font-display text-label font-bold uppercase tracking-widest text-espresso-400">
                Fund. 2019 · Shoreditch
              </p>
              <div className="h-px flex-1 bg-cream-400" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section
        className="grain"
        style={{
          background: 'var(--color-espresso-950)',
          padding: '6rem 1.5rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative large quote mark */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(12rem, 25vw, 22rem)',
            lineHeight: 1,
            color: 'var(--color-gold-500)',
            opacity: 0.06,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          &ldquo;
        </div>
        <div className="mx-auto max-w-2xl text-center" style={{ position: 'relative', zIndex: 1 }}>
          <div className="gold-rule" style={{ maxWidth: '60px', margin: '0 auto 2rem' }} />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: 'var(--color-cream-100)',
              fontSize: 'clamp(1.375rem, 2.5vw, 2rem)',
              letterSpacing: '-0.02em',
              lineHeight: 1.35,
              fontStyle: 'italic',
            }}
          >
            &ldquo;Cada xícara que servimos deve ser boa o suficiente para você notar, e honesta o suficiente para você confiar.&rdquo;
          </p>
          <div className="gold-rule" style={{ maxWidth: '60px', margin: '2rem auto 1.5rem' }} />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-500)',
            }}
          >
            — Clara Whitmore &amp; James Okafor
          </p>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ background: 'var(--color-espresso-950)', padding: '6rem 1.5rem' }}>
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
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
              O Que Defendemos
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                letterSpacing: '-0.03em',
                color: 'var(--color-cream-50)',
              }}
            >
              Mais do que café
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <CoffeeIcon />,
                title: 'Café Especial',
                description:
                  'Cada grão que usamos é rastreável até sua fazenda. Clara compra diretamente de produtores que visitou pessoalmente — sem intermediários, sem mistérios. A data de torra está sempre na embalagem.',
              },
              {
                icon: <PeopleIcon />,
                title: 'Comunidade em Primeiro',
                description:
                  'O Brew & Co é um café de bairro, não uma marca. Palco aberto nas sextas, degustações de café nos sábados e café filtrado gratuito para os trabalhadores do NHS de Shoreditch.',
              },
              {
                icon: <LeafIcon />,
                title: 'Sustentabilidade',
                description:
                  'Embalagens compostáveis, leite de aveia em todos os pedidos sem custo extra e relações de comércio direto que apoiam salários justos na origem. Trabalhamos para atingir zero desperdício em aterros até 2027.',
              },
            ].map(({ icon, title, description }, i) => (
              <div
                key={title}
                style={{
                  background: 'linear-gradient(145deg, var(--color-espresso-900), var(--color-espresso-800))',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '1rem',
                  padding: '2rem',
                  animation: `fadeSlideUp 0.45s ease-out ${i * 100}ms both`,
                }}
              >
                <div
                  style={{
                    color: 'var(--color-gold-400)',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '0.75rem',
                    background: 'rgba(212,168,67,0.1)',
                  }}
                >
                  {icon}
                </div>
                <h5
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.125rem',
                    color: 'var(--color-cream-50)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {title}
                </h5>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-cream-600)',
                    lineHeight: 1.65,
                  }}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery strip ── */}
      <section style={{ background: 'var(--color-espresso-950)', padding: '1.5rem 1.5rem' }}>
        <div className="mx-auto max-w-screen-xl grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            {
              src: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600',
              alt: 'Arte em cappuccino no Brew & Co',
              label: 'Cappuccino Art',
            },
            {
              src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
              alt: 'Comida fresca da nossa cozinha',
              label: 'Nossa Cozinha',
            },
            {
              src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
              alt: 'Shot de espresso',
              label: 'Espresso Puro',
            },
            {
              src: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600',
              alt: 'Noite de palco aberto no Brew & Co',
              label: 'Palco Aberto',
            },
          ].map(({ src, alt, label }) => (
            <div
              key={src}
              className="group relative overflow-hidden"
              style={{ aspectRatio: '1/1', borderRadius: '0.5rem' }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform"
                style={{ transition: 'transform 600ms cubic-bezier(0.25,0.46,0.45,0.94)' }}
              />
              {/* Hover overlay with label */}
              <div
                className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(to top, rgba(26,10,4,0.8) 0%, transparent 60%)',
                  transition: 'opacity 250ms ease',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.625rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold-400)',
                  }}
                >
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

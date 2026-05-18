'use client'

import { useState } from 'react'
import Image from 'next/image'
import { type MenuSection, formatPrice, badgeLabel } from '@/lib/menu-data'

interface MenuTabsProps {
  menuSections: MenuSection[]
}

export default function MenuTabs({ menuSections }: MenuTabsProps) {
  const [active, setActive] = useState<string>(menuSections[0]?.id ?? '')

  const activeSection = menuSections.find((s) => s.id === active) ?? menuSections[0]

  return (
    <div style={{ background: 'var(--color-espresso-950)', minHeight: '100vh' }}>
      {/* Sticky tab bar */}
      <div
        className="sticky"
        style={{
          top: '4rem',
          zIndex: 200,
          background: 'rgba(26, 10, 4, 0.97)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(184, 140, 42, 0.18)',
        }}
      >
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="flex overflow-x-auto" style={{ gap: 0, scrollbarWidth: 'none' }}>
            {menuSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActive(section.id)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.625rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  padding: '1.25rem 1.75rem',
                  position: 'relative',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color:
                    active === section.id
                      ? 'var(--color-cream-50)'
                      : 'var(--color-cream-600)',
                  transition: 'color 150ms ease',
                }}
                onMouseEnter={(e) => {
                  if (active !== section.id)
                    e.currentTarget.style.color = 'var(--color-cream-300)'
                }}
                onMouseLeave={(e) => {
                  if (active !== section.id)
                    e.currentTarget.style.color = 'var(--color-cream-600)'
                }}
              >
                {section.label}
                {active === section.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: '1.75rem',
                      right: '1.75rem',
                      height: '2px',
                      background:
                        'linear-gradient(90deg, transparent, var(--color-gold-500), transparent)',
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div
          style={{
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, var(--color-gold-500) 30%, var(--color-gold-300) 70%, transparent)',
            opacity: 0.25,
          }}
        />
      </div>

      {/* Items grid */}
      <div className="mx-auto max-w-screen-xl px-6" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
        {/* Section heading */}
        <div style={{ marginBottom: '2.5rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-500)',
              marginBottom: '0.5rem',
            }}
          >
            {activeSection.label}
          </p>
          <div
            style={{
              width: '3rem',
              height: '1px',
              background:
                'linear-gradient(90deg, var(--color-gold-500), var(--color-gold-300), transparent)',
            }}
          />
        </div>

        <div key={activeSection.id} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '1.25rem', animation: 'fadeIn 0.3s ease-out both' }}>
          {activeSection.items.map((item, index) => (
            <div
              key={item.id}
              className="menu-card group"
              style={{
                position: 'relative',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                cursor: 'default',
                background: 'linear-gradient(145deg, var(--color-espresso-900), var(--color-espresso-800))',
                border: '1px solid rgba(255,255,255,0.055)',
                animation: `fadeSlideUp 0.45s ease-out ${index * 60}ms both`,
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={item.pexelsImage}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover menu-card-img"
                />
                {/* Bottom scrim */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(26,10,4,0.75) 0%, rgba(26,10,4,0.1) 45%, transparent 70%)',
                  }}
                />
                {/* Badge */}
                {item.badge && (
                  <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 10 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '0.5625rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '0.2rem',
                        background:
                          item.badge === 'new'
                            ? 'var(--color-warning)'
                            : 'var(--color-gold-500)',
                        color: 'var(--color-espresso-950)',
                      }}
                    >
                      {badgeLabel(item.badge)}
                    </span>
                  </div>
                )}
                {/* Price on image */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '0.75rem',
                    right: '1rem',
                    zIndex: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1.35rem',
                      color: 'var(--color-cream-50)',
                      textShadow: '0 1px 6px rgba(0,0,0,0.65)',
                    }}
                  >
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.0625rem',
                    letterSpacing: '-0.015em',
                    color: 'var(--color-cream-50)',
                    lineHeight: 1.25,
                    marginBottom: '0.4rem',
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--color-cream-600)',
                    lineHeight: 1.6,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {item.description}
                </p>
              </div>

              {/* Hover gold bottom accent */}
              <div
                className="opacity-0 group-hover:opacity-100"
                style={{
                  height: '2px',
                  background:
                    'linear-gradient(90deg, transparent, var(--color-gold-500) 30%, var(--color-gold-300) 70%, transparent)',
                  transition: 'opacity 200ms ease',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

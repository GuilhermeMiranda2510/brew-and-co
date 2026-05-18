'use client'

import { useState } from 'react'
import BookingModal from '@/components/BookingModal'

export default function HomeClient() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          marginTop: '2.5rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Gold bar button — sharp, architectural */}
        <button
          onClick={() => setModalOpen(true)}
          style={{
            background: 'var(--color-gold-500)',
            color: 'var(--color-espresso-950)',
            padding: '1rem 2.5rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.6875rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            border: 'none',
            borderRadius: 0,
            cursor: 'pointer',
            transition: 'background 150ms ease, transform 150ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-gold-400)'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-gold-500)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Reservar uma Mesa
        </button>

        {/* Text link with gold underline */}
        <a
          href="/menu"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.6875rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-cream-400)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--color-gold-500)',
            paddingBottom: '3px',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold-400)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-cream-400)')}
        >
          Ver Cardápio →
        </a>
      </div>
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

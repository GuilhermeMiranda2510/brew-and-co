'use client'

import React from 'react'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

type FormState = 'idle' | 'submitting' | 'success'

interface BookingForm {
  name: string
  partySize: string
  date: string
  time: string
}

const timeSlots: string[] = []
for (let h = 8; h <= 20; h++) {
  timeSlots.push(`${String(h).padStart(2, '0')}:00`)
  if (h < 20) timeSlots.push(`${String(h).padStart(2, '0')}:30`)
}

const today = new Date().toISOString().split('T')[0]

/* ── Shared field style ── */
const fieldStyle: React.CSSProperties = {
  width: '100%',
  height: '2.875rem',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: '0.375rem',
  padding: '0 1rem',
  fontFamily: 'var(--font-body)',
  fontSize: '0.9375rem',
  color: 'var(--color-cream-100)',
  outline: 'none',
  transition: 'border-color 150ms ease, box-shadow 150ms ease',
  appearance: 'none' as const,
  colorScheme: 'dark',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  fontSize: '0.8125rem',
  color: 'var(--color-cream-500)',
  marginBottom: '0.4rem',
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [state, setState] = React.useState<FormState>('idle')
  const [form, setForm] = React.useState<BookingForm>({
    name: '',
    partySize: '2',
    date: '',
    time: '10:00',
  })
  const firstInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (isOpen) {
      setState('idle')
      setTimeout(() => firstInputRef.current?.focus(), 50)
    }
  }, [isOpen])

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const handleChange =
    (field: keyof BookingForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    await new Promise((r) => setTimeout(r, 1200))
    setState('success')
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'var(--color-gold-500)'
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212,168,67,0.15)'
  }
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
    e.currentTarget.style.boxShadow = 'none'
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(26,10,4,0.82)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '26rem',
          background: 'linear-gradient(145deg, var(--color-espresso-900), var(--color-espresso-800))',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '1rem',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          animation: 'fadeSlideUp 0.3s ease-out both',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Fechar formulário de reserva"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            padding: '0.375rem',
            background: 'transparent',
            border: 'none',
            borderRadius: '0.375rem',
            color: 'var(--color-cream-600)',
            cursor: 'pointer',
            transition: 'color 150ms ease, background 150ms ease',
            lineHeight: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--color-cream-100)'
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--color-cream-600)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M3.293 3.293a1 1 0 011.414 0L8 6.586l3.293-3.293a1 1 0 111.414 1.414L9.414 8l3.293 3.293a1 1 0 01-1.414 1.414L8 9.414l-3.293 3.293a1 1 0 01-1.414-1.414L6.586 8 3.293 4.707a1 1 0 010-1.414z" />
          </svg>
        </button>

        {state === 'success' ? (
          /* ── Success state ── */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.25rem',
              padding: '1rem 0',
              textAlign: 'center',
            }}
          >
            {/* Gold checkmark ring */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '3.5rem',
                height: '3.5rem',
                borderRadius: '50%',
                border: '2px solid var(--color-gold-500)',
                color: 'var(--color-gold-400)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.375rem',
                  color: 'var(--color-cream-50)',
                  marginBottom: '0.5rem',
                }}
              >
                Reserva feita, {form.name.split(' ')[0]}!
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--color-cream-500)',
                  lineHeight: 1.65,
                }}
              >
                Anotamos sua reserva para{' '}
                <span style={{ color: 'var(--color-cream-200)' }}>
                  {form.partySize} {form.partySize === '1' ? 'pessoa' : 'pessoas'}
                </span>
                {' '}no dia{' '}
                <span style={{ color: 'var(--color-cream-200)' }}>{form.date}</span>
                {' '}às{' '}
                <span style={{ color: 'var(--color-cream-200)' }}>{form.time}</span>
                .<br />Enviaremos uma confirmação em breve.
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                marginTop: '0.5rem',
                padding: '0.625rem 2rem',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '0.375rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.6875rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-cream-400)',
                cursor: 'pointer',
                transition: 'border-color 150ms ease, color 150ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold-500)'
                e.currentTarget.style.color = 'var(--color-gold-400)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                e.currentTarget.style.color = 'var(--color-cream-400)'
              }}
            >
              Fechar
            </button>
          </div>
        ) : (
          /* ── Form state ── */
          <>
            {/* Header */}
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.5625rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold-500)',
                  marginBottom: '0.5rem',
                }}
              >
                Reservas
              </p>
              <h2
                id="booking-modal-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.625rem',
                  letterSpacing: '-0.025em',
                  color: 'var(--color-cream-50)',
                  lineHeight: 1.1,
                  marginBottom: '0.375rem',
                }}
              >
                Reservar uma Mesa
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  color: 'var(--color-cream-600)',
                }}
              >
                Confirmaremos sua reserva em até uma hora.
              </p>
            </div>

            {/* Thin gold rule */}
            <div
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, var(--color-gold-600), var(--color-gold-400) 40%, transparent)',
                opacity: 0.4,
                margin: '-0.5rem 0',
              }}
            />

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              noValidate
            >
              {/* Nome */}
              <Field label="Nome Completo">
                <input
                  ref={firstInputRef}
                  type="text"
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={handleChange('name')}
                  required
                  style={fieldStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </Field>

              {/* Número de pessoas */}
              <Field label="Número de Pessoas">
                <div style={{ position: 'relative' }}>
                  <select
                    value={form.partySize}
                    onChange={handleChange('partySize')}
                    aria-label="Número de pessoas"
                    style={{ ...fieldStyle, paddingRight: '2.5rem' }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    {['1', '2', '3', '4', '5', '6+'].map((n) => (
                      <option
                        key={n}
                        value={n}
                        style={{
                          background: 'var(--color-espresso-800)',
                          color: 'var(--color-cream-100)',
                        }}
                      >
                        {n} {n === '1' ? 'pessoa' : 'pessoas'}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '0.875rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--color-cream-600)',
                      pointerEvents: 'none',
                      fontSize: '0.75rem',
                    }}
                  >
                    ▾
                  </span>
                </div>
              </Field>

              {/* Data e hora — em linha */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <Field label="Data">
                  <input
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={handleChange('date')}
                    required
                    style={{
                      ...fieldStyle,
                      cursor: 'pointer',
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </Field>

                <Field label="Horário">
                  <div style={{ position: 'relative' }}>
                    <select
                      value={form.time}
                      onChange={handleChange('time')}
                      aria-label="Horário preferido"
                      style={{ ...fieldStyle, paddingRight: '2.5rem' }}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    >
                      {timeSlots.map((t) => (
                        <option
                          key={t}
                          value={t}
                          style={{
                            background: 'var(--color-espresso-800)',
                            color: 'var(--color-cream-100)',
                          }}
                        >
                          {t}
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        right: '0.875rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-cream-600)',
                        pointerEvents: 'none',
                        fontSize: '0.75rem',
                      }}
                    >
                      ▾
                    </span>
                  </div>
                </Field>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={!form.name || !form.date || state === 'submitting'}
                style={{
                  marginTop: '0.25rem',
                  width: '100%',
                  padding: '0.9375rem',
                  background:
                    !form.name || !form.date
                      ? 'rgba(212,168,67,0.35)'
                      : 'var(--color-gold-500)',
                  border: 'none',
                  borderRadius: 0,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.6875rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--color-espresso-950)',
                  cursor: !form.name || !form.date ? 'not-allowed' : 'pointer',
                  transition: 'background 150ms ease, transform 150ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
                onMouseEnter={(e) => {
                  if (form.name && form.date && state !== 'submitting') {
                    e.currentTarget.style.background = 'var(--color-gold-400)'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    !form.name || !form.date ? 'rgba(212,168,67,0.35)' : 'var(--color-gold-500)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {state === 'submitting' ? (
                  <>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      style={{ animation: 'spin 0.8s linear infinite' }}
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 010 20" />
                    </svg>
                    Confirmando…
                  </>
                ) : (
                  'Confirmar Reserva'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

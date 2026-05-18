'use client'

import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'gold-ghost'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gold-500 text-espresso-950 font-bold shadow-gold ' +
    'hover:bg-gold-600 hover:-translate-y-px ' +
    'active:translate-y-0 active:shadow-sm ' +
    'disabled:bg-gold-200 disabled:text-gold-600 disabled:shadow-none',
  secondary:
    'bg-transparent border border-espresso-950 text-espresso-950 font-semibold ' +
    'hover:bg-espresso-950 hover:text-cream-100 ' +
    'active:bg-espresso-800 ' +
    'disabled:border-espresso-300 disabled:text-espresso-300 ' +
    'dark:border-cream-100 dark:text-cream-100 ' +
    'dark:hover:bg-cream-100 dark:hover:text-espresso-950',
  ghost:
    'bg-transparent text-fg font-semibold ' +
    'hover:bg-cream-200 dark:hover:bg-espresso-800 ' +
    'active:bg-cream-300 dark:active:bg-espresso-700 ' +
    'disabled:text-fg-subtle',
  destructive:
    'bg-error text-white font-bold ' +
    'hover:bg-error-dark ' +
    'active:opacity-90 ' +
    'disabled:opacity-50',
  'gold-ghost':
    'bg-transparent border border-gold-500 text-gold-400 font-semibold ' +
    'hover:bg-gold-500/10 ' +
    'active:bg-gold-500/20 ' +
    'disabled:border-gold-800 disabled:text-gold-800',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm:   'h-8 px-3 text-sm rounded-md gap-1.5',
  md:   'h-10 px-5 text-base rounded-lg gap-2',
  lg:   'h-12 px-7 text-base rounded-lg gap-2',
  xl:   'h-14 px-9 text-lg rounded-xl gap-2.5',
  icon: 'h-10 w-10 rounded-lg',
}

const Spinner = () => (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
)

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        className={[
          'inline-flex items-center justify-center',
          'font-display',
          'select-none whitespace-nowrap',
          'transition-all duration-fast ease-default',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500',
          'disabled:cursor-not-allowed disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {loading ? (
          <Spinner />
        ) : (
          <>
            {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

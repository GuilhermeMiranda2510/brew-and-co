import React from 'react'

type BadgeVariant = 'default' | 'accent' | 'dark' | 'success' | 'warning' | 'error' | 'outline'
type BadgeSize = 'sm' | 'md' | 'lg' | 'pill'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  dotPulse?: boolean
  icon?: React.ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    'bg-cream-200 text-espresso-700 border border-cream-400 ' +
    'dark:bg-espresso-700 dark:text-cream-200 dark:border-espresso-600',
  accent:
    'bg-gold-100 text-gold-800 border border-gold-300',
  dark:
    'bg-espresso-950 text-cream-100',
  success:
    'bg-green-50 text-green-800 border border-green-200',
  warning:
    'bg-amber-50 text-amber-800 border border-amber-200',
  error:
    'bg-red-50 text-red-800 border border-red-200',
  outline:
    'bg-transparent border border-current',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm:   'h-5 px-2 py-0.5 text-[10px] rounded-sm',
  md:   'h-6 px-2.5 py-1 text-xs rounded-md',
  lg:   'h-7 px-3 py-1 text-sm rounded-md',
  pill: 'px-3 py-1 text-xs rounded-full',
}

const dotColorMap: Record<BadgeVariant, string> = {
  default: 'bg-espresso-400',
  accent:  'bg-gold-500',
  dark:    'bg-cream-400',
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  error:   'bg-red-500',
  outline: 'bg-current',
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'md',
      dot = false,
      dotPulse = false,
      icon,
      className = '',
      children,
      ...props
    },
    ref
  ) => (
    <span
      ref={ref}
      className={[
        'inline-flex items-center gap-1',
        'font-display font-semibold uppercase tracking-widest',
        'leading-none whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={[
            'w-1.5 h-1.5 rounded-full flex-shrink-0',
            dotColorMap[variant],
            dotPulse ? 'animate-pulse' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      )}
      {icon && (
        <span aria-hidden="true" className="flex-shrink-0">
          {icon}
        </span>
      )}
      {children}
    </span>
  )
)

Badge.displayName = 'Badge'

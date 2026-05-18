import React from 'react'

/* ─── Card Primitives ─── */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'dark' | 'ghost' | 'featured'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
}

const variantClasses = {
  default:  'bg-card-bg border border-card-border shadow-sm',
  dark:     'bg-espresso-900 border border-espresso-700',
  ghost:    'bg-transparent border border-cream-300 dark:border-espresso-700',
  featured: 'bg-espresso-950 border border-espresso-800',
}

const paddingClasses = {
  none: '',
  sm:   'p-4',
  md:   'p-6',
  lg:   'p-8',
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', padding = 'md', hover = true, className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={[
        'rounded-2xl overflow-hidden',
        variantClasses[variant],
        paddingClasses[padding],
        hover ? 'transition-all duration-base ease-default hover:-translate-y-1 hover:shadow-md' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  )
)
Card.displayName = 'Card'

/* ─── Card Sub-components ─── */

export const CardImage = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & {
  aspectRatio?: '4/3' | '16/9' | '1/1' | '3/4'
}>(({ aspectRatio = '4/3', className = '', children, ...props }, ref) => {
  const aspectMap = {
    '4/3':  'aspect-[4/3]',
    '16/9': 'aspect-video',
    '1/1':  'aspect-square',
    '3/4':  'aspect-[3/4]',
  }
  return (
    <div
      ref={ref}
      className={['relative overflow-hidden', aspectMap[aspectRatio], className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  )
})
CardImage.displayName = 'CardImage'

export const CardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={['flex flex-col gap-2', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
)
CardBody.displayName = 'CardBody'

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={['flex flex-col gap-1', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
)
CardHeader.displayName = 'CardHeader'

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={['flex items-center gap-3 pt-2', className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  )
)
CardFooter.displayName = 'CardFooter'

export const CardLabel = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className = '', children, ...props }, ref) => (
    <p
      ref={ref}
      className={[
        'font-display text-label font-bold uppercase tracking-widest text-gold-500',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </p>
  )
)
CardLabel.displayName = 'CardLabel'

/* ─── Feature Card (full-bleed image with overlay) ─── */

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageSrc: string
  imageAlt: string
  label?: string
  title: string
  description?: string
  href?: string
  ctaLabel?: string
}

export const FeatureCard = ({
  imageSrc,
  imageAlt,
  label,
  title,
  description,
  href,
  ctaLabel,
  className = '',
  ...props
}: FeatureCardProps) => {
  const content = (
    <div
      className={[
        'relative overflow-hidden rounded-2xl group cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className="w-full h-full object-cover transition-transform duration-slower ease-smooth group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(26,10,4,0.85) 0%, rgba(26,10,4,0.3) 55%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5">
        {label && (
          <span className="font-display text-label font-bold uppercase tracking-widest text-gold-400">
            {label}
          </span>
        )}
        <h3 className="font-display text-h4 font-bold text-cream-100 leading-tight">{title}</h3>
        {description && (
          <p className="text-sm text-cream-300 leading-relaxed line-clamp-2">{description}</p>
        )}
        <span className="text-sm font-semibold text-gold-400 mt-1 group-hover:text-gold-300 transition-colors duration-fast">
          {ctaLabel ?? 'Discover →'}
        </span>
      </div>
    </div>
  )

  if (href) {
    return <a href={href}>{content}</a>
  }
  return content
}

/* ─── Info Card (icon + title + description) ─── */

interface InfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode
  title: string
  description: string
}

export const InfoCard = ({ icon, title, description, className = '', ...props }: InfoCardProps) => (
  <Card variant="default" padding="lg" className={className} {...props}>
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gold-100 text-gold-600">
        {icon}
      </div>
      <div className="flex flex-col gap-1.5">
        <h5 className="font-display text-h5 font-semibold text-espresso-950 dark:text-cream-100">
          {title}
        </h5>
        <p className="text-sm text-espresso-500 dark:text-cream-400 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </Card>
)

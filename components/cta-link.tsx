import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const baseStyles =
  'inline-flex h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const variantStyles = {
  brand: 'bg-brand text-brand-foreground hover:bg-brand/90',
  outline: 'border border-current hover:bg-current/10',
} as const

type CtaLinkProps = {
  href: string
  variant?: keyof typeof variantStyles
  className?: string
  children: ReactNode
}

export function CtaLink({ href, variant = 'brand', className, children }: CtaLinkProps) {
  return (
    <a href={href} className={cn(baseStyles, variantStyles[variant], className)}>
      {children}
    </a>
  )
}

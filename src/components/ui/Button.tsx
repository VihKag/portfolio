import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'ghost'
  icon?: ReactNode
}

/** Rectangular, high-contrast CTA. Text slides on hover; no rounded pills. */
export function ButtonLink({ variant = 'primary', icon, children, className = '', ...rest }: ButtonLinkProps) {
  const base =
    'group relative inline-flex h-12 items-center gap-3 overflow-hidden px-5 text-sm font-medium transition-colors duration-300'
  const styles =
    variant === 'primary'
      ? 'bg-signal text-ink-950 hover:bg-mute'
      : 'border border-line-strong text-paper hover:border-paper'
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </a>
  )
}

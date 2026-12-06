import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'accent' | 'outline' | 'dark'

const variants: Record<ButtonVariant, string> = {
  accent: 'bg-accent text-ink border border-ink',
  outline: 'bg-transparent text-ink border border-ink',
  dark: 'bg-ink text-bg border border-ink',
}

interface BaseProps {
  variant?: ButtonVariant
  icon?: LucideIcon
  className?: string
  children: ReactNode
}

type AnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string }
type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined }

export type ButtonProps = AnchorProps | NativeButtonProps

/** Plain <a> for external URLs, hash anchors and static files (e.g. /resume.pdf). */
const isExternal = (href: string) =>
  /^(https?:|mailto:|tel:)/.test(href) || href.startsWith('#') || /\.[a-z0-9]+$/i.test(href)

export function Button(props: ButtonProps) {
  const { variant = 'accent', icon: Icon, className = '', children } = props
  const classes = `inline-flex min-h-button items-center justify-center gap-2 rounded-button px-5 font-display text-[16px] font-medium leading-none tracking-display transition-opacity hover:opacity-85 ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden size={18} />}
    </>
  )

  if (props.href !== undefined) {
    const { href, variant: _v, icon: _i, className: _c, children: _ch, ...rest } = props
    if (isExternal(href)) {
      return (
        <a href={href} className={classes} {...rest}>
          {content}
        </a>
      )
    }
    return (
      <Link to={href} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  const { variant: _v, icon: _i, className: _c, children: _ch, href: _h, type = 'button', ...rest } = props
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}

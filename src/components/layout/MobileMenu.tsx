import { useEffect, useRef, type RefObject } from 'react'
import { X } from 'lucide-react'
import type { NavLink } from '../../content/site'
import { Logo } from './Logo'

interface MobileMenuProps {
  links: NavLink[]
  cta: NavLink
  onClose: () => void
  returnFocusRef: RefObject<HTMLButtonElement>
}

const FOCUSABLE = 'a[href], button:not([disabled])'

export function MobileMenu({ links, cta, onClose, returnFocusRef }: MobileMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const trigger = returnFocusRef.current
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !rootRef.current) return
      const items = Array.from(rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      trigger?.focus()
    }
  }, [onClose, returnFocusRef])

  // Release the scroll lock synchronously so the native anchor jump isn't blocked.
  const handleLinkClick = () => {
    document.body.style.overflow = ''
    onClose()
  }

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-bg"
    >
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-ink-3 px-5">
        <Logo tone="dark" onClick={handleLinkClick} />
        <button
          ref={closeRef}
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-button border border-ink-3"
        >
          <X aria-hidden size={20} />
        </button>
      </div>
      <nav aria-label="Primary" className="flex flex-1 flex-col px-5 py-8">
        <ul className="m-0 flex list-none flex-col p-0">
          {links.map((link) => (
            <li key={link.href} className="border-b border-ink-3">
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[64px] items-center font-display text-[32px] font-medium tracking-display"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={cta.href}
          onClick={handleLinkClick}
          className="mt-8 inline-flex min-h-button items-center justify-center rounded-button border border-ink bg-accent px-5 font-display text-[16px] font-medium text-ink"
        >
          {cta.label}
        </a>
      </nav>
    </div>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, Menu } from 'lucide-react'
import { m } from 'motion/react'
import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useMotionPrefs } from '../../hooks/useMotionPrefs'
import { Button, Container } from '../ui'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

interface HeaderProps {
  variant?: 'home' | 'case-study'
}

const CTA = { label: 'Get in touch', href: '#contact' }
const SCROLLED_AFTER = 80
const MOBILE_QUERY = '(max-width: 819px)'
const homeSectionIds = site.nav.map((link) => link.href.slice(1))

export function Header({ variant = 'home' }: HeaderProps) {
  const { reduced } = useMotionPrefs()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const lastY = useRef(0)
  const close = useCallback(() => setOpen(false), [])
  const activeSection = useActiveSection(variant === 'home' ? homeSectionIds : [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > SCROLLED_AFTER)
      const delta = y - lastY.current
      // Hide on scroll down and reveal on scroll up, on mobile only. Under reduced motion it stays put.
      if (reduced || open || !window.matchMedia(MOBILE_QUERY).matches) {
        setHidden(false)
      } else if (y > SCROLLED_AFTER && delta > 4) {
        setHidden(true)
      } else if (delta < -4 || y <= SCROLLED_AFTER) {
        setHidden(false)
      }
      if (Math.abs(delta) > 4 || y <= SCROLLED_AFTER) lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced, open])

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 820px)')
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const skipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const main = document.getElementById('content')
    if (!main) return
    e.preventDefault()
    main.focus()
    main.scrollIntoView()
  }

  return (
    <m.header
      initial={false}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-40 border-b border-line ${scrolled ? 'bg-bg/90 backdrop-blur' : ''}`}
    >
      <a
        href="#content"
        onClick={skipToContent}
        className="absolute left-4 top-4 z-[60] -translate-y-[200%] rounded-button bg-ink px-4 py-3 font-display text-[14px] font-medium text-bg focus:translate-y-0 focus-visible:outline-accent"
      >
        Skip to content
      </a>
      <Container className="flex h-[76px] items-center justify-between">
        <Logo />

        {variant === 'home' ? (
          <>
            <nav aria-label="Primary" className="hidden min-[820px]:block">
              <ul className="m-0 flex list-none gap-4 p-0">
                {site.nav.map((link) => {
                  const isActive = activeSection === link.href.slice(1)
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={isActive ? 'true' : undefined}
                        className={`inline-flex min-h-touch min-w-touch items-center justify-center px-2 text-[14px] text-ink underline-offset-[10px] transition-colors hover:text-muted ${
                          isActive ? 'underline decoration-2' : ''
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="hidden min-[820px]:block">
              <Button variant="dark" href={CTA.href} className="min-h-touch">
                {CTA.label}
              </Button>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-button border border-ink text-ink min-[820px]:hidden"
            >
              <Menu aria-hidden size={20} />
            </button>
            {/* Portaled so the sticky/blurred header can't become the containing block of the fixed overlay. */}
            {open &&
              createPortal(
                <MobileMenu links={site.nav} cta={CTA} onClose={close} returnFocusRef={menuButtonRef} />,
                document.body,
              )}
          </>
        ) : (
          <nav aria-label="Primary">
            <Link
              to="/#work"
              className="inline-flex min-h-touch items-center gap-2 text-[14px] text-ink transition-colors hover:text-muted"
            >
              <ArrowLeft aria-hidden size={16} />
              All work
            </Link>
          </nav>
        )}
      </Container>
    </m.header>
  )
}

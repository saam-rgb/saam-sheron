import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { site } from '../../content/site'
import { isPlaceholder } from '../../content/types'
import { Reveal } from '../motion/Reveal'
import { Container, CopyText, MonoLabel, Placeholder } from '../ui'

function EmailActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (e.g. insecure context): the mailto link still works.
    }
  }

  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <a
        href={`mailto:${email}`}
        className="inline-flex min-h-touch items-center gap-2 break-all border-b-2 border-accent font-display text-[22px] tracking-display text-accent min-[820px]:text-[32px]"
      >
        {email}
        <ArrowUpRight aria-hidden size={28} className="shrink-0" />
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-touch min-w-touch items-center justify-center gap-2 rounded-button border border-ink-3 px-3 font-mono text-[12px] uppercase tracking-label text-bg hover:border-ink-4"
      >
        {copied ? <Check aria-hidden size={18} className="text-accent" /> : <Copy aria-hidden size={18} />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
        <span className="sr-only"> email address</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Email copied' : ''}
      </span>
    </div>
  )
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-touch items-center gap-1 text-[16px] text-bg underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight aria-hidden size={16} />
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}

function Column({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <MonoLabel tone="dark">{label}</MonoLabel>
      <div className="mt-3 text-[16px]">{children}</div>
    </div>
  )
}

export function Contact() {
  const { contact, social, resumeHref } = site
  const email = isPlaceholder(social.email) ? null : social.email

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark bg-ink pb-10 pt-section-sm text-bg min-[820px]:pt-[120px]"
    >
      <Container>
        <Reveal>
        <MonoLabel tone="accent">{contact.label}</MonoLabel>
        <h2
          id="contact-heading"
          className="mb-0 mt-4 max-w-[1000px] font-display text-[48px] font-medium leading-[0.98] min-[820px]:text-[88px]"
        >
          {contact.heading}
        </h2>
        </Reveal>

        {email ? (
          <EmailActions email={email} />
        ) : (
          <p className="m-0 mt-10 font-display text-[22px] min-[820px]:text-[32px]">
            <Placeholder tone="dark">Email address</Placeholder>
          </p>
        )}

        <div className="mt-24 grid grid-cols-1 gap-x-6 gap-y-8 border-t border-ink-3 pt-8 min-[820px]:grid-cols-4">
          <Column label={contact.elsewhereLabel}>
            <ul className="m-0 flex list-none flex-col p-0">
              <li>
                <ExternalLink href={social.linkedin}>LinkedIn</ExternalLink>
              </li>
              <li>
                <ExternalLink href={social.github}>GitHub</ExternalLink>
              </li>
            </ul>
          </Column>
          <Column label={contact.resumeLabel}>
            <a
              href={resumeHref}
              download
              className="inline-flex min-h-touch items-center text-bg underline-offset-4 hover:underline"
            >
              {contact.resumeLinkText}
            </a>
          </Column>
          <Column label={contact.locationLabel}>
            <span className="inline-flex min-h-touch items-center">
              <CopyText value={contact.location} tone="dark" />
            </span>
          </Column>
          <Column label={contact.openToLabel}>
            <span className="inline-flex min-h-touch items-center">
              <CopyText value={contact.openTo} tone="dark" />
            </span>
          </Column>
        </div>

        <footer className="mt-24 flex items-center justify-between gap-4 border-t border-ink-3 pt-6">
          <MonoLabel tone="dark">© 2026 {site.name}</MonoLabel>
          <a
            href="#top"
            className="inline-flex min-h-touch items-center font-mono text-[12px] uppercase tracking-label text-muted-dark hover:text-bg"
          >
            Back to top ↑
          </a>
        </footer>
      </Container>
    </section>
  )
}

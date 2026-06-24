import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, NAV, DISPATCH, SERVICES } from '../data/content'
import { Reveal } from './motion'
import { GoldRule, Arrow } from './ui'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />

      {/* Dispatch / newsletter */}
      <div className="container-luxe relative border-b border-cream/10 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <Reveal>
            <span className="eyebrow text-brass-light">An occasional dispatch</span>
            <h3 className="mt-5 font-serif text-4xl font-light leading-tight md:text-5xl">
              {DISPATCH.heading}
            </h3>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-cream/60">{DISPATCH.body}</p>
            {sent ? (
              <p className="mt-7 font-serif text-2xl italic text-brass-light">{DISPATCH.success}</p>
            ) : (
              <form onSubmit={submit} className="mt-7 flex items-center gap-4 border-b border-cream/25 pb-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full bg-transparent font-sans text-sm text-cream placeholder:text-cream/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 text-[11px] uppercase tracking-wide2 text-brass-light transition-colors hover:text-cream"
                >
                  Subscribe <Arrow className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>

      {/* Columns */}
      <div className="container-luxe relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-serif text-2xl">{BRAND.legal}</p>
          <p className="mt-2 text-[11px] uppercase tracking-luxe text-brass-light">{BRAND.tagline}</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
            Private chauffeur and passenger transport across the United Kingdom. By introduction only.
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <p className="mb-2 text-[10px] uppercase tracking-luxe text-cream/40">Pages</p>
          {NAV.map((l) => (
            <Link key={l.to} to={l.to} className="link-underline w-fit text-sm text-cream/70 hover:text-cream">
              {l.label}
            </Link>
          ))}
        </nav>

        <nav className="flex flex-col gap-3">
          <p className="mb-2 text-[10px] uppercase tracking-luxe text-cream/40">Services</p>
          {SERVICES.slice(0, 6).map((s) => (
            <Link
              key={s.id}
              to="/services"
              className="link-underline w-fit text-sm text-cream/70 hover:text-cream"
            >
              {s.title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="mb-2 text-[10px] uppercase tracking-luxe text-cream/40">Desk · 24/7</p>
          <a href={`tel:${BRAND.phone.replace(/\s|\(|\)/g, '')}`} className="link-underline w-fit text-sm text-cream/70 hover:text-cream">
            {BRAND.phone}
          </a>
          <a href={`mailto:${BRAND.email}`} className="link-underline w-fit text-sm text-cream/70 hover:text-cream">
            {BRAND.email}
          </a>
          <p className="mt-4 text-sm text-cream/55">{BRAND.fleet}</p>
        </div>
      </div>

      <GoldRule />

      <div className="container-luxe relative flex flex-col items-center justify-between gap-3 py-6 text-[11px] uppercase tracking-wide2 text-cream/40 md:flex-row">
        <p>© {new Date().getFullYear()} {BRAND.legal}</p>
        <p>Seen by few. Trusted by all.</p>
        <p>London · United Kingdom</p>
      </div>
    </footer>
  )
}

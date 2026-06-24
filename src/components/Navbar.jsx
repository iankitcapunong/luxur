import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NAV, BRAND } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const links = NAV.filter((n) => n.to !== '/enquiries')
  // Over the dark hero media (top of page) use light text; on cream (scrolled) use dark.
  const light = !scrolled

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/85 py-4 backdrop-blur-md shadow-[0_1px_0_rgba(14,14,12,0.08)]'
            : 'bg-transparent py-6'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between">
          {/* Wordmark */}
          <Link to="/" className="group flex flex-col leading-none" aria-label="Luxury Transport home">
            <span className={`font-serif text-2xl tracking-tight transition-colors duration-500 md:text-[1.7rem] ${light ? 'text-cream' : 'text-ink'}`}>
              {BRAND.name}
            </span>
            <span className={`mt-1 hidden text-[10px] uppercase tracking-luxe transition-colors duration-500 sm:block ${light ? 'text-brass-light' : 'text-brass'}`}>
              {BRAND.intro}
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `link-underline font-sans text-[13px] uppercase tracking-wide2 transition-colors duration-300 ${
                    isActive
                      ? light ? 'text-cream' : 'text-ink'
                      : light ? 'text-cream/75 hover:text-cream' : 'text-muted hover:text-ink'
                  }`
                }
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/enquiries"
              className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-7 py-3 text-[12px] uppercase tracking-wide2 transition-colors duration-500 ${
                light ? 'border-cream/70 bg-cream/10 text-cream backdrop-blur-sm' : 'border-ink bg-ink text-cream'
              }`}
            >
              <span className="absolute inset-0 translate-y-full bg-brass transition-transform duration-500 ease-luxe group-hover:translate-y-0" />
              <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
                Reserve a Journey
              </span>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <div className="flex w-6 flex-col items-end gap-[6px]">
              <span className={`h-px w-6 transition-all duration-300 ${light && !open ? 'bg-cream' : 'bg-ink'} ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
              <span className={`h-px transition-all duration-300 ${light && !open ? 'bg-cream' : 'bg-ink'} ${open ? 'w-6 -translate-y-[4px] -rotate-45' : 'w-4'}`} />
            </div>
          </button>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink text-cream lg:hidden"
          >
            <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
            <div className="relative mt-28 flex flex-1 flex-col justify-center px-8">
              {links.concat({ to: '/enquiries', label: 'Reserve a Journey' }).map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-b border-cream/10"
                >
                  <Link to={l.to} className="block py-4 font-serif text-4xl font-light">
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-12 space-y-1 text-sm text-cream/60">
                <p>{BRAND.phone}</p>
                <p>{BRAND.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

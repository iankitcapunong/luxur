import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'

import {
  HERO,
  MANIFESTO,
  SERVICES,
  STATS,
  CABIN,
  AMENITIES,
  TESTIMONIALS,
  BRAND,
} from '../data/content'
import { IMG, VID, SERVICE_IMG, CABIN_SLIDES } from '../data/media'
import { Reveal, LineMask, Words, StaggerGroup, fadeUp } from '../components/motion'
import { ButtonLink, GoldRule, Kicker, Marquee, Plate, Arrow, VideoBg, Slideshow } from '../components/ui'

/* ===================== HERO ===================== */
function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Background — cinematic video */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <VideoBg src={VID.hero} poster={IMG.heroPoster} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/35 to-ink/85" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />
      </motion.div>

      <div className="container-luxe relative z-10 flex h-full flex-col justify-end pb-24 text-cream">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-7 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-brass-light" />
          <span className="text-[11px] uppercase tracking-luxe text-brass-light">{HERO.eyebrow}</span>
        </motion.div>

        <h1 className="display text-[clamp(2.5rem,8vw,7rem)]">
          <LineMask lines={HERO.lines} stagger={0.14} delay={0.5} lineClass="text-cream" mount />
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base leading-relaxed text-cream/80 md:text-lg"
          >
            {HERO.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-4 md:justify-end"
          >
            <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 md:flex"
      >
        <span className="text-[10px] uppercase tracking-luxe">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-cream/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-brass-light"
            animate={reduce ? {} : { y: [-16, 40] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
          />
        </span>
      </motion.div>
    </section>
  )
}

/* ===================== MARQUEE ===================== */
function FleetStrip() {
  return (
    <section className="border-y border-line bg-cream-deep py-6 text-ink">
      <Marquee
        items={['Mercedes V-Class', 'Discretion', 'Mercedes Sprinter', 'Punctuality', 'Mercedes Vito', 'Composure']}
        duration={34}
      />
    </section>
  )
}

/* ===================== MANIFESTO ===================== */
function Manifesto() {
  return (
    <section className="container-luxe py-28 md:py-40">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <Kicker>{MANIFESTO.eyebrow}</Kicker>
          </Reveal>
          <h2 className="display mt-6 text-[clamp(2rem,5vw,3.75rem)]">
            <Words text={MANIFESTO.heading} />
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted md:text-xl">{MANIFESTO.body}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <blockquote className="mt-12 border-l border-brass pl-7 font-serif text-2xl font-light italic leading-snug md:text-3xl">
              “{MANIFESTO.pull}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.3}>
            <Link to="/vision" className="link-underline mt-10 inline-flex items-center gap-2 text-[12px] uppercase tracking-wide2 text-ink">
              Read the vision <Arrow className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ===================== SERVICES (editorial list w/ hover image) ===================== */
function ServicesPreview() {
  const [active, setActive] = useState(null)
  const reduce = useReducedMotion()

  return (
    <section className="relative bg-ink py-28 text-cream md:py-40">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="container-luxe relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker className="text-brass-light">Services</Kicker>
            <h2 className="display mt-5 text-[clamp(2.25rem,6vw,4.5rem)] text-cream">
              <LineMask lines={['Every way to travel.', 'One standard of service.']} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <ButtonLink to="/services" variant="ghost" className="[&_a]:border-cream/40 [&_a]:text-cream">
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* floating preview image */}
          {!reduce && (
            <div className="pointer-events-none absolute right-0 top-0 hidden h-72 w-56 overflow-hidden rounded-lg lg:block">
              {SERVICES.map((s) => (
                <motion.img
                  key={s.id}
                  src={SERVICE_IMG[s.id]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{ opacity: active === s.id ? 1 : 0, scale: active === s.id ? 1 : 1.08 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </div>
          )}

          <div className="divide-y divide-cream/12 border-y border-cream/12">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.04}>
                <Link
                  to="/services"
                  onMouseEnter={() => setActive(s.id)}
                  onMouseLeave={() => setActive(null)}
                  className="group relative flex items-center gap-6 py-7 transition-colors"
                >
                  <span className="w-10 font-sans text-xs text-brass-light">{s.index}</span>
                  <span className="flex-1">
                    <span className="block font-serif text-3xl font-light transition-transform duration-500 ease-luxe group-hover:translate-x-3 md:text-5xl">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-sm text-cream/45">{s.short}</span>
                  </span>
                  <Arrow className="h-5 w-5 -translate-x-3 text-brass-light opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== STATS ===================== */
function Stats() {
  return (
    <section className="container-luxe py-20 md:py-28">
      <StaggerGroup className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
        {STATS.map((s) => (
          <motion.div key={s.label} variants={fadeUp} className="border-l border-line pl-6">
            <p className="font-serif text-5xl font-light md:text-6xl">{s.value}</p>
            <p className="mt-3 text-xs uppercase tracking-wide2 text-muted">{s.label}</p>
          </motion.div>
        ))}
      </StaggerGroup>
    </section>
  )
}

/* ===================== CABIN ===================== */
// Focal points (object/transform origin %) for each amenity within the cabin photo.
const CABIN_FOCUS = {
  'Leather seats': [25, 78],
  'Climate control': [50, 60],
  'Phone chargers': [73, 76],
  'Bottled water': [78, 68],
  'Optional WiFi': [50, 24],
  'Umbrellas & tissues': [78, 40],
  'Panoramic roof': [50, 23],
  'Refrigerator': [52, 66],
  'Champagne bar': [45, 48],
  'Massage seats': [75, 78],
  '360° camera': [50, 22],
}
const ZOOM = 2.4

function Cabin() {
  const [active, setActive] = useState(null)
  const [fx, fy] = active ? CABIN_FOCUS[active] : [50, 50]

  return (
    <section className="container-luxe py-24 md:py-36">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            {/* Main zoomable cabin image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink">
              <img
                src={IMG.cabinMain}
                alt="Inside the cabin — the Mercedes VIP interior"
                className="h-full w-full object-cover"
                style={{
                  transformOrigin: `${fx}% ${fy}%`,
                  transform: active
                    ? `translate(${50 - fx}%, ${50 - fy}%) scale(${ZOOM})`
                    : 'none',
                  transition:
                    'transform 0.95s cubic-bezier(0.22,1,0.36,1), transform-origin 0.95s cubic-bezier(0.22,1,0.36,1)',
                }}
              />

              {/* Active label + reset */}
              <AnimatePresence>
                {active && (
                  <motion.div
                    key="label"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-4 py-2 text-[11px] uppercase tracking-wide2 text-cream backdrop-blur-sm"
                  >
                    {active}
                  </motion.div>
                )}
              </AnimatePresence>
              {active && (
                <button
                  onClick={() => setActive(null)}
                  aria-label="Reset view"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-cream backdrop-blur-sm transition-colors hover:bg-ink"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>

            {/* Inset slideshow */}
            <div className="absolute -bottom-10 -right-6 hidden w-2/5 sm:block">
              <div className="relative aspect-square overflow-hidden rounded-sm border-4 border-cream bg-ink shadow-[0_24px_60px_-20px_rgba(14,14,12,0.5)]">
                <Slideshow images={CABIN_SLIDES} interval={3500} kenBurns={false} />
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Kicker>{CABIN.eyebrow}</Kicker>
            <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)]">{CABIN.heading}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{CABIN.body}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-6 gap-y-1.5" amount={0.05}>
            {AMENITIES.map((a) => (
              <motion.button
                key={a}
                variants={fadeUp}
                onClick={() => setActive((cur) => (cur === a ? null : a))}
                className={`group flex items-center gap-3 py-1.5 text-left text-sm transition-colors ${
                  active === a ? 'text-brass' : 'text-ink/80 hover:text-ink'
                }`}
              >
                <span
                  className={`h-1 w-1 rounded-full bg-brass transition-transform duration-300 ${
                    active === a ? 'scale-[2.5]' : 'group-hover:scale-150'
                  }`}
                />
                {a}
              </motion.button>
            ))}
          </StaggerGroup>
          <p className="mt-7 flex items-center gap-2 text-xs uppercase tracking-wide2 text-muted">
            <span className="h-px w-6 bg-brass" />
            Tap an amenity to zoom in
          </p>
        </div>
      </div>
    </section>
  )
}

/* ===================== TESTIMONIALS ===================== */
function Testimonials() {
  return (
    <section className="border-y border-line bg-cream-deep py-24 md:py-36">
      <div className="container-luxe">
        <Reveal>
          <Kicker>Seen by few. Trusted by all.</Kicker>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between bg-cream p-8 md:p-10">
                <span className="font-serif text-5xl leading-none text-brass">“</span>
                <blockquote className="mt-4 font-serif text-xl font-light leading-snug md:text-2xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="font-sans text-sm font-medium">{t.name}</p>
                  <p className="text-xs uppercase tracking-wide text-muted">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===================== CTA ===================== */
function CTA() {
  return (
    <section className="relative isolate overflow-hidden py-28 md:py-44">
      <div className="absolute inset-0 z-0">
        <VideoBg src={VID.background} poster={IMG.cityNight} preload="metadata" />
      </div>
      <div className="absolute inset-0 z-0 bg-ink/75" />
      <div className="container-luxe relative z-10 text-center text-cream">
        <Reveal>
          <p className="eyebrow text-brass-light">{BRAND.intro}</p>
        </Reveal>
        <h2 className="display mx-auto mt-6 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)]">
          <LineMask lines={['Begin your', 'journey.']} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-md text-cream/70">{HERO.note}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
            <a
              href={`tel:${BRAND.phone.replace(/\s|\(|\)/g, '')}`}
              className="inline-flex items-center gap-3 rounded-full border border-cream/40 px-8 py-4 text-[11px] uppercase tracking-wide2 text-cream transition-colors hover:bg-cream hover:text-ink"
            >
              {BRAND.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <FleetStrip />
      <Manifesto />
      <ServicesPreview />
      <Stats />
      <Cabin />
      <Testimonials />
      <CTA />
    </>
  )
}

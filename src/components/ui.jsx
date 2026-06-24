import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

/* ---------- Arrow ---------- */
export function Arrow({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---------- Magnetic wrapper (subtle pull toward cursor) ---------- */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = (e) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    setPos({
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
    })
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 16, mass: 0.4 }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Primary button (Link) with sweep fill ---------- */
export function ButtonLink({ to, children, variant = 'dark', className = '' }) {
  const base =
    variant === 'dark'
      ? 'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-ink bg-ink px-8 py-4 font-sans text-[11px] uppercase tracking-wide2 text-cream'
      : 'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-ink/40 px-8 py-4 font-sans text-[11px] uppercase tracking-wide2 text-ink'
  return (
    <Magnetic strength={0.25} className={className}>
      <Link to={to} className={base}>
        <span className="absolute inset-0 -z-0 translate-y-full bg-brass transition-transform duration-500 ease-luxe group-hover:translate-y-0" />
        <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
          {children}
          <Arrow className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </Link>
    </Magnetic>
  )
}

/* ---------- Gold rule / divider ---------- */
export function GoldRule({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`block h-px w-full origin-left bg-gradient-to-r from-brass via-brass-light to-transparent ${className}`}
      initial={reduce ? { opacity: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

/* ---------- Section label (number + kicker) ---------- */
export function Kicker({ children, className = '' }) {
  return <span className={`eyebrow ${className}`}>{children}</span>
}

/* ---------- Marquee strip ---------- */
export function Marquee({ items, className = '', duration = 38, separator = '' }) {
  const reduce = useReducedMotion()
  const row = [...items, ...items]
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <motion.div
        className="flex shrink-0 items-center whitespace-nowrap"
        animate={reduce ? {} : { x: ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {row.map((it, i) => (
          <span key={i} className="flex items-center">
            <span className="px-9 font-serif text-2xl font-light md:text-3xl">{it}</span>
            {separator && <span className="text-brass">{separator}</span>}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------- Looping video backdrop (muted, autoplay, cover) ---------- */
export function VideoBg({ src, poster, className = '', preload = 'auto' }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    // React doesn't reliably set the `muted` IDL property — set it directly so autoplay is allowed.
    v.muted = true
    v.defaultMuted = true
    const tryPlay = () => {
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }
    tryPlay()
    v.addEventListener('canplay', tryPlay, { once: true })
    return () => v.removeEventListener('canplay', tryPlay)
  }, [src])

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}

/* ---------- Slideshow: full-bleed crossfading images with Ken Burns ---------- */
export function Slideshow({ images, interval = 4500, dots = false, kenBurns = true, className = '' }) {
  const [idx, setIdx] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (images.length <= 1) return
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), interval)
    return () => clearInterval(id)
  }, [idx, images.length, interval])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {images.map((src, i) => {
        const active = i === idx
        return (
          <motion.img
            key={i}
            src={src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              scale: kenBurns && !reduce ? (active ? 1.08 : 1) : 1,
            }}
            transition={{
              opacity: { duration: 1.4, ease: 'easeInOut' },
              scale: { duration: interval / 1000 + 1.4, ease: 'linear' },
            }}
          />
        )
      })}

      {dots && images.length > 1 && (
        <div className="absolute bottom-7 right-6 z-20 flex items-center gap-3 md:right-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Show slide ${i + 1}`}
              className="group relative h-2.5 w-2.5"
            >
              <span
                className={`absolute inset-0 rounded-full border border-cream/70 transition-all duration-500 ${
                  i === idx ? 'scale-100 bg-brass-light border-brass-light' : 'scale-75 bg-transparent group-hover:scale-90'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- Image with reveal + parallax-free graceful fallback ---------- */
export function Plate({ src, alt, className = '', imgClass = '', ratio = 'aspect-[4/5]' }) {
  const reduce = useReducedMotion()
  return (
    <div className={`relative overflow-hidden bg-ink ${ratio} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClass}`}
        initial={reduce ? false : { scale: 1.18, opacity: 0 }}
        whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

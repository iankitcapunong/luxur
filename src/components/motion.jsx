import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/* ---------- Reveal: fade + rise on scroll into view ----------
   Under reduced motion, content renders visible immediately (no hidden state). */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', once = true }) {
  const reduce = useReducedMotion()
  const Comp = motion[as] || motion.div
  if (reduce) return <Comp className={className}>{children}</Comp>
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}

/* ---------- LineMask: serif headline lines revealed from a mask ----------
   mount=true animates on mount (above-the-fold); otherwise on scroll into view.
   Under reduced motion, lines render visible with no animation. */
export function LineMask({ lines, className = '', lineClass = '', stagger = 0.12, delay = 0, mount = false }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden">
            <span className={`block ${lineClass}`}>{line}</span>
          </span>
        ))}
      </span>
    )
  }
  const anim = mount
    ? { animate: { y: '0%', opacity: 1 } }
    : { whileInView: { y: '0%', opacity: 1 }, viewport: { once: true, margin: '-12% 0px' } }
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClass}`}
            initial={{ y: '110%', opacity: 0 }}
            {...anim}
            transition={{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ---------- Words: per-word stagger reveal ---------- */
export function Words({ text, className = '', delay = 0, stagger = 0.04 }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  if (reduce) return <span className={className}>{text}</span>
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '120%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ---------- Stagger container + item ---------- */
export const stagger = (amount = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: amount, delayChildren: delay } },
})

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

export function StaggerGroup({ children, className = '', amount = 0.1, delay = 0, once = true }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      variants={stagger(amount, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-10% 0px' }}
    >
      {children}
    </motion.div>
  )
}

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { STEPS, FAQ, BRAND } from '../data/content'
import { IMG } from '../data/media'
import PageHero from '../components/PageHero'
import { Reveal, StaggerGroup, fadeUp } from '../components/motion'
import { ButtonLink, GoldRule, Kicker } from '../components/ui'

function Steps() {
  return (
    <section className="container-luxe py-20 md:py-28">
      <Reveal>
        <Kicker>Three steps. None of them yours.</Kicker>
        <h2 className="display mt-5 text-[clamp(2rem,5vw,3.75rem)]">Reduced to a single message.</h2>
      </Reveal>

      <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.index} delay={i * 0.12}>
            <div className="group flex h-full flex-col bg-cream p-8 transition-colors duration-500 hover:bg-cream-deep md:p-10">
              <div className="flex items-center justify-between">
                <span className="font-serif text-6xl font-light text-brass">{s.index}</span>
                <span className="h-px w-12 bg-brass transition-all duration-500 group-hover:w-20" />
              </div>
              <h3 className="mt-10 font-serif text-3xl font-light">{s.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{s.head}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-serif text-xl font-light md:text-2xl">{item.q}</span>
        <span className="relative h-5 w-5 shrink-0">
          <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-ink" />
          <motion.span
            animate={{ rotate: isOpen ? 0 : 90 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-ink"
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 text-base leading-relaxed text-muted">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="relative bg-cream-deep py-24 md:py-36">
      <div className="container-luxe grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <Kicker>Enquiries</Kicker>
            <h2 className="display mt-5 text-[clamp(2rem,4.5vw,3.25rem)]">Questions, answered quietly.</h2>
            <p className="mt-6 max-w-sm text-muted">
              Anything else, the desk is on {BRAND.phone}, every hour of every day.
            </p>
            <ButtonLink to="/enquiries" className="mt-8">
              Send an enquiry
            </ButtonLink>
          </Reveal>
        </div>
        <div>
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.03}>
              <FaqItem item={item} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        lines={['Three steps.', 'None of them yours.']}
        intro="Send your details by form, phone, or email. Your time is held the moment we hear from you. We attend to the rest."
        image={IMG.road}
      />
      <Steps />
      <section className="container-luxe pb-8">
        <GoldRule />
      </section>
      <Faq />
    </>
  )
}

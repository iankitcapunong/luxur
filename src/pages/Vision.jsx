import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { VISION, MANIFESTO, BRAND } from '../data/content'
import { IMG, VID } from '../data/media'
import { Reveal, Words, LineMask } from '../components/motion'
import { ButtonLink, GoldRule, Kicker, VideoBg } from '../components/ui'

function VisionHero() {
  return (
    <header className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-40 pb-16 md:pb-24">
      <div className="absolute inset-0 z-0">
        <VideoBg src={VID.vision} poster={IMG.portraitCar} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/50" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      </div>
      <div className="container-luxe relative z-10 text-cream">
        <Kicker className="text-brass-light">The Vision</Kicker>
        <h1 className="display mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <LineMask lines={['Redefining the', 'art of movement.']} stagger={0.1} mount lineClass="text-cream" />
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">{VISION.body}</p>
        <GoldRule className="mt-12" />
      </div>
    </header>
  )
}

function ParallaxQuote() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%'])

  return (
    <section ref={ref} className="relative isolate flex min-h-[70vh] items-center overflow-hidden py-32">
      <motion.div style={{ y }} className="absolute inset-0 z-0 scale-110">
        <img src={IMG.sprinter} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
      </motion.div>
      <div className="container-luxe relative z-10 text-center text-cream">
        <h2 className="display mx-auto max-w-4xl text-[clamp(2.25rem,6vw,5rem)]">
          <LineMask lines={['Not a transfer,', 'but a curated experience.']} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-cream/70">{VISION.body}</p>
        </Reveal>
      </div>
    </section>
  )
}

export default function Vision() {
  return (
    <>
      <VisionHero />

      {/* Manifesto */}
      <section className="container-luxe py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <Kicker>{MANIFESTO.eyebrow}</Kicker>
              <h2 className="display mt-5 text-[clamp(1.9rem,4.5vw,3.25rem)]">
                <Words text={MANIFESTO.heading} />
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted md:text-xl">{MANIFESTO.body}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <ParallaxQuote />

      {/* Pillars */}
      <section className="container-luxe py-24 md:py-36">
        <Reveal>
          <Kicker>The standard we keep</Kicker>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {VISION.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="flex h-full flex-col bg-cream p-9 md:p-10">
                <span className="font-serif text-5xl font-light text-brass">0{i + 1}</span>
                <h3 className="mt-8 font-serif text-2xl font-light leading-snug">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="container-luxe py-20 text-center md:py-28">
          <Reveal>
            <p className="mx-auto max-w-3xl font-serif text-3xl font-light italic leading-snug md:text-[2.6rem]">
              “Not a service you call, but a standard you keep. The vehicle, your private residence.”
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <ButtonLink to="/future" variant="ghost">The Future</ButtonLink>
              <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

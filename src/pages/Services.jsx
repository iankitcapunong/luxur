import { motion } from 'framer-motion'
import { SERVICES, CONCIERGE_EXTRAS, BRAND } from '../data/content'
import { SERVICE_IMG, FLEET_SLIDES } from '../data/media'
import { Reveal, Words, StaggerGroup, fadeUp, LineMask } from '../components/motion'
import { ButtonLink, GoldRule, Kicker, Plate, Arrow, Slideshow } from '../components/ui'

function ServicesHero() {
  return (
    <header className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-40 pb-16 md:pb-24">
      {/* Full-opacity fleet slideshow */}
      <div className="absolute inset-0 z-0">
        <Slideshow images={FLEET_SLIDES} interval={4500} dots />
        {/* Subtle scrim only where text sits, so images stay vivid */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/45" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      </div>

      <div className="container-luxe relative z-10 text-cream">
        <Kicker className="text-brass-light">A Private Chauffeur Service</Kicker>
        <h1 className="display mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <LineMask lines={['Every detail', 'attended.']} stagger={0.1} mount lineClass="text-cream" />
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
          Every journey begins with a luxury chauffeur — uniformed, DBS checked, NDA bound, and
          trained for the quiet things: the chilled water, the door already open, the unspoken route.
        </p>
        <GoldRule className="mt-12" />
      </div>
    </header>
  )
}

function ServiceRow({ s, i }) {
  const flip = i % 2 === 1
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Reveal className={flip ? 'md:order-2' : ''}>
        <Plate
          src={SERVICE_IMG[s.id]}
          alt={s.title}
          ratio="aspect-[5/4]"
          className="rounded-sm"
        />
      </Reveal>
      <div className={flip ? 'md:order-1' : ''}>
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-2xl text-brass">{s.index}</span>
            <span className="text-[11px] uppercase tracking-luxe text-muted">{s.tag}</span>
          </div>
          <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.25rem)]">
            <Words text={s.title} />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg leading-relaxed text-ink/85">{s.body}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{s.detail}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <ButtonLink to="/enquiries" variant="ghost" className="mt-8">
            Enquire about {s.title}
          </ButtonLink>
        </Reveal>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <>
      <ServicesHero />

      <section className="container-luxe space-y-28 py-12 md:space-y-40 md:py-20">
        {SERVICES.map((s, i) => (
          <ServiceRow key={s.id} s={s} i={i} />
        ))}
      </section>

      {/* Concierge extras */}
      <section className="relative bg-ink py-28 text-cream md:py-40">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="container-luxe relative">
          <Reveal>
            <Kicker className="text-brass-light">Beyond the vehicle</Kicker>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2rem,5vw,3.75rem)] text-cream">
              The journey is rarely only the journey.
            </h2>
            <p className="mt-6 max-w-xl text-cream/60">
              A short list of the quieter things our desk arranges in parallel. Specifics can be ordered on request.
            </p>
          </Reveal>
          <StaggerGroup className="mt-16 grid gap-px overflow-hidden border border-cream/12 bg-cream/12 md:grid-cols-2 lg:grid-cols-4">
            {CONCIERGE_EXTRAS.map((c) => (
              <motion.div key={c.title} variants={fadeUp} className="bg-ink p-8 md:p-9">
                <span className="font-serif text-3xl text-brass-light">+</span>
                <h3 className="mt-5 font-serif text-2xl font-light">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">{c.body}</p>
              </motion.div>
            ))}
          </StaggerGroup>
          <GoldRule className="mt-16" />
          <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <p className="font-serif text-2xl font-light italic text-cream/80">
              Choose a service and the enquiry adjusts itself to suit the journey.
            </p>
            <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

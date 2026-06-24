import { motion } from 'framer-motion'
import { CLIENTS, TESTIMONIALS, HOTELS, DESTINATIONS, BRAND } from '../data/content'
import { IMG, VID } from '../data/media'
import { Reveal, StaggerGroup, fadeUp, LineMask } from '../components/motion'
import { ButtonLink, GoldRule, Kicker, Marquee, Plate, VideoBg } from '../components/ui'

function ClientsHero() {
  return (
    <header className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-40 pb-16 md:pb-24">
      <div className="absolute inset-0 z-0">
        <VideoBg src={VID.london} poster={IMG.cityNight} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/50" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      </div>
      <div className="container-luxe relative z-10 text-cream">
        <Kicker className="text-brass-light">Who we have worked with</Kicker>
        <h1 className="display mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <LineMask lines={['Seen by few.', 'Trusted by all.']} stagger={0.1} mount lineClass="text-cream" />
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">{CLIENTS.body}</p>
        <GoldRule className="mt-12" />
      </div>
    </header>
  )
}

export default function Clients() {
  return (
    <>
      <ClientsHero />

      {/* Statement + image */}
      <section className="container-luxe py-16 md:py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <Plate src={IMG.chauffeur} alt="A discreet, uniformed chauffeur" ratio="aspect-[4/5]" className="rounded-sm" />
          </Reveal>
          <div>
            <Reveal>
              <p className="font-serif text-3xl font-light leading-snug md:text-4xl">
                “{CLIENTS.partners}”
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg leading-relaxed text-muted">{CLIENTS.note}</p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-10 flex items-center gap-4 rounded-lg border border-line bg-cream-deep p-6">
                <span className="font-serif text-4xl text-brass">“</span>
                <p className="text-sm italic text-ink/80">We do not name our clients.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hotels marquee */}
      <section className="border-y border-line bg-cream-deep py-8">
        <p className="container-luxe mb-5 text-[11px] uppercase tracking-luxe text-brass">
          Coordinated with the rooms our clients prefer
        </p>
        <Marquee items={HOTELS} duration={42} />
      </section>

      {/* Testimonials — large stacked */}
      <section className="container-luxe py-24 md:py-36">
        <Reveal>
          <Kicker>In their words</Kicker>
        </Reveal>
        <div className="mt-12 space-y-px overflow-hidden border-y border-line">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:gap-12">
                <figcaption className="md:pt-3">
                  <p className="font-serif text-2xl">{t.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide2 text-brass">{t.role}</p>
                </figcaption>
                <blockquote className="font-serif text-2xl font-light leading-snug md:text-[2.1rem]">
                  “{t.quote}”
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="relative bg-ink py-24 text-cream md:py-32">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="container-luxe relative">
          <Reveal>
            <Kicker className="text-brass-light">Long-distance landmarks</Kicker>
            <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)] text-cream">
              <LineMask lines={['City to country,', 'county to coast.']} />
            </h2>
          </Reveal>
          <StaggerGroup className="mt-12 flex flex-wrap gap-3" amount={0.05}>
            {DESTINATIONS.map((d) => (
              <motion.span
                key={d}
                variants={fadeUp}
                className="rounded-full border border-cream/20 px-5 py-2.5 text-sm text-cream/80 transition-colors hover:border-brass-light hover:text-cream"
              >
                {d}
              </motion.span>
            ))}
          </StaggerGroup>
          <GoldRule className="mt-16" />
          <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <p className="max-w-md text-cream/60">{BRAND.fleet}</p>
            <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

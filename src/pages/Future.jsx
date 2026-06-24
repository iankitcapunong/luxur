import { motion } from 'framer-motion'
import { FUTURE, BRAND } from '../data/content'
import { IMG, VID } from '../data/media'
import { Reveal, LineMask, Words } from '../components/motion'
import { ButtonLink, GoldRule, Kicker, Plate, Arrow, VideoBg } from '../components/ui'

function FutureHero() {
  return (
    <header className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-40 pb-16 md:pb-24">
      <div className="absolute inset-0 z-0">
        <VideoBg src={VID.heroSection} poster={IMG.sustainable} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/50" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
      </div>
      <div className="container-luxe relative z-10 text-cream">
        <Kicker className="text-brass-light">The Future and Beyond</Kicker>
        <h1 className="display mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <LineMask lines={['To the future,', 'and beyond.']} stagger={0.1} mount lineClass="text-cream" />
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">{FUTURE.body}</p>
        <GoldRule className="mt-12" />
      </div>
    </header>
  )
}

function FeatureBlock({ index, title, body, tag }) {
  return (
    <Reveal>
      <div className="group relative overflow-hidden rounded-sm border border-cream/15 bg-ink-soft p-9 md:p-12">
        <div className="absolute -right-8 -top-10 font-serif text-[10rem] font-light leading-none text-cream/[0.04] transition-transform duration-700 group-hover:-translate-y-2">
          {index}
        </div>
        <span className="relative text-[11px] uppercase tracking-luxe text-brass-light">{tag}</span>
        <h3 className="relative mt-5 font-serif text-3xl font-light md:text-4xl">{title}</h3>
        <p className="relative mt-5 max-w-xl text-cream/60">{body}</p>
      </div>
    </Reveal>
  )
}

export default function Future() {
  return (
    <>
      <FutureHero />

      {/* Intro line */}
      <section className="container-luxe py-16 md:py-24">
        <Reveal>
          <p className="mx-auto max-w-4xl text-center font-serif text-3xl font-light leading-snug md:text-[2.75rem]">
            <Words text="Luxury travel, quietly sustainable. The future of arrival, quietly." />
          </p>
        </Reveal>
      </section>

      {/* Dark feature section */}
      <section className="relative overflow-hidden bg-ink py-24 text-cream md:py-32">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="container-luxe relative grid gap-6 lg:grid-cols-2">
          <FeatureBlock
            index="01"
            tag="Greener aspirations"
            title="A greener future."
            body={FUTURE.sustainable}
          />
          <FeatureBlock
            index="02"
            tag="Discreet security"
            title="Armoured, on request."
            body={FUTURE.armoured}
          />
        </div>
      </section>

      {/* Image + vision statement */}
      <section className="container-luxe py-24 md:py-32">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <Reveal>
              <Kicker>The vision ahead</Kicker>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.75rem)]">
                <LineMask lines={['Here for', 'many years', 'to come.']} />
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
                We intend to be here for many years to come — refining the service, lowering its footprint, and holding the standard at every arrival.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <ButtonLink to="/vision" variant="ghost" className="mt-9">
                Revisit the vision
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal>
            <Plate src={IMG.sustainable} alt="The greener future of arrival" ratio="aspect-[5/6]" className="rounded-sm" />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden py-28 md:py-40">
        <div className="absolute inset-0 z-0">
          <VideoBg src={VID.merc} poster={IMG.road} preload="metadata" />
        </div>
        <div className="absolute inset-0 z-0 bg-ink/80" />
        <div className="container-luxe relative z-10 text-center text-cream">
          <Reveal>
            <Kicker className="text-brass-light">{BRAND.intro}</Kicker>
            <h2 className="display mx-auto mt-6 max-w-3xl text-[clamp(2.5rem,7vw,5rem)]">
              The future of arrival.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12">
              <ButtonLink to="/enquiries">Reserve a Journey</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { LineMask } from './motion'
import { GoldRule, Kicker } from './ui'

export default function PageHero({ eyebrow, title, lines, intro, image }) {
  const titleLines = lines || (title ? [title] : [])
  return (
    <header className="relative isolate overflow-hidden pt-40 pb-16 md:pt-52 md:pb-24">
      {image && (
        <>
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.16]"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-cream/40 via-cream/70 to-cream" />
        </>
      )}
      <div className="container-luxe relative z-10">
        <Kicker>{eyebrow}</Kicker>
        <h1 className="display mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <LineMask lines={titleLines} stagger={0.1} mount />
        </h1>
        {intro && (
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{intro}</p>
        )}
        <GoldRule className="mt-12" />
      </div>
    </header>
  )
}

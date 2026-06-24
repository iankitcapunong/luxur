import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ENQUIRY, SERVICES, BRAND, STEPS } from '../data/content'
import { IMG } from '../data/media'
import PageHero from '../components/PageHero'
import { Reveal, StaggerGroup, fadeUp } from '../components/motion'
import { GoldRule, Kicker, Arrow } from '../components/ui'

function Field({ label, name, type = 'text', required, value, onChange, error, placeholder, autoComplete }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-wide2 text-muted">
        {label} {required && <span className="text-brass">*</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className={`w-full border-b bg-transparent py-3 font-sans text-base text-ink placeholder:text-muted/40 transition-colors focus:outline-none ${
          error ? 'border-red-500' : 'border-ink/25 focus:border-brass'
        }`}
      />
      {error && <span className="mt-1.5 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export default function Enquiries() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    pickup: '',
    destination: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please share your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'A valid email, please.'
    if (!form.service) er.service = 'Select a service.'
    if (!form.pickup.trim()) er.pickup = 'Where shall we collect you?'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    if (Object.keys(er).length) {
      setErrors(er)
      return
    }
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow={ENQUIRY.eyebrow}
        lines={['One enquiry.', 'We attend', 'to the rest.']}
        intro={ENQUIRY.body}
        image={IMG.blackCar}
      />

      <section className="container-luxe grid gap-16 py-12 md:grid-cols-[1.3fr_0.9fr] md:py-20">
        {/* Form */}
        <div>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[26rem] flex-col items-start justify-center rounded-sm border border-line bg-cream-deep p-10 md:p-14"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-brass-light"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
                <h2 className="display mt-8 text-4xl">Received. Consider it handled.</h2>
                <p className="mt-4 max-w-md text-muted">{ENQUIRY.success}</p>
                <p className="mt-2 max-w-md text-sm text-muted">
                  A driver is being assigned to your journey. We will confirm by return, within the hour.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', phone: '', service: '', date: '', pickup: '', destination: '', notes: '' })
                  }}
                  className="mt-8 text-[12px] uppercase tracking-wide2 text-brass link-underline"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-10"
              >
                <div>
                  <Kicker>Select a service</Kicker>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SERVICES.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => { setForm((f) => ({ ...f, service: s.title })); setErrors((er) => ({ ...er, service: undefined })) }}
                        className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                          form.service === s.title
                            ? 'border-ink bg-ink text-cream'
                            : 'border-ink/25 text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                  {errors.service && <span className="mt-2 block text-xs text-red-600">{errors.service}</span>}
                </div>

                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <Field label="Full name" name="name" required value={form.name} onChange={set} error={errors.name} placeholder="Your name" autoComplete="name" />
                  <Field label="Email address" name="email" type="email" required value={form.email} onChange={set} error={errors.email} placeholder="you@email.com" autoComplete="email" />
                  <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={set} placeholder="+44 …" autoComplete="tel" />
                  <Field label="Journey date" name="date" type="date" value={form.date} onChange={set} />
                  <Field label="Pickup address" name="pickup" required value={form.pickup} onChange={set} error={errors.pickup} placeholder="Where we collect you" />
                  <Field label="Destination" name="destination" value={form.destination} onChange={set} placeholder="Where we take you" />
                </div>

                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-wide2 text-muted">
                    Notes for the driver (gate code, floor, arrival notes…)
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={set}
                    placeholder="A line about your journey"
                    className="w-full resize-none border-b border-ink/25 bg-transparent py-3 text-base placeholder:text-muted/40 focus:border-brass focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-ink bg-ink px-10 py-4 text-[12px] uppercase tracking-wide2 text-cream"
                >
                  <span className="absolute inset-0 translate-y-full bg-brass transition-transform duration-500 ease-luxe group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
                    Send Enquiry <Arrow className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Aside */}
        <aside className="md:border-l md:border-line md:pl-12">
          <Reveal>
            <Kicker>Or reach the desk</Kicker>
            <div className="mt-6 space-y-5">
              <a href={`tel:${BRAND.phone.replace(/\s|\(|\)/g, '')}`} className="block">
                <span className="block text-[11px] uppercase tracking-wide2 text-muted">Phone · 24/7 dispatch</span>
                <span className="font-serif text-2xl">{BRAND.phone}</span>
              </a>
              <a href={`mailto:${BRAND.email}`} className="block">
                <span className="block text-[11px] uppercase tracking-wide2 text-muted">Email our team</span>
                <span className="font-serif text-2xl">{BRAND.email}</span>
              </a>
            </div>
          </Reveal>

          <GoldRule className="my-10" />

          <Reveal delay={0.1}>
            <Kicker>Three steps. None of them yours.</Kicker>
            <StaggerGroup className="mt-6 space-y-6" amount={0.08}>
              {STEPS.map((s) => (
                <motion.div key={s.index} variants={fadeUp} className="flex gap-4">
                  <span className="font-serif text-xl text-brass">{s.index}</span>
                  <div>
                    <p className="font-serif text-lg">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.head}</p>
                  </div>
                </motion.div>
              ))}
            </StaggerGroup>
          </Reveal>

          <GoldRule className="my-10" />
          <Reveal delay={0.2}>
            <p className="font-serif text-xl font-light italic text-ink/80">
              “Your time is held the moment we hear from you.”
            </p>
            <p className="mt-4 text-sm text-muted">{BRAND.fleet}</p>
          </Reveal>
        </aside>
      </section>
    </>
  )
}

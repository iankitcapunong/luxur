import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND, FAQ } from '../data/content'

const GREETING =
  "Good day. I'm the Luxury Transport concierge, happy to help with bookings, vehicles, pricing or anything else. What can I answer for you?"

const QUICK = [
  { label: 'How do I book?', key: 'How do I book?' },
  { label: 'What vehicles?', key: 'What vehicles do you run?' },
  { label: 'Pricing', key: 'How is pricing set?' },
  { label: 'Speak to the desk', key: '__desk' },
]

const DESK_REPLY = `Of course. ${BRAND.phone} (24/7 dispatch) or ${BRAND.email}. You can also use the enquiry form and we'll be back to you within the hour.`
const FALLBACK = `I don't have that to hand. The fastest route is the enquiry form on this site, or email ${BRAND.email} and we'll reply inside the hour.`

function answerFor(text) {
  if (text === '__desk') return DESK_REPLY
  const hit = FAQ.find((f) => f.q === text)
  if (hit) return hit.a
  const t = text.toLowerCase()
  const fuzzy = FAQ.find((f) =>
    f.q.toLowerCase().split(' ').some((w) => w.length > 3 && t.includes(w))
  )
  return fuzzy ? fuzzy.a : FALLBACK
}

export default function ConciergeChat() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: GREETING }])
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [msgs, open])

  const send = (raw) => {
    const text = (raw ?? input).trim()
    if (!text && raw == null) return
    const userText = raw === '__desk' ? 'Speak to the desk' : raw === undefined ? input : QUICK.find((q) => q.key === raw)?.label || raw
    setMsgs((m) => [...m, { from: 'user', text: userText }])
    setInput('')
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: answerFor(raw ?? text) }])
    }, 480)
  }

  return (
    <>
      {/* Launcher */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 180, damping: 16 }}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Need help? Ask us'}
        className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-ink/15 bg-ink py-3 pl-5 pr-4 text-cream shadow-[0_18px_50px_-12px_rgba(14,14,12,0.5)]"
      >
        <span className="hidden text-[11px] uppercase tracking-wide2 sm:block">
          {open ? 'Close' : 'Concierge'}
        </span>
        <span className="relative flex h-7 w-7 items-center justify-center">
          <span className="absolute inline-flex h-2 w-2 -right-0 -top-0 rounded-full bg-brass-light">
            {!open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-light opacity-70" />}
          </span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.7-.85L3 21l1.85-5.8A8.5 8.5 0 1 1 21 11.5z" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 flex h-[30rem] w-[min(92vw,23rem)] flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream shadow-[0_30px_80px_-20px_rgba(14,14,12,0.45)]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-line bg-cream-deep px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-serif text-brass-light">L</span>
              <div className="leading-tight">
                <p className="font-serif text-lg">Luxury Transport Concierge</p>
                <p className="text-[10px] uppercase tracking-luxe text-brass">Online · replies in moments</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === 'bot'
                      ? 'bg-cream-deep text-ink'
                      : 'ml-auto bg-ink text-cream'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
            </div>

            {/* Quick replies */}
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {QUICK.map((q) => (
                <button
                  key={q.key}
                  onClick={() => send(q.key)}
                  className="rounded-full border border-ink/20 px-3 py-1.5 text-[11px] tracking-wide text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
              className="flex items-center gap-2 border-t border-line px-4 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything: bookings, pricing, vehicles…"
                aria-label="Message the concierge"
                className="w-full bg-transparent text-sm placeholder:text-muted/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

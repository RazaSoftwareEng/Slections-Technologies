import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiX, HiArrowRight, HiCheck } from 'react-icons/hi'

const NEXT_VISION = 'https://www.nextvision-technologies.com/'
const perks = ['Same team', 'Same services', 'Same support']

// Fixed positions so the sparkles look the same on every render (and in pre-rendered HTML)
const sparkles = [
  [8, 22, 3], [18, 62, 2], [6, 78, 2], [30, 40, 2], [88, 18, 3], [94, 52, 2],
  [80, 70, 2], [70, 30, 2], [52, 12, 2], [42, 88, 2], [62, 94, 3], [24, 92, 2],
]

function NvMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nv-grad-modal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path d="M3 22V2h5l8 12.5V2h5v20h-5L8 9.5V22z" fill="url(#nv-grad-modal)" />
    </svg>
  )
}

// Catches every WhatsApp link on the site (wa.me) and first tells the visitor
// that Selections Technologies is now Next Vision Technologies.
export default function WhatsAppNotice() {
  const [href, setHref] = useState(null)
  const close = () => setHref(null)

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = e.target.closest?.('a[href*="wa.me/"]')
      if (!link) return
      e.preventDefault()
      setHref(link.href)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    if (!href) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [href])

  const proceed = () => {
    window.open(href, '_blank', 'noopener,noreferrer')
    close()
  }

  return (
    <AnimatePresence>
      {href && (
        <m.div
          key="wa-notice"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0618]/80 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-notice-title"
            className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#2a0f5c] via-[#4c1d95] to-[#7e2a8c] px-6 pb-6 pt-8 text-center text-white shadow-2xl shadow-fuchsia-900/50 sm:px-10"
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glows + sparkles */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-60 w-60 rounded-full bg-pink-500/30 blur-3xl" />
            {sparkles.map(([x, y, s], i) => (
              <span
                key={i}
                className="pointer-events-none absolute rounded-full bg-white motion-safe:animate-pulse"
                style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, opacity: 0.7, animationDelay: `${(i % 5) * 0.4}s` }}
              />
            ))}

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              <HiX size={18} />
            </button>

            <div className="relative">
              {/* Logo */}
              <a href={NEXT_VISION} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3">
                <NvMark className="h-11 w-11 drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]" />
                <span className="border-l border-white/30 pl-3 text-left leading-none">
                  <span className="block text-xl font-extrabold tracking-wide">NEXT VISION</span>
                  <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-pink-300">TECHNOLOGIES</span>
                </span>
              </a>

              <div className="mt-6">
                <span className="inline-block rounded-full border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white/90">
                  Selections Technologies is now
                </span>
              </div>

              <h2 id="wa-notice-title" className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                <span className="bg-gradient-to-r from-violet-300 via-pink-400 to-pink-500 bg-clip-text text-transparent">
                  Next Vision
                </span>
                <span className="mt-1 block text-2xl text-white sm:text-3xl">Technologies</span>
              </h2>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {perks.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90"
                  >
                    <HiCheck className="text-amber-300" size={14} /> {p}
                  </span>
                ))}
              </div>

              <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-white/80">
                We've moved to a new name with the same people behind it. Continue to WhatsApp and our team will reply as
                usual.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={proceed}
                  autoFocus
                  className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-orange-400 px-6 py-3.5 font-bold text-white shadow-lg shadow-pink-500/40 ring-2 ring-white/80 ring-offset-2 ring-offset-transparent hover:brightness-110 transition"
                >
                  <FaWhatsapp size={19} /> Continue to WhatsApp
                </button>
                <a
                  href={NEXT_VISION}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Visit website <HiArrowRight size={17} />
                </a>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4 text-sm text-white/70">
                <button type="button" onClick={close} className="hover:text-white transition-colors">
                  Maybe later
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

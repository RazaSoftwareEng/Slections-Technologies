import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { HiX, HiArrowRight, HiOutlineCalendar } from 'react-icons/hi'
import { team } from '../data/team'
import logo from '../assests/logo.webp'

const NEW_YEAR = new Date(2027, 0, 1) // local midnight, 1 Jan 2027
const SHOW_UNTIL = new Date(2027, 0, 11) // popup stops appearing after 10 Jan 2027

const sparkles = [
  [6, 30, 3], [12, 58, 2], [5, 74, 3], [22, 46, 2], [90, 26, 2], [95, 62, 3],
  [84, 80, 2], [72, 40, 2], [55, 8, 2], [40, 84, 2], [64, 92, 3], [28, 94, 2],
  [16, 14, 2], [78, 12, 3], [48, 50, 2], [97, 44, 2],
]

// Hanging baubles in the site's blue / cyan palette, with a touch of gold
const ornaments = [
  { left: '9%', len: 36, color: 'from-sky-300 to-brand-blue', delay: 0 },
  { left: '21%', len: 60, color: 'from-amber-200 to-amber-500', delay: 0.6, small: true },
  { left: '74%', len: 24, color: 'from-cyan-200 to-brand-cyan', delay: 0.3, small: true },
  { left: '86%', len: 40, color: 'from-sky-300 to-brand-blue', delay: 0.9 },
]

function timeLeft() {
  const ms = Math.max(0, NEW_YEAR - Date.now())
  const s = Math.floor(ms / 1000)
  return { done: ms === 0, days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, mins: Math.floor(s / 60) % 60, secs: s % 60 }
}

// Christmas / New Year greeting. Opens every time the home page loads during the season.
export default function HolidayPopup() {
  const [open, setOpen] = useState(false)
  const [left, setLeft] = useState(timeLeft)

  // Open after mount only, so the pre-rendered HTML never contains it
  useEffect(() => {
    if (Date.now() >= SHOW_UNTIL) return
    const t = setTimeout(() => setOpen(true), 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const tick = setInterval(() => setLeft(timeLeft()), 1000)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearInterval(tick)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const isNewYear = left.done
  const names = team.map((t) => t.name.split(' ')[0])
  const signedBy = names.length > 1 ? `${names.slice(0, -1).join(', ')} & ${names.at(-1)}` : names[0]

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="holiday"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-dark/80 backdrop-blur-md p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="holiday-title"
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy via-[#0f2259] to-[#0b3a5c] text-center text-white shadow-2xl shadow-brand-blue/30"
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorations (fixed to the card, not the scrolling content) */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-brand-blue/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-brand-cyan/25 blur-3xl" />
            {sparkles.map(([x, y, s], i) => (
              <span
                key={i}
                className="pointer-events-none absolute rounded-full bg-white motion-safe:animate-pulse"
                style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, opacity: 0.7, animationDelay: `${(i % 6) * 0.35}s` }}
              />
            ))}
            {ornaments.map(({ left: l, len, color, delay, small }, i) => (
              <m.div
                key={i}
                className="pointer-events-none absolute top-0 flex origin-top flex-col items-center"
                style={{ left: l }}
                animate={{ rotate: [-4, 4, -4] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay }}
              >
                <span className="w-px bg-white/35" style={{ height: len }} />
                <span className="h-1.5 w-2 rounded-t-sm bg-amber-200" />
                <span className={`rounded-full bg-gradient-to-br ${color} shadow-lg ${small ? 'h-3.5 w-3.5' : 'h-5 w-5 sm:h-6 sm:w-6'}`} />
              </m.div>
            ))}

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-navy/40 text-white/80 hover:bg-white/10 hover:text-white transition-colors sm:right-4 sm:top-4"
            >
              <HiX size={18} />
            </button>

            {/* Scrolls inside the card on short screens, so nothing gets cut off */}
            <div className="relative max-h-[calc(100dvh-1.5rem)] overflow-y-auto px-5 pb-5 pt-12 sm:max-h-[calc(100dvh-2rem)] sm:px-8 sm:pb-6 sm:pt-14">
              <div className="inline-block rounded-xl bg-white px-3 py-1.5 shadow-lg">
                <img src={logo} alt="Selections Technologies" className="h-7 w-auto object-contain sm:h-8" width="170" height="32" />
              </div>

              <h2 id="holiday-title" className="mt-4 font-extrabold leading-tight sm:mt-5">
                <span className="block bg-gradient-to-r from-sky-300 via-brand-cyan to-sky-400 bg-clip-text text-3xl text-transparent sm:text-5xl">
                  {isNewYear ? 'Happy New Year' : 'Merry Christmas'} 🎄
                </span>
                <span className="mt-1 block text-lg sm:mt-2 sm:text-2xl">
                  {isNewYear ? 'Welcome to 2027 ✨' : '& Happy New Year 2027'}
                </span>
              </h2>

              {!isNewYear && (
                <div className="mt-4 sm:mt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 sm:text-xs">New Year 2027 starts in</p>
                  <div className="mx-auto mt-2.5 grid max-w-xs grid-cols-4 gap-2 sm:max-w-sm sm:gap-2.5">
                    {[
                      [left.days, 'Days'],
                      [left.hours, 'Hours'],
                      [left.mins, 'Mins'],
                      [left.secs, 'Secs'],
                    ].map(([v, label]) => (
                      <div key={label} className="rounded-xl border border-white/10 bg-white/[0.07] py-2 backdrop-blur-sm sm:rounded-2xl sm:py-2.5">
                        <p className="text-xl font-extrabold tabular-nums sm:text-2xl">{String(v).padStart(2, '0')}</p>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-300 sm:text-[10px]">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-[15px]">
                Thank you for being part of our journey this year. Wishing you and your family a joyful Christmas and a
                happy, successful New Year.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:gap-3">
                <Link
                  to="/book-demo"
                  onClick={close}
                  className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-blue/40 hover:brightness-110 transition sm:text-base"
                >
                  <HiOutlineCalendar size={18} /> Book a free consultation
                </Link>
                <button
                  type="button"
                  onClick={close}
                  autoFocus
                  className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors sm:text-base"
                >
                  Enter website <HiArrowRight size={17} />
                </button>
              </div>

              <div className="mt-5 flex flex-col items-center justify-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-300 sm:flex-row sm:gap-3 sm:text-sm">
                <div className="flex -space-x-2.5">
                  {team.map((t) => (
                    <img
                      key={t.name}
                      src={t.photo}
                      alt={t.name}
                      className="h-8 w-8 rounded-full border-2 border-white/80 object-cover sm:h-9 sm:w-9"
                      width="36"
                      height="36"
                    />
                  ))}
                </div>
                <p>
                  With best wishes from <span className="font-bold text-white">{signedBy}</span>
                </p>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

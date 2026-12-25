import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RichText from './RichText'
import { m } from 'framer-motion'
import { HiArrowRight, HiCheck, HiX, HiOutlineClock, HiOutlineShieldCheck, HiOutlineBadgeCheck, HiOutlineSupport } from 'react-icons/hi'
import { FaStar, FaWhatsapp, FaMedal, FaCrown, FaGem } from 'react-icons/fa'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

function Orb({ className }) {
  return <div className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`} />
}

// ─── Limited-time launch offer ─────────────────────────────────────────
// Edit the end date / regular prices here. When the deadline passes the countdown
// disappears and every card switches to its regular price automatically.
export const OFFER = {
  endsAt: '2026-11-30T23:59:59Z', // 30 November, end of day UK time (GMT)
  endLabel: '30 November',
  title: 'Launch Offer: First 100 New Customers',
}

const msLeft = () => new Date(OFFER.endsAt).getTime() - Date.now()

// Pre-rendered HTML always shows the offer; the browser then corrects it if the offer has ended
export function useOffer() {
  const [left, setLeft] = useState(null)
  useEffect(() => {
    setLeft(msLeft())
    const id = setInterval(() => setLeft(msLeft()), 1000)
    return () => clearInterval(id)
  }, [])
  return { active: left === null || left > 0, left }
}

const pad = (n) => String(n).padStart(2, '0')

export const money = (n) => `$${n.toLocaleString('en-US')}`

function OfferCountdown({ left }) {
  const total = left === null ? null : Math.max(0, Math.floor(left / 1000))
  const units = [
    { label: 'Days', value: total === null ? '--' : pad(Math.floor(total / 86400)) },
    { label: 'Hours', value: total === null ? '--' : pad(Math.floor((total % 86400) / 3600)) },
    { label: 'Mins', value: total === null ? '--' : pad(Math.floor((total % 3600) / 60)) },
    { label: 'Secs', value: total === null ? '--' : pad(total % 60) },
  ]
  return (
    <div className="relative max-w-6xl mx-auto mb-16 overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#13286b] to-brand-blue p-5 sm:p-8 lg:p-10 shadow-2xl shadow-brand-blue/20">
      <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-cyan/30 blur-3xl pointer-events-none" />

      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        {/* Offer details */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 mb-4 px-3 py-1 rounded-full bg-red-500 text-white text-[11px] font-bold tracking-wider uppercase shadow-lg shadow-red-500/30">
            <HiOutlineClock className="w-3.5 h-3.5" /> Limited Time Offer
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            Save up to <span className="text-brand-cyan">45%</span> on every plan
          </p>
          <p className="mt-2 text-sm sm:text-base text-blue-100 leading-relaxed">
            Exclusive launch pricing for our first 100 new customers. Ends {OFFER.endLabel} or when all spots are taken.
          </p>
          <ul className="mt-5 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-white/90">
            {['All 3 plans included', 'Only 100 spots', 'No setup fees'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-brand-cyan/20 text-brand-cyan flex items-center justify-center">
                  <HiCheck className="w-3.5 h-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Countdown */}
        <div className="w-full lg:w-auto">
          <p className="mb-3 text-center text-xs font-semibold tracking-widest uppercase text-blue-100">Offer ends in</p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto" role="timer" aria-label={`Offer ends ${OFFER.endLabel}`}>
            {units.map((u) => (
              <div key={u.label} className="flex flex-col items-center justify-center rounded-2xl bg-white text-center py-3 sm:py-4 sm:min-w-[92px] shadow-lg shadow-black/20">
                <span className="text-3xl sm:text-4xl font-extrabold text-navy tabular-nums leading-none">{u.value}</span>
                <span className="mt-1.5 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-slate-500">{u.label}</span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-4 flex items-center justify-center gap-2 w-full max-w-md mx-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-blue text-white font-bold shadow-lg shadow-brand-cyan/30 hover:opacity-95 transition-opacity"
          >
            Claim Your Spot <HiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  )
}

export const growthPlans = [
  {
    name: 'Silver Plan',
    icon: FaMedal,
    price: 249,
    regularPrice: 450,
    tagline: 'Everything a small business needs to get online and start growing.',
    badge: 'Starter',
    theme: {
      bar: 'from-slate-300 via-slate-500 to-slate-300',
      card: 'bg-gradient-to-b from-slate-50 to-white border-slate-300 shadow-xl shadow-slate-300/40',
      icon: 'bg-gradient-to-br from-slate-400 to-slate-700 text-white shadow-lg shadow-slate-400/40',
      badge: 'bg-slate-100 text-slate-700 border-slate-200',
      label: 'text-slate-600',
      check: 'bg-slate-200 text-slate-700',
      button: 'bg-gradient-to-r from-slate-700 to-slate-900 text-white shadow-lg shadow-slate-500/30 hover:from-slate-800 hover:to-black',
    },
    groups: [
      { title: 'Website', items: ['[Business website](/services/web-development): up to 5 pages', 'Mobile responsive design', 'WhatsApp button & contact form'] },
      { title: 'SEO', items: ['[On-page SEO](/services/seo) for up to 5 pages', 'Up to 10 SEO keywords tracked', 'Meta titles & descriptions setup'] },
      { title: 'Marketing', items: ['Google Business Profile setup', '8 [social media posts](/services/digital-marketing) / month'] },
    ],
    excluded: ['Paid ads management', 'AI chatbot & automation'],
  },
  {
    name: 'Gold Plan',
    icon: FaCrown,
    price: 449,
    regularPrice: 799,
    tagline: 'Website, SEO, ads and an AI chatbot, built to generate leads.',
    popular: true,
    groups: [
      { title: 'Website', items: ['[Business website](/services/web-development): up to 10 pages', 'Blog / CMS for easy updates', 'Speed & performance optimisation'] },
      { title: 'SEO', items: ['Up to 20 [SEO keywords](/services/seo) tracked', 'URL structure & canonical review', 'Local directory submissions'] },
      { title: 'Marketing', items: ['16 social media posts / month', '[Meta or Google Ads management](/services/meta-google-ads)'] },
      { title: 'AI & Automation', items: ['[AI website chatbot](/services/ai-chatbot-development) for FAQs & lead capture'] },
    ],
    excluded: ['CRM & workflow automation'],
  },
  {
    name: 'Platinum Plan',
    icon: FaGem,
    price: 849,
    regularPrice: 1499,
    tagline: 'A complete digital growth engine with advanced AI automation.',
    badge: 'Best Value',
    theme: {
      bar: 'from-violet-500 via-fuchsia-500 to-indigo-500',
      card: 'bg-gradient-to-b from-violet-50 to-white border-violet-300 shadow-xl shadow-violet-300/40',
      icon: 'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-lg shadow-violet-400/40',
      badge: 'bg-violet-100 text-violet-700 border-violet-200',
      label: 'text-violet-600',
      check: 'bg-violet-100 text-violet-600',
      button: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30 hover:from-violet-700 hover:to-fuchsia-700',
    },
    groups: [
      { title: 'Website', items: ['Website or [e-commerce store](/services/ecommerce-solutions): up to 40 pages', 'Custom features & integrations'] },
      { title: 'SEO', items: ['Up to 50 [SEO keywords](/services/seo) tracked', 'Competitor & keyword gap analysis', 'Internal linking & content optimisation'] },
      { title: 'Marketing', items: ['Full [social media management](/services/digital-marketing)', 'Meta + Google Ads with A/B testing'] },
      { title: 'AI & Automation', items: ['AI chatbot + [WhatsApp automation](/services/ai-automation)', '[CRM integration](/services/crm-development) & lead automation workflows', 'Dedicated account manager & priority support'] },
    ],
    excluded: [],
  },
]

export default function PricingPlans({ showHeader = true }) {
  // Without the section's own h2, plan names are the next heading level below the page h1
  const PlanHeading = showHeader ? 'h3' : 'h2'
  const { active: offerOn, left } = useOffer()

  return (
    <section className="py-24 bg-gradient-to-b from-white via-surface to-white relative overflow-hidden">
      <Orb className="w-96 h-96 bg-brand-blue -top-32 -left-32 opacity-[0.07]" />
      <Orb className="w-96 h-96 bg-violet-500 -bottom-32 -right-32 opacity-[0.07]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <m.span
              variants={fadeUp}
              className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-blue-700 text-xs font-semibold tracking-widest uppercase mb-4"
            >
              Growth Packages
            </m.span>
            <m.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-navy mb-4 leading-tight">
              Website, Marketing & SEO: <span className="text-gradient">All in One Plan</span>
            </m.h2>
            <m.p variants={fadeUp} className="text-slate-500 text-base leading-relaxed mb-4">
              Stop juggling multiple agencies. Each package combines a professional website, SEO, digital
              marketing and smart AI automation, so your business grows on every channel.
            </m.p>
            <m.div variants={fadeUp}>
              <Link to="/pricing" className="inline-flex items-center gap-1.5 text-brand-blue font-semibold text-sm hover:gap-2.5 transition-all">
                Compare all plans in detail <HiArrowRight />
              </Link>
            </m.div>
          </m.div>
        )}

        {offerOn && <OfferCountdown left={left} />}

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto"
        >
          {growthPlans.map((plan, i) => {
            const Icon = plan.icon
            const dark = plan.popular
            const t = plan.theme
            return (
              <m.div
                key={plan.name}
                variants={fadeUp}
                custom={i}
                className={`group relative rounded-3xl transition-all duration-300 hover:-translate-y-2 ${
                  dark
                    ? 'p-[2px] bg-gradient-to-b from-brand-blue via-brand-cyan to-brand-blue shadow-2xl shadow-brand-blue/30 md:-my-4'
                    : ''
                }`}
              >
                <div
                  className={`relative h-full flex flex-col rounded-3xl p-8 overflow-hidden ${
                    dark ? 'bg-navy text-white' : `border-2 ${t.card} group-hover:shadow-2xl transition-shadow duration-300`
                  }`}
                >
                  {dark ? (
                    <>
                      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-brand-blue/30 blur-3xl" />
                      <div className="absolute inset-0 hero-grid opacity-20" />
                    </>
                  ) : (
                    <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${t.bar}`} />
                  )}

                  <div className="relative flex items-start justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                        dark ? 'bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-blue/40' : t.icon
                      }`}
                    >
                      <Icon />
                    </div>
                    {dark ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-cyan text-[11px] font-bold tracking-wider uppercase">
                        <FaStar className="w-3 h-3" /> Most Popular
                      </span>
                    ) : (
                      <span className={`px-3 py-1 rounded-full border text-[11px] font-bold tracking-wider uppercase ${t.badge}`}>
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <PlanHeading className={`relative text-2xl font-bold mb-2 ${dark ? 'text-white' : 'text-navy'}`}>{plan.name}</PlanHeading>
                  <p className={`relative text-sm leading-relaxed mb-6 min-h-[2.5rem] ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.tagline}
                  </p>

                  <div className="relative mb-6">
                    {offerOn && (
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                          Regular <span className="font-bold line-through decoration-red-500 decoration-2">{money(plan.regularPrice)}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[11px] font-bold tracking-wide">
                          SAVE {Math.round((1 - plan.price / plan.regularPrice) * 100)}%
                        </span>
                      </div>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className={`text-2xl font-bold self-start mt-2 ${dark ? 'text-slate-300' : 'text-slate-400'}`}>$</span>
                      <span className={`text-5xl lg:text-6xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>
                        {(offerOn ? plan.price : plan.regularPrice).toLocaleString('en-US')}
                      </span>
                      <span className={`text-sm font-medium ${dark ? 'text-slate-300' : 'text-slate-500'}`}>/month</span>
                    </div>
                    {offerOn ? (
                      <div className={`mt-3 flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                        dark ? 'bg-white/10 text-brand-cyan' : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        <span>You save {money(plan.regularPrice - plan.price)}/month</span>
                        <span className={`inline-flex items-center gap-1 ${dark ? 'text-slate-300' : 'text-slate-500'}`}>
                          <HiOutlineClock className="w-3.5 h-3.5" /> Ends {OFFER.endLabel}
                        </span>
                      </div>
                    ) : (
                      <p className="text-xs mt-1 text-slate-400">Billed monthly</p>
                    )}
                  </div>

                  <div className={`relative h-px mb-6 ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />

                  <div className="relative flex-1 space-y-5 mb-8">
                    {plan.groups.map((g) => (
                      <div key={g.title}>
                        <p className={`text-[11px] font-bold tracking-widest uppercase mb-2.5 ${dark ? 'text-brand-cyan' : t.label}`}>
                          {g.title}
                        </p>
                        <ul className="space-y-2.5">
                          {g.items.map((f) => (
                            <li key={f} className="flex items-start gap-3 text-sm">
                              <span
                                className={`mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${
                                  dark ? 'bg-brand-cyan/20 text-brand-cyan' : t.check
                                }`}
                              >
                                <HiCheck className="w-3.5 h-3.5" />
                              </span>
                              <span className={dark ? 'text-slate-200' : 'text-slate-700'}>
                                <RichText
                                  text={f}
                                  linkClassName={`font-semibold underline underline-offset-2 transition-colors ${
                                    dark ? 'text-white decoration-brand-cyan/50 hover:text-brand-cyan' : 'text-navy decoration-brand-blue/30 hover:text-brand-blue'
                                  }`}
                                />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {plan.excluded.length > 0 && (
                      <ul className="space-y-2.5 pt-1">
                        {plan.excluded.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm">
                            <span
                              className={`mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${
                                dark ? 'bg-white/5 text-slate-500' : 'bg-slate-100 text-slate-400'
                              }`}
                            >
                              <HiX className="w-3 h-3" />
                            </span>
                            <span className={`line-through ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    className={`relative inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 font-semibold rounded-xl transition-all ${
                      dark
                        ? 'bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-blue/40 hover:opacity-95'
                        : t.button
                    }`}
                  >
                    {offerOn ? 'Claim Offer Price' : 'Get Started'} <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </m.div>
            )
          })}
        </m.div>

        {/* Trust strip + custom plan CTA */}
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mt-16 max-w-6xl mx-auto"
        >
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10 text-sm text-slate-500">
            {[
              { icon: HiOutlineShieldCheck, text: 'No hidden fees' },
              { icon: HiOutlineBadgeCheck, text: 'Website, SEO & marketing in one place' },
              { icon: HiOutlineSupport, text: 'Dedicated support' },
            ].map(({ icon: TIcon, text }) => (
              <span key={text} className="inline-flex items-center gap-2">
                <TIcon className="w-5 h-5 text-brand-blue" /> {text}
              </span>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-navy mb-1">Need a custom package?</h3>
              <p className="text-sm text-slate-500">
                Tell us about your goals and we&apos;ll build a package tailored to your business.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-blue hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-blue/30"
              >
                Get a Free Quote <HiArrowRight />
              </Link>
              <a
                href="https://wa.me/923003209005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 hover:border-green-500 hover:text-green-600 text-navy font-semibold rounded-xl transition-all"
              >
                <FaWhatsapp className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}

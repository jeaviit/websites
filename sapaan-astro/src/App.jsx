import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Mail,
  MapPin,
  Menu,
  X,
  Sparkles,
  Orbit,
  Building2,
  Flame,
  FlaskConical,
  MessageCircle,
  Quote,
  BadgeCheck,
  Telescope,
  Star,
  Plus,
  Send,
  Briefcase,
  Heart,
  Zap,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Contact details
---------------------------------------------------------------- */
const CONTACT = {
  whatsapp: 'https://wa.me/919167300555',
  phone: '+91 91673 00555',
  email: 'sapaann.broker@gmail.com',
  emailHref: 'mailto:sapaann.broker@gmail.com',
  city: 'Himmatnagar, Gujarat 383001',
}

const BRAND = 'SAPAAN'
const BRAND_FULL = 'Astro Solutions'

// Reviews are submitted here (Formspree) → emailed to the owner for approval.
// 1) Create a free form at https://formspree.io (use sapaan.broker@gmail.com)
// 2) Paste your form ID below (replace YOUR_FORM_ID).
// Approved reviews are published by adding them to /public/reviews.json.
const REVIEW_FORM_ENDPOINT = 'https://formspree.io/f/xqeoblgb'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_FULL = [
  {
    icon: Telescope,
    title: 'Astrology Consultation',
    text: 'Clear, technical guidance on the questions that matter most: marriage, money, career, and health, read from your chart without fear or guesswork.',
  },
  {
    icon: Orbit,
    title: 'Horoscope Analysis',
    text: 'A deep, multi-system reading of your Janma Kundali (Parashari, Navamsha, Jaimini, Ashtakavarga) that explains exactly why events unfold the way they do.',
  },
  {
    icon: Zap,
    title: 'Aura Scanning & Energy Diagnosis',
    text: 'See which of the nine planets are draining you and which are lifting you. Your full energy field decoded in person or remotely from a single photo.',
  },
  {
    icon: Building2,
    title: 'Energy Advanced Vastu Consultation',
    text: 'Fix the energy draining your home or business through metallic correction and pyramid placement. No demolition, no broken walls, no costly rebuilds.',
  },
  {
    icon: Sparkles,
    title: 'Nakshatra & Navamsha Based Remedies',
    text: 'Precision remedies mapped to your birth star and Navamsha chart, targeting the exact energetic root behind delays in marriage, career, or wealth.',
  },
  {
    icon: Flame,
    title: 'Graha Shanti & Ritual Services',
    text: 'Yajnas, Navgraha Shanti, and Dosha-peace pujas performed by the book, with the exact auspicious timing for marriage, Griha Pravesh, and new ventures.',
  },
  {
    icon: Briefcase,
    title: 'Business & Career Guidance',
    text: 'Align your work and ventures with your energetic strengths: the right timing, direction, and decisions to break stagnation and unlock growth.',
  },
  {
    icon: Heart,
    title: 'Relationship & Marriage Consultation',
    text: 'Understand the energetic and astrological roots behind relationship friction or delayed marriage, and the remedies that restore harmony.',
  },
]

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10 py-2' : 'glass-warm py-3'
        } rounded-full px-4 sm:px-6 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative flex h-9 w-9 items-center justify-center">
              <img src="/favicon.svg" alt="Sapaan Astro Solutions logo" className="h-full w-full rounded-[10px]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-extrabold tracking-tight text-base text-ink">{BRAND}</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-primary-dark">Astro Solutions</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-tight text-ink/70 hover:text-primary lift-on-hover transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
            WhatsApp
          </a>

          <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-full text-ink" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/60" onClick={() => setOpen(false)} />
        <div
          className={`absolute inset-0 bg-background px-6 pt-5 pb-7 flex flex-col transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display font-extrabold text-xl text-ink">
              {BRAND} <span className="text-primary-dark font-serif italic font-medium text-lg">Astro</span>
            </span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/60">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-0.5 overflow-y-auto py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-semibold text-ink py-2.5 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold w-full shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Connect on WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero - light, airy, warm
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', {
        y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8, stagger: 0.12,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 80% 10%, #E7E0FF 0%, #F6F4FF 45%, #FFFFFF 100%)' }}
      />
      <img
        src="https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1080&q=45"
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchpriority="low"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-multiply"
      />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="absolute inset-0 pointer-events-none">
        {[
          { t: '20%', l: '82%', s: 14, d: '0s' },
          { t: '34%', l: '90%', s: 9, d: '1.4s' },
          { t: '50%', l: '78%', s: 11, d: '2.6s' },
          { t: '15%', l: '70%', s: 7, d: '3.4s' },
          { t: '60%', l: '88%', s: 8, d: '0.8s' },
        ].map((p, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="absolute animate-float text-primary/50"
            style={{ top: p.t, left: p.l, width: p.s, height: p.s, animationDelay: p.d }}
            fill="currentColor"
          >
            <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" />
          </svg>
        ))}
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-start pt-28 pb-16 sm:justify-center sm:pt-0 sm:pb-0 text-center">
        <div className="px-6 sm:px-10 lg:px-16 max-w-4xl">
          <p className="hero-meta inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-primary-dark mb-7">
            <Sparkles className="h-3.5 w-3.5" />
            {BRAND} {BRAND_FULL}
          </p>
          <h1 className="font-display font-extrabold text-ink leading-[0.98] tracking-tight">
            <span className="hero-line-1 block text-3xl sm:text-5xl md:text-6xl">Beyond Predictions,</span>
            <span
              className="hero-line-2 block font-serif italic font-medium text-primary-dark text-5xl sm:text-7xl md:text-8xl mt-2"
              style={{ lineHeight: '0.92' }}
            >
              We Deliver Solutions.
            </span>
          </h1>

          <p className="hero-meta mx-auto max-w-2xl text-ink/70 text-sm sm:text-lg mt-6 sm:mt-8 leading-relaxed">
            Delays in <span className="text-ink font-medium">marriage, money, or career</span> usually trace back to one thing: blocked energy. We scan it, find the root, and fix it with science, not superstition.
          </p>

          <div className="hero-cta mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-4 rounded-full shadow-xl shadow-primary/30"
            >
              <MessageCircle className="h-4 w-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-ink/40">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-ink/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid (light) - now the primary services section
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} className="relative py-16 sm:py-32 px-6 sm:px-10 lg:px-16 bg-stone text-stone-ink overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/12 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Everything we offer</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight text-ink">
              The full system,
              <span className="block font-serif italic font-medium text-primary-dark">under one roof.</span>
            </h2>
          </div>
          <p className="text-stone-ink/60 max-w-md text-base leading-relaxed">
            From scanning your aura to performing Yajnas: scientific, energy-driven solutions for individuals, families, and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES_FULL.map((svc, i) => {
            const Icon = svc.icon
            return (
              <article
                key={i}
                style={{ transitionDelay: visible ? `${i * 70}ms` : '0ms' }}
                className={`svc-tile group relative flex flex-col h-full bg-surface border border-divider rounded-3xl p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(134,59,255,0.25)] hover:shadow-[0_20px_50px_-12px_rgba(134,59,255,0.35)] hover:border-primary/50 hover:-translate-y-2 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/12 border border-primary/25 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-white" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-stone-ink/30 uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3 text-ink">{svc.title}</h3>
                <p className="text-stone-ink/60 text-sm leading-relaxed">{svc.text}</p>
                <div className="mt-auto pt-7">
                  <div className="h-px w-full bg-divider overflow-hidden">
                    <div className="h-full w-0 bg-primary group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 rounded-full shadow-xl shadow-primary/30 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={elemRef}>{count}</span>
}

/* ----------------------------------------------------------------
   Pillars - Approach
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    { n: '01', title: 'Aura Scanning', target: 64, suffix: '+', label: 'parameters checked', desc: 'Every biofield scan checks 64+ energetic parameters, decoding exactly which planetary and numerological frequencies boost you and which drain you.' },
    { n: '02', title: 'Horoscope', target: 5, suffix: '', label: 'astrology systems layered', desc: 'Parashari, Navamsha, Jaimini, Ashtakavarga and Navtara Nakshatra. Read together, not in isolation, for conclusive answers.' },
    { n: '03', title: 'Method', target: 100, suffix: '%', label: 'zero-demolition Vastu', desc: 'We balance corrupted energy lines through metallic rectification and pyramids, without breaking a single brick.' },
  ]

  return (
    <section id="approach" ref={ref} className="relative py-16 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">╱ Why it works</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              The science behind
              <span className="block font-serif italic font-medium text-primary-dark">the solution.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Not marketing numbers. The exact parameters we work with on every single consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {pillars.map((p, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{p.n} / {p.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>

              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-extrabold text-[4.5rem] sm:text-[8rem] md:text-[9rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} />
                </span>
                {p.suffix && (
                  <span className="font-serif italic font-medium text-3xl sm:text-5xl md:text-6xl text-primary-dark mb-2 sm:mb-4">{p.suffix}</span>
                )}
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>

              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div className="h-full bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   AuraVisual - coded "shift your vibration" graphic for Step 03
   (glowing pyramid + emanating aura rings + orbiting energy)
---------------------------------------------------------------- */
function AuraVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="aura-core" cx="50%" cy="52%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="38%" stopColor="#D9CCFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#5B16C9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="aura-pyramid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D9CCFF" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* soft central glow */}
        <circle className="av-breathe" cx="200" cy="212" r="120" fill="url(#aura-core)" />

        {/* static aura layers (depth) */}
        {[58, 92, 128].map((r) => (
          <circle key={r} cx="200" cy="212" r={r} fill="none" stroke="#EFE9FF" strokeOpacity="0.18" strokeWidth="1" />
        ))}

        {/* emanating vibration rings */}
        {[0, 1.1, 2.2, 3.3].map((d, i) => (
          <circle
            key={i}
            className="av-ring"
            cx="200"
            cy="212"
            r="46"
            fill="none"
            stroke="#EFE9FF"
            strokeWidth="1.5"
            style={{ animationDelay: `${d}s` }}
          />
        ))}

        {/* orbiting energy dots */}
        <g className="av-orbit">
          {[[200, 70], [320, 282], [80, 282]].map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#FFFFFF" fillOpacity="0.9" />
          ))}
        </g>

        {/* pyramid */}
        <g className="av-breathe-slow">
          <polygon points="200,150 256,262 144,262" fill="url(#aura-pyramid)" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="200" y1="150" x2="218" y2="262" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" />
          {/* apex bindu */}
          <circle cx="200" cy="150" r="3.2" fill="#FFFFFF" />
        </g>

        {/* twinkling stars */}
        {[[300, 110, 0], [108, 150, 1.2], [292, 320, 2.1], [120, 320, 0.6]].map((s, i) => (
          <path
            key={i}
            className="av-twinkle"
            d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"
            fill="#FFFFFF"
            transform={`translate(${s[0]} ${s[1]})`}
            style={{ animationDelay: `${s[2]}s` }}
          />
        ))}
      </svg>

      <style>{`
        .av-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: av-emanate 4.4s ease-out infinite;
          opacity: 0;
        }
        .av-breathe { transform-box: fill-box; transform-origin: center; animation: av-breathe 6s ease-in-out infinite; }
        .av-breathe-slow { transform-box: fill-box; transform-origin: center; animation: av-breathe 7.5s ease-in-out infinite; }
        .av-orbit { transform-origin: 200px 212px; animation: av-spin 26s linear infinite; }
        .av-twinkle { transform-box: fill-box; transform-origin: center; animation: av-twinkle 3.2s ease-in-out infinite; }
        @keyframes av-emanate {
          0%   { transform: scale(0.45); opacity: 0; }
          14%  { opacity: 0.55; }
          100% { transform: scale(1.55); opacity: 0; }
        }
        @keyframes av-breathe {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.05); }
        }
        @keyframes av-spin { to { transform: rotate(360deg); } }
        @keyframes av-twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.75); }
          50%      { opacity: 1; transform: scale(1.1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .av-ring, .av-breathe, .av-breathe-slow, .av-orbit, .av-twinkle { animation: none; }
          .av-ring { opacity: 0.25; }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   ScanVisual - "read your field" biofield radar for Step 01
---------------------------------------------------------------- */
function ScanVisual() {
  const blips = [[200, 90], [300, 150], [120, 275], [290, 300]]
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="scan-core" cx="50%" cy="52%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#D9CCFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#5B16C9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scan-sweep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        <circle className="sc-breathe" cx="200" cy="210" r="120" fill="url(#scan-core)" />

        {/* subtle biofield silhouette */}
        <g opacity="0.16" fill="#FFFFFF">
          <circle cx="200" cy="178" r="20" />
          <path d="M158 252 Q200 198 242 252 Z" />
        </g>

        {/* scan rings */}
        {[60, 96, 132, 166].map((r) => (
          <circle key={r} cx="200" cy="210" r={r} fill="none" stroke="#EFE9FF" strokeOpacity="0.22" strokeWidth="1" />
        ))}

        {/* crosshair */}
        <line x1="200" y1="44" x2="200" y2="376" stroke="#EFE9FF" strokeOpacity="0.12" />
        <line x1="34" y1="210" x2="366" y2="210" stroke="#EFE9FF" strokeOpacity="0.12" />

        {/* rotating radar sweep */}
        <g className="sc-sweep">
          <polygon points="200,210 168,48 232,48" fill="url(#scan-sweep)" />
          <line x1="200" y1="210" x2="232" y2="48" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
        </g>

        {/* blips */}
        {blips.map((b, i) => (
          <circle key={i} className="sc-blip" cx={b[0]} cy={b[1]} r="3.2" fill="#FFFFFF" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}

        {/* reticle corner brackets */}
        <path d="M40 70 L40 44 L66 44 M360 70 L360 44 L334 44 M40 350 L40 376 L66 376 M360 350 L360 376 L334 376" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />

        <circle className="sc-breathe" cx="200" cy="210" r="4" fill="#FFFFFF" />
      </svg>
      <style>{`
        .sc-sweep { transform-origin: 200px 210px; animation: sc-spin 7s linear infinite; }
        .sc-breathe { transform-box: fill-box; transform-origin: center; animation: sc-breathe 6s ease-in-out infinite; }
        .sc-blip { transform-box: fill-box; transform-origin: center; animation: sc-twinkle 2.6s ease-in-out infinite; }
        @keyframes sc-spin { to { transform: rotate(360deg); } }
        @keyframes sc-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
        @keyframes sc-twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1.1); } }
        @media (prefers-reduced-motion: reduce) { .sc-sweep, .sc-breathe, .sc-blip { animation: none; } }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   DiagnoseVisual - astrological aspect map for Step 02
---------------------------------------------------------------- */
function DiagnoseVisual() {
  const cx = 200, cy = 205
  const houses = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180
    return { x1: cx + 118 * Math.cos(a), y1: cy + 118 * Math.sin(a), x2: cx + 150 * Math.cos(a), y2: cy + 150 * Math.sin(a) }
  })
  const tri = (degs) =>
    degs.map((d) => {
      const a = ((d - 90) * Math.PI) / 180
      return `${(cx + 118 * Math.cos(a)).toFixed(1)},${(cy + 118 * Math.sin(a)).toFixed(1)}`
    }).join(' ')
  const planetsA = [0, 150].map((d) => {
    const a = ((d - 90) * Math.PI) / 180
    return [cx + 86 * Math.cos(a), cy + 86 * Math.sin(a)]
  })
  const pbAng = ((220 - 90) * Math.PI) / 180
  const planetB = [cx + 54 * Math.cos(pbAng), cy + 54 * Math.sin(pbAng)]

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="diag-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#D9CCFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5B16C9" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle className="dg-breathe" cx={cx} cy={cy} r="105" fill="url(#diag-core)" />

        {/* chart ring */}
        <circle cx={cx} cy={cy} r="150" fill="none" stroke="#EFE9FF" strokeOpacity="0.28" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="118" fill="none" stroke="#EFE9FF" strokeOpacity="0.28" strokeWidth="1.5" />
        {houses.map((h, i) => (
          <line key={i} x1={h.x1} y1={h.y1} x2={h.x2} y2={h.y2} stroke="#EFE9FF" strokeOpacity="0.28" strokeWidth="1" />
        ))}

        {/* aspect hexagram */}
        <polygon points={tri([0, 120, 240])} fill="none" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
        <polygon points={tri([60, 180, 300])} fill="none" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />

        {/* orbit guides */}
        <circle cx={cx} cy={cy} r="86" fill="none" stroke="#EFE9FF" strokeOpacity="0.14" />
        <circle cx={cx} cy={cy} r="54" fill="none" stroke="#EFE9FF" strokeOpacity="0.14" />

        {/* orbiting planets */}
        <g className="dg-orbit-a">
          {planetsA.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="#FFFFFF" fillOpacity="0.92" />
          ))}
        </g>
        <g className="dg-orbit-b">
          <circle cx={planetB[0]} cy={planetB[1]} r="3.2" fill="#FFFFFF" fillOpacity="0.85" />
        </g>

        <circle className="dg-breathe" cx={cx} cy={cy} r="5" fill="#FFFFFF" />

        {/* scattered stars */}
        {[[110, 70, 0], [300, 300, 1.3], [315, 110, 2.0]].map((s, i) => (
          <path key={i} className="dg-twinkle" d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z" fill="#FFFFFF" transform={`translate(${s[0]} ${s[1]})`} style={{ animationDelay: `${s[2]}s` }} />
        ))}
      </svg>
      <style>{`
        .dg-breathe { transform-box: fill-box; transform-origin: center; animation: dg-breathe 6.5s ease-in-out infinite; }
        .dg-orbit-a { transform-origin: ${cx}px ${cy}px; animation: dg-spin 30s linear infinite; }
        .dg-orbit-b { transform-origin: ${cx}px ${cy}px; animation: dg-spin-rev 22s linear infinite; }
        .dg-twinkle { transform-box: fill-box; transform-origin: center; animation: dg-twinkle 3s ease-in-out infinite; }
        @keyframes dg-spin { to { transform: rotate(360deg); } }
        @keyframes dg-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes dg-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes dg-twinkle { 0%, 100% { opacity: 0.2; transform: scale(0.75); } 50% { opacity: 1; transform: scale(1.1); } }
        @media (prefers-reduced-motion: reduce) { .dg-orbit-a, .dg-orbit-b, .dg-breathe, .dg-twinkle { animation: none; } }
      `}</style>
    </div>
  )
}

const GRAPHICS = { scan: ScanVisual, diagnose: DiagnoseVisual, aura: AuraVisual }

/* ----------------------------------------------------------------
   Protocol - Steps
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold: 0.08 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const steps = [
    {
      num: '01', title: 'Scan', tagline: 'We read your field first.',
      text: 'Through advanced energy science we scan your biofield, in person or remotely from a clear photo. Energy knows no physical boundaries, so the precision is identical either way.',
      graphic: 'scan', meta: 'Step 1 / Scan',
    },
    {
      num: '02', title: 'Diagnose', tagline: 'We find the real root.',
      text: 'We map the exact energetic causes (afflicted planets, Vastu doshas, Bandhan or Pitri Dosha, numerological misalignment) behind delays in marriage, career stagnancy, or financial crises.',
      graphic: 'diagnose', meta: 'Step 2 / Diagnose',
    },
    {
      num: '03', title: 'Solve', tagline: 'We shift your vibration.',
      text: 'Practical, non-superstitious remedies that actually change your energy: aura strengthening, correct gemstones, color and sound therapy, pyramid instruments, and targeted Beej Mantra Anushthan.',
      graphic: 'aura', meta: 'Step 3 / Solve',
    },
  ]

  return (
    <section id="process" ref={containerRef} className="relative px-4 sm:px-6 py-16 sm:py-32">
      <div className="max-w-7xl mx-auto mb-14 sm:mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ How we work</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three steps.
          <span className="block font-serif italic font-medium text-primary-dark">No blind faith.</span>
        </h2>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {steps.map((step, idx) => {
          const imageRight = idx % 2 === 0
          const Graphic = step.graphic ? GRAPHICS[step.graphic] : null
          return (
            <article
              key={idx}
              style={{ transitionDelay: visible ? `${idx * 140}ms` : '0ms' }}
              className={`protocol-card mx-auto max-w-6xl bg-surface border border-divider rounded-6xl overflow-hidden shadow-xl shadow-primary/5 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="grid lg:grid-cols-5 gap-0">
                <div className={`lg:col-span-3 p-8 sm:p-12 lg:p-14 flex flex-col ${imageRight ? '' : 'lg:order-2'}`}>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">Sapaan Protocol</span>
                  </div>

                  <div>
                    <span className="font-display font-extrabold text-[3.5rem] sm:text-[7rem] leading-none text-primary/15 block">{step.num}</span>
                    <h3 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-[1.02] tracking-tight mt-1">{step.title}</h3>
                    <p className="font-serif italic text-primary-dark text-xl sm:text-3xl mt-2 sm:mt-3">{step.tagline}</p>
                  </div>

                  <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg mt-6">{step.text}</p>
                </div>

                <div
                  className={`lg:col-span-2 relative overflow-hidden min-h-[240px] sm:min-h-[300px] lg:min-h-full ${imageRight ? '' : 'lg:order-1'}`}
                  style={{ background: 'linear-gradient(160deg, #9A5CFF 0%, #5B16C9 100%)' }}
                >
                  {Graphic ? (
                    <Graphic />
                  ) : (
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/25 via-transparent to-transparent" />
                  <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Step {step.num}</span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Testimonials
---------------------------------------------------------------- */
const SEED_REVIEWS = [
  {
    quote: 'We were told to break down our main entrance and kitchen to fix our finances. Sapaan Bhaat Ji balanced the energy with copper pyramids and elemental remedies, without a single brick broken. Within 3 months our blocked business funds were released. Truly scientific!',
    name: 'Rajesh Sharma', role: 'Business Owner', tag: 'Energy Vastu', rating: 5,
  },
  {
    quote: 'I was skeptical that aura scanning could work from a photograph. But the report precisely pointed out my chronic anxiety and a career energy blockage. The aura-strengthening remedies and Beej Mantra Anushthan shifted my energy completely. I just landed my dream job.',
    name: 'Sneha Patel', role: 'IT Professional', tag: 'Aura Scanning', rating: 5,
  },
  {
    quote: 'We wanted a modern yet lucky name for our daughter. The Numerology and Pronology analysis was incredibly detailed, not a random letter, but the exact spelling alignment to match her birth energies. Highly recommend their newborn services.',
    name: 'Amit & Pooja Bhatt', role: 'Educators', tag: 'Numerology', rating: 5,
  },
  {
    quote: 'I have shown my horoscope to many astrologers, but the multi-layered analysis using Ashtakavarga and Navamsha was on another level. He explained exactly why my marriage was delayed. Technical, not fear-mongering. I am happily married now.',
    name: 'Vikram Malhotra', role: 'Corporate Consultant', tag: 'Vedic Astrology', rating: 5,
  },
]

function StarRating({ value = 5, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          type="button"
          key={n}
          onClick={onChange ? () => onChange(n) : undefined}
          className={onChange ? 'cursor-pointer transition-transform hover:scale-110' : 'cursor-default'}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          <Star className={`h-4 w-4 ${n <= value ? 'text-accent-dark' : 'text-divider'}`} fill={n <= value ? 'currentColor' : 'none'} strokeWidth={1.8} />
        </button>
      ))}
    </div>
  )
}

function Testimonials() {
  const ref = useRef(null)
  const [approved, setApproved] = useState([])
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState({ name: '', role: '', tag: '', rating: 5, quote: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // Load owner-approved reviews published in /public/reviews.json
  useEffect(() => {
    fetch('/reviews.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => { if (Array.isArray(data)) setApproved(data) })
      .catch(() => {})
  }, [])

  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold: 0.08 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const reviews = [...approved, ...SEED_REVIEWS]

  const submit = async (e) => {
    e.preventDefault()
    if (!draft.name.trim() || !draft.quote.trim()) return
    setStatus('sending')
    try {
      const res = await fetch(REVIEW_FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: `New review from ${draft.name.trim()} (${draft.rating}★)`,
          name: draft.name.trim(),
          role: draft.role.trim() || 'Client',
          service: draft.tag.trim() || 'Not specified',
          rating: `${draft.rating} / 5`,
          review: draft.quote.trim(),
        }),
      })
      if (!res.ok) throw new Error('submit failed')
      setStatus('sent')
      setDraft({ name: '', role: '', tag: '', rating: 5, quote: '' })
      setOpen(false)
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      setStatus('error')
    }
  }

  const inputCls = 'w-full bg-background border border-divider rounded-2xl px-4 py-3 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body text-sm'

  return (
    <section id="reviews" ref={ref} className="relative py-16 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Transformations</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Real stories,
            <span className="block font-serif italic font-medium text-primary-dark">real transformations.</span>
          </h2>
          <p className="text-muted text-lg mt-6 leading-relaxed">
            How individuals, families, and businesses broke through life's toughest barriers with scientific, energy-driven remedies.
          </p>
        </div>

        {/* Add-review control */}
        <div className="flex flex-col items-center gap-3 mb-12">
          <button
            onClick={() => setOpen((o) => !o)}
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/30"
          >
            {open ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {open ? 'Close' : 'Add your review'}
          </button>
          {status === 'sent' && (
            <p className="font-mono text-xs text-emerald-600 inline-flex items-center gap-1.5 text-center">
              <BadgeCheck className="h-4 w-4" /> Thank you! Your review was submitted and will appear once approved.
            </p>
          )}
          {status === 'error' && (
            <p className="font-mono text-xs text-accent-dark inline-flex items-center gap-1.5 text-center">
              Something went wrong. Please WhatsApp us your review instead.
            </p>
          )}
        </div>

        {/* Add-review form */}
        {open && (
          <form onSubmit={submit} className="max-w-2xl mx-auto mb-12 bg-surface border border-divider rounded-5xl p-7 sm:p-9 shadow-xl shadow-primary/5">
            <p className="text-xs text-muted mb-5 leading-relaxed">
              Your review is sent to us for a quick check, then published for everyone. We never share your contact details.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Your name *</label>
                <input className={inputCls} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Role / Profession</label>
                <input className={inputCls} value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} placeholder="e.g. Business Owner" />
              </div>
            </div>
            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Service used</label>
              <input className={inputCls} value={draft.tag} onChange={(e) => setDraft({ ...draft, tag: e.target.value })} placeholder="e.g. Aura Scanning, Energy Vastu" />
            </div>
            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Your rating</label>
              <StarRating value={draft.rating} onChange={(n) => setDraft({ ...draft, rating: n })} />
            </div>
            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Your review *</label>
              <textarea
                className={inputCls + ' resize-none'}
                rows={4}
                value={draft.quote}
                onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
                required
                placeholder="Share how our scientific, energy-driven remedies helped you..."
              />
            </div>
            <button type="submit" disabled={status === 'sending'} className="magnetic-btn mt-6 inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50">
              <Send className="h-4 w-4" /> {status === 'sending' ? 'Submitting...' : 'Submit for approval'}
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${Math.min(i, 6) * 90}ms` : '0ms' }}
              className={`tm-card relative bg-surface border border-divider rounded-5xl p-8 sm:p-10 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="h-8 w-8 text-primary/30" fill="currentColor" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-3 py-1 rounded-full">{r.tag}</span>
              </div>
              <StarRating value={r.rating || 5} />
              <p className="text-ink/80 text-[15px] sm:text-base leading-relaxed mt-4">{r.quote}</p>
              <div className="mt-7 pt-6 border-t border-divider flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-display font-bold">{r.name.charAt(0).toUpperCase()}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-semibold text-ink">{r.name}</span>
                    <BadgeCheck className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{r.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const badges = [
    { Icon: FlaskConical, title: 'Scientific, not blind faith', text: 'Every remedy is practical and result-oriented, designed to actively alter your energetic vibration, never superstition.' },
    { Icon: Building2, title: 'Zero-demolition Vastu', text: 'We heal corrupted energy lines through balancing, metallic rectification, and pyramids, with no breakages to your space.' },
    { Icon: Orbit, title: 'Remote photo scanning', text: 'Energy knows no boundaries. A clear, recent photograph lets us scan your full aura remotely with in-person precision.' },
  ]

  return (
    <section ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why trust us</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">More than a prediction.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-surface border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 rounded-full shadow-xl shadow-primary/30 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            Get Your Solution
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact (no form, direct details + WhatsApp)
---------------------------------------------------------------- */
function Contact() {
  const cards = [
    { Icon: MessageCircle, label: 'WhatsApp / Call', value: CONTACT.phone, href: CONTACT.whatsapp, external: true },
    { Icon: Mail, label: 'Email us', value: CONTACT.email, href: CONTACT.emailHref, external: false },
    { Icon: MapPin, label: 'Based in', value: CONTACT.city, href: null, external: false },
  ]

  return (
    <section id="contact" className="relative py-16 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
          Begin your
          <span className="block font-serif italic font-medium text-primary-dark">transformation.</span>
        </h2>
        <p className="text-muted text-lg mt-6 leading-relaxed max-w-xl mx-auto">
          Message us on WhatsApp. Share your concern, or simply a recent photo for a remote aura scan, and we'll guide you to your energetic solution.
        </p>

        <div className="mt-10">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="magnetic-btn inline-flex items-center gap-2 whitespace-nowrap bg-primary text-white font-semibold text-base sm:text-lg px-6 py-3.5 sm:px-8 sm:py-4 rounded-full shadow-xl shadow-primary/30"
          >
            <MessageCircle className="h-5 w-5" />
            Connect on WhatsApp
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {cards.map(({ Icon, label, value, href, external }, i) => {
            const inner = (
              <>
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition mb-4">
                  <Icon className="h-5 w-5 text-primary group-hover:text-white transition" />
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1">{label}</span>
                <span className="font-display font-semibold text-ink text-base break-words">{value}</span>
              </>
            )
            const cls = 'group flex flex-col items-center text-center bg-surface border border-divider rounded-4xl p-7 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-500'
            return href ? (
              <a key={i} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={cls + ' lift-on-hover'}>
                {inner}
              </a>
            ) : (
              <div key={i} className={cls}>{inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer (light)
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-stone text-stone-ink rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-divider pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-ink">
            We don't predict.
            <span className="font-serif italic font-medium text-primary-dark block">We solve.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-stone-ink/60 max-w-md">
              {BRAND} {BRAND_FULL}: scientific aura scanning, advanced Vedic astrology, and zero-demolition energy Vastu.
            </p>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="magnetic-btn inline-flex items-center gap-2 whitespace-nowrap bg-primary text-white font-semibold text-sm sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 rounded-full self-start sm:self-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/favicon.svg" alt="Sapaan Astro Solution System logo" className="h-9 w-9 rounded-[10px]" />
              <span className="font-display font-extrabold text-lg text-ink">
                {BRAND} <span className="font-serif italic font-medium text-primary-dark">Astro</span>
              </span>
            </div>
            <p className="text-stone-ink/60 text-sm leading-relaxed max-w-xs">
              Scientific and energetic solutions for life's toughest barriers across health, marriage, career, wealth, and home.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-dark mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 4).map((s, i) => (
                <li key={i}><a href="#services" className="text-stone-ink/65 hover:text-primary transition text-sm">{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-dark mb-4">Explore</p>
            <ul className="space-y-2.5">
              <li><a href="#approach" className="text-stone-ink/65 hover:text-primary transition text-sm">Approach</a></li>
              <li><a href="#process" className="text-stone-ink/65 hover:text-primary transition text-sm">Process</a></li>
              <li><a href="#reviews" className="text-stone-ink/65 hover:text-primary transition text-sm">Reviews</a></li>
              <li><a href="#contact" className="text-stone-ink/65 hover:text-primary transition text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-dark mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="text-stone-ink/65 hover:text-primary transition text-sm">{CONTACT.phone}</a></li>
              <li><a href={CONTACT.emailHref} className="text-stone-ink/65 hover:text-primary transition text-sm">{CONTACT.email}</a></li>
              <li className="text-stone-ink/65 text-sm">{CONTACT.city}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-divider flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone-ink/60">Accepting new consultations</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-stone-ink/55 text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary transition">Privacy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms</Link>
            <span>© 2026 {BRAND} {BRAND_FULL}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <ServicesGrid />
        <Pillars />
        <Protocol />
        <Testimonials />
        <TrustSignals />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

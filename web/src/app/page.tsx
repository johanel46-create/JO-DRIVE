'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, Package, Truck, Zap, Car, Shield, MapPin,
  ArrowRight, CheckCircle, Users, TrendingUp, Clock, Menu, X,
  ChevronRight, Star, Phone, Mail, Instagram, Facebook, Twitter,
  Navigation
} from 'lucide-react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const goto = (id: string) => {
    setMobileOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  const links = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Comment ça marche', href: '#comment' },
    { label: 'Tarifs', href: '#tarifs' },
    { label: 'Transporteurs', href: '#transporteurs' },
    { label: 'Contact', href: '#contact' },
  ]
  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/85 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <button onClick={() => goto('#hero')} className="text-2xl font-black tracking-tight text-white">
              JO<span className="text-[#E30613]">'</span>DRIVE
            </button>
            <div className="hidden lg:flex items-center gap-1">
              {links.map(l => (
                <button key={l.href} onClick={() => goto(l.href)}
                  className="relative px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors group">
                  {l.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-[#E30613] group-hover:w-4/5 transition-all duration-300" />
                </button>
              ))}
            </div>
            <div className="hidden lg:flex items-center gap-3">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => goto('#reserver')}
                className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all">
                Réserver
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => goto('#transporteurs')}
                className="flex items-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all shadow-[0_0_20px_rgba(227,6,19,0.3)]">
                Devenir transporteur <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg text-white/80 hover:bg-white/5 transition-all">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-b border-white/5">
              <div className="px-4 py-4 space-y-1">
                {links.map((l, i) => (
                  <motion.button key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }} onClick={() => goto(l.href)}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                    {l.label}
                  </motion.button>
                ))}
                <div className="pt-3 space-y-2">
                  <button onClick={() => goto('#reserver')} className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white font-semibold text-sm px-5 py-3 rounded-full">Réserver un transport</button>
                  <button onClick={() => goto('#transporteurs')} className="w-full flex items-center justify-center gap-2 bg-[#E30613] text-white font-semibold text-sm px-5 py-3 rounded-full">Devenir transporteur</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

function Counter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!started) return
    let start = 0
    const steps = 60
    const inc = value / steps
    const timer = setInterval(() => {
      start += inc
      if (start >= value) { setDisplay(value); clearInterval(timer) }
      else setDisplay(start)
    }, 30)
    return () => clearInterval(timer)
  }, [started, value])
  return <span ref={ref} className="tabular-nums">{display.toFixed(decimals)}{suffix}</span>
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const goto = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  const [reservForm, setReservForm] = useState({ nom: '', tel: '', depart: '', arrivee: '', type: '', objet: '', date: '', aide: '', message: '' })
  const [transForm, setTransForm] = useState({ nom: '', tel: '', commune: '', vehicule: '', zone: '', dispo: '', services: '', message: '' })
  const [reservSent, setReservSent] = useState(false)
  const [transSent, setTransSent] = useState(false)

  const submitReserv = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Nouvelle réservation JO'DRIVE\n\nNom: ${reservForm.nom}\nTél: ${reservForm.tel}\nDépart: ${reservForm.depart}\nArrivée: ${reservForm.arrivee}\nType: ${reservForm.type}\nObjet: ${reservForm.objet}\nDate: ${reservForm.date}\nAide chargement: ${reservForm.aide}\nMessage: ${reservForm.message}`
    window.open(`https://wa.me/594694000000?text=${encodeURIComponent(msg)}`, '_blank')
    setReservSent(true)
  }
  const submitTrans = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Inscription transporteur JO'DRIVE\n\nNom: ${transForm.nom}\nTél: ${transForm.tel}\nCommune: ${transForm.commune}\nVéhicule: ${transForm.vehicule}\nZone: ${transForm.zone}\nDispo: ${transForm.dispo}\nServices: ${transForm.services}\nMessage: ${transForm.message}`
    window.open(`https://wa.me/594694000000?text=${encodeURIComponent(msg)}`, '_blank')
    setTransSent(true)
  }

  const inputCls = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/[0.08] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#E30613]/50 transition-colors"
  const selectCls = `${inputCls} appearance-none`

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(227,6,19,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(227,6,19,0.03) 1px,transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[700px] rounded-full bg-[#E30613]/8 blur-[120px]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[350px] h-[350px] rounded-full bg-[#E30613]/12 blur-[60px]" />
        </div>
        {[{ t: '20%', l: '10%', s: 4, d: '0s' }, { t: '65%', l: '6%', s: 3, d: '0.8s' }, { t: '75%', l: '22%', s: 5, d: '1.6s' }, { t: '28%', r: '9%', s: 4, d: '0.4s' }, { t: '52%', r: '14%', s: 3, d: '1.2s' }, { t: '14%', r: '26%', s: 6, d: '2s' }].map((p, i) => (
          <div key={i} className="absolute rounded-full bg-[#E30613] opacity-50 animate-pulse"
            style={{ top: p.t, left: (p as any).l, right: (p as any).r, width: p.s, height: p.s, animationDelay: p.d, animationDuration: `${3 + i}s` }} />
        ))}

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E30613]/10 border border-[#E30613]/20 text-xs font-semibold text-[#E30613] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#E30613] animate-pulse" />
            Disponible en Guyane française 🇫🇷
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-2">
              JO<span className="text-[#E30613]">'</span>DRIVE
            </h1>
            <p className="text-white/40 text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-8">
              Mobilité&nbsp;•&nbsp;Livraison&nbsp;•&nbsp;Course
            </p>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-5 max-w-3xl mx-auto leading-tight">
            Vos livraisons, vos transports<br className="hidden sm:block" /> et vos courses, en quelques clics.
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="text-white/55 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            JO'DRIVE connecte particuliers, professionnels et transporteurs disponibles pour répondre à vos besoins de déplacement, livraison et course en Guyane.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(227,6,19,0.5)' }} whileTap={{ scale: 0.97 }}
              onClick={() => goto('#reserver')}
              className="flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-bold text-base px-8 py-4 rounded-2xl transition-all shadow-[0_0_30px_rgba(227,6,19,0.3)]">
              Réserver un transport <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => goto('#transporteurs')}
              className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 hover:bg-white/15 hover:border-white/30 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all">
              Devenir transporteur <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            onClick={() => goto('#stats')}
            className="mt-16 flex flex-col items-center gap-2 text-white/25 hover:text-white/50 transition-colors mx-auto">
            <span className="text-xs tracking-widest uppercase">Découvrir</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </motion.div>
      </section>

      {/* STATS */}
      <section id="stats" className="py-10 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {[
              { value: 500, suffix: '+', label: 'Transporteurs', Icon: Truck },
              { value: 2000, suffix: '+', label: 'Livraisons', Icon: Package },
              { value: 4.9, suffix: '/5', label: 'Note moyenne', Icon: Star, dec: 1 },
              { value: 24, suffix: 'h/7', label: 'Disponibilité', Icon: Clock },
            ].map(({ value, suffix, label, Icon, dec }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center py-8 px-4 gap-1">
                <Icon className="w-4 h-4 text-[#E30613] mb-1" />
                <div className="text-3xl lg:text-4xl font-black text-white">
                  <Counter value={value} suffix={suffix} decimals={dec ?? 0} />
                </div>
                <p className="text-xs text-white/35 font-medium uppercase tracking-wider">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#E30613]/4 blur-[90px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">La plateforme tout-en-un</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Pour quoi utiliser JO'DRIVE ?</h2>
            <p className="text-white/45 text-lg max-w-xl mx-auto">Une solution pensée pour tous vos besoins de transport et de mobilité en Guyane.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Car, title: 'Mobilité', badge: 'Bientôt', badgeCls: 'bg-white/5 text-white/40', desc: "Pour se déplacer facilement d'un point A à un point B. Trouvez un chauffeur disponible pour vos trajets personnels ou professionnels.", active: false, delay: 0 },
              { Icon: Package, title: 'Livraison', badge: '● ACTIF', badgeCls: 'bg-[#E30613]/15 text-[#E30613]', desc: 'Pour transporter vos achats, colis, meubles, électroménager ou matériaux. Suivi en temps réel et confirmation de livraison garantis.', active: true, delay: 0.1 },
              { Icon: Zap, title: 'Course', badge: 'Bientôt', badgeCls: 'bg-white/5 text-white/40', desc: 'Pour récupérer, déposer ou faire transporter quelque chose rapidement. Prise en charge immédiate, partout en Guyane.', active: false, delay: 0.2 },
            ].map(({ Icon, title, badge, badgeCls, desc, active, delay }) => (
              <motion.div key={title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay }}
                whileHover={{ scale: 1.02, y: -6 }}
                className={`relative group p-8 rounded-3xl border cursor-pointer transition-all duration-500 ${active ? 'bg-[#E30613]/8 border-[#E30613]/40 hover:border-[#E30613]/60' : 'bg-white/[0.05] border-white/10 hover:border-white/20'}`}>
                {active && <div className="absolute inset-0 rounded-3xl bg-[#E30613]/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6 ${badgeCls}`}>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#E30613] animate-pulse" />}
                  {badge}
                </div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${active ? 'bg-[#E30613] group-hover:scale-110' : 'bg-white/5 group-hover:bg-white/10'}`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHATS VOLUMINEUX */}
      <section className="py-28 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E30613]/6 via-[#E30613]/3 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E30613]/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">Premier cas d'usage</span>
              <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-6 leading-tight">
                Idéal pour vos<br />
                <span style={{ background: 'linear-gradient(135deg,#E30613,#FF4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>achats volumineux</span>
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-10">
                Vous venez d'acheter un frigo, un canapé, une machine à laver, du bois, du ciment, du carrelage ou du matériel de chantier ? JO'DRIVE vous aide à trouver un transporteur disponible pour ramener vos achats chez vous, sur votre chantier ou dans votre commerce.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-10">
                {[
                  { icon: '🛋️', label: 'Meubles & canapés' },
                  { icon: '🧊', label: 'Électroménager' },
                  { icon: '🧱', label: 'Matériaux & chantier' },
                  { icon: '📦', label: 'Achats volumineux' },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm text-white/70 font-medium">{label}</span>
                  </div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(227,6,19,0.4)' }} whileTap={{ scale: 0.97 }}
                onClick={() => goto('#reserver')}
                className="flex items-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-bold text-base px-8 py-4 rounded-2xl transition-all shadow-[0_0_25px_rgba(227,6,19,0.3)]">
                Réserver un transport <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="relative">
              <div className="absolute inset-0 bg-[#E30613]/10 rounded-3xl blur-3xl" />
              <div className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                <svg viewBox="0 0 320 180" className="w-full mb-6" fill="none">
                  <rect x="8" y="8" width="304" height="164" rx="20" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <motion.path d="M 60 55 C 110 55, 130 110, 180 110 C 230 110, 240 125, 265 130"
                    stroke="#E30613" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="280"
                    initial={{ strokeDashoffset: 280 }} animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }} />
                  <path d="M 60 55 C 110 55, 130 110, 180 110 C 230 110, 240 125, 265 130" stroke="rgba(227,6,19,0.12)" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="60" cy="55" r="8" fill="#E30613" /><circle cx="60" cy="55" r="14" fill="rgba(227,6,19,0.2)" />
                  <text x="60" y="36" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">A</text>
                  <circle cx="265" cy="130" r="8" fill="#E30613" /><circle cx="265" cy="130" r="14" fill="rgba(227,6,19,0.2)" />
                  <text x="265" y="111" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">B</text>
                  <motion.rect x="0" y="0" width="22" height="13" rx="3" fill="#1a1a1a" stroke="rgba(255,255,255,0.2)" strokeWidth="1"
                    animate={{ x: [48, 253], y: [47, 122] }}
                    transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }} />
                  <text x="162" y="168" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9">Transport à la demande · Guyane</text>
                </svg>
                <div className="grid grid-cols-3 gap-3">
                  {[{ Icon: Truck, label: 'Fourgon' }, { Icon: Car, label: 'Utilitaire' }, { Icon: Navigation, label: 'Pickup' }].map(({ Icon, label }) => (
                    <div key={label} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col items-center gap-2">
                      <Icon className="w-5 h-5 text-[#E30613]" />
                      <span className="text-xs text-white/50 font-medium">{label}</span>
                    </div>
                  ))}
                </div>
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute top-4 right-4 bg-[#E30613] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  ~15 min
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section id="comment" className="py-28 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">Simple & rapide</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Comment ça marche ?</h2>
            <p className="text-white/45 text-lg max-w-lg mx-auto">En 3 étapes, trouvez votre transporteur et suivez votre mission.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-10 left-[36%] right-[36%] h-px bg-gradient-to-r from-[#E30613]/40 via-[#E30613]/60 to-[#E30613]/40" style={{ top: '2.5rem' }} />
            {[
              { n: '01', Icon: MapPin, title: 'Indiquez votre besoin', desc: "Départ, arrivée, type de transport, objet ou course à effectuer. Simple et rapide." },
              { n: '02', Icon: Users, title: 'Trouvez un transporteur disponible', desc: "Consultez les chauffeurs proches, leur véhicule, leur disponibilité et le prix estimé." },
              { n: '03', Icon: CheckCircle, title: 'Réservez et suivez votre trajet', desc: "Validez la demande et suivez le transport jusqu'à destination. Notifications à chaque étape." },
            ].map(({ n, Icon, title, desc }, i) => (
              <motion.div key={n} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#E30613] flex items-center justify-center text-white font-black text-xs shadow-lg">{n}</div>
                <div className="w-14 h-14 rounded-2xl bg-[#E30613]/10 flex items-center justify-center mb-5 mt-3">
                  <Icon className="w-7 h-7 text-[#E30613]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="text-center mt-12">
            <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(227,6,19,0.5)' }} whileTap={{ scale: 0.97 }}
              onClick={() => goto('#reserver')}
              className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-[0_0_25px_rgba(227,6,19,0.3)]">
              Faire une demande maintenant <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* POURQUOI JO'DRIVE */}
      <section className="py-28 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">Nos engagements</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Pourquoi JO'DRIVE ?</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { Icon: Zap, title: 'Rapide', desc: 'Trouvez un transporteur disponible près de vous en quelques minutes.' },
              { Icon: CheckCircle, title: 'Simple', desc: 'Une demande claire en quelques clics. Pas de prise de tête.' },
              { Icon: MapPin, title: 'Local', desc: 'Une solution pensée pour les réalités et besoins de la Guyane.' },
              { Icon: TrendingUp, title: 'Évolutif', desc: 'Mobilité, livraison et course dans une seule plateforme qui grandit avec vous.' },
            ].map(({ Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#E30613]/20 transition-all text-center group">
                <div className="w-12 h-12 rounded-2xl bg-[#E30613]/10 group-hover:bg-[#E30613]/20 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Icon className="w-6 h-6 text-[#E30613]" />
                </div>
                <h3 className="font-bold text-white text-base mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULAIRE RÉSERVATION */}
      {/* TARIFS */}
      <section id="tarifs" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E30613]/3 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-[#E30613] uppercase tracking-[0.2em] mb-4">Transparence totale</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 tracking-tight">Nos <span className="text-[#E30613]">tarifs</span></h2>
            <p className="text-white/45 text-lg max-w-xl mx-auto">Prix clairs, sans surprise. Calculés sur la distance, la durée et le type de véhicule adapté à votre besoin.</p>
            <p className="text-white/25 text-xs mt-3">TVA non applicable — art. 294 du CGI (Guyane française)</p>
          </motion.div>

          {/* Catégories véhicules */}
          <div className="mb-16">
            <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-6 text-center">Catégories de véhicules</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: '🚗', name: 'Citadine', type: 'Personnes', base: 3, km: 1.10, min: 0.25, minimum: 10, ex: '15 km → ~26 €' },
                { icon: '🚙', name: 'Berline', type: 'Personnes', base: 5, km: 1.40, min: 0.30, minimum: 15, ex: '15 km → ~34 €' },
                { icon: '🚐', name: 'SUV / 7 places', type: 'Personnes', base: 6, km: 1.60, min: 0.35, minimum: 18, ex: '15 km → ~39 €' },
                { icon: '🚚', name: 'Fourgonnette', type: 'Marchandises', base: 20, km: 1.00, min: 0.50, minimum: 30, ex: '15 km → ~48 €' },
                { icon: '🚛', name: 'Fourgon moyen', type: 'Marchandises', base: 30, km: 1.30, min: 0.60, minimum: 45, ex: '15 km → ~65 €' },
                { icon: '🚛', name: 'Grand fourgon', type: 'Marchandises', base: 40, km: 1.60, min: 0.70, minimum: 60, ex: '15 km → ~82 €' },
                { icon: '🏗️', name: 'Camion-benne', type: 'Marchandises', base: 60, km: 2.00, min: 0.90, minimum: 90, ex: '15 km → ~113 €' },
              ].map((v, i) => (
                <motion.div key={v.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }}
                  className={`relative rounded-2xl border p-5 group hover:border-[#E30613]/40 transition-all duration-300 ${v.type === 'Marchandises' ? 'bg-[#E30613]/5 border-[#E30613]/20' : 'bg-white/[0.03] border-white/8'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{v.icon}</span>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${v.type === 'Marchandises' ? 'bg-[#E30613]/15 text-[#E30613]' : 'bg-white/8 text-white/40'}`}>{v.type}</span>
                  </div>
                  <h4 className="text-white font-bold text-base mb-3">{v.name}</h4>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-white/55"><span>Prise en charge</span><span className="text-white font-semibold">{v.base} €</span></div>
                    <div className="flex justify-between text-white/55"><span>Prix / km</span><span className="text-white font-semibold">{v.km.toFixed(2)} €</span></div>
                    <div className="flex justify-between text-white/55"><span>Prix / min</span><span className="text-white font-semibold">{v.min.toFixed(2)} €</span></div>
                    <div className="flex justify-between text-white/55"><span>Minimum</span><span className="text-white font-semibold">{v.minimum} €</span></div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/8">
                    <p className="text-[#E30613] text-xs font-semibold">{v.ex}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Trajets courants Guyane */}
          <div className="mb-10">
            <h3 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-6 text-center">Trajets courants en Guyane (estimation citadine)</h3>
            <div className="rounded-2xl border border-white/8 overflow-hidden">
              <div className="hidden sm:grid grid-cols-5 gap-4 px-6 py-3 bg-white/[0.03] border-b border-white/5">
                {['Trajet', 'Distance', 'Durée', 'Prix estimé', 'Gain chauffeur'].map(h => (
                  <span key={h} className="text-xs font-semibold text-white/30 uppercase tracking-wider">{h}</span>
                ))}
              </div>
              {[
                { trajet: 'Course courte (Cayenne)', km: 3, min: 8, prix: 10, gain: 6.5 },
                { trajet: 'Cayenne → Rémire-Montjoly', km: 8, min: 15, prix: 15.6, gain: 8.6 },
                { trajet: 'Cayenne → Matoury', km: 10, min: 18, prix: 18.5, gain: 9.9 },
                { trajet: 'Cayenne → Aéroport Félix Éboué ✈️', km: 16, min: 25, prix: 31.9, gain: 17.7, airport: true },
                { trajet: 'Cayenne → Macouria', km: 20, min: 25, prix: 31.3, gain: 15.3 },
                { trajet: 'Cayenne → Roura', km: 28, min: 30, prix: 41.3, gain: 19.4 },
                { trajet: 'Cayenne → Kourou', km: 62, min: 55, prix: 91, gain: 42.7 },
                { trajet: 'Cayenne → Saint-Laurent-du-Maroni', km: 255, min: 210, prix: 395, gain: 192 },
              ].map((t, i) => (
                <div key={t.trajet} className={`grid grid-cols-2 sm:grid-cols-5 gap-4 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.015]'}`}>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-sm text-white font-medium">{t.trajet}</span>
                    {t.airport && <span className="ml-2 text-[10px] bg-[#E30613]/15 text-[#E30613] px-1.5 py-0.5 rounded">+5€ aéroport</span>}
                  </div>
                  <span className="text-sm text-white/50">{t.km} km</span>
                  <span className="text-sm text-white/50">~{t.min} min</span>
                  <span className="text-sm text-white font-bold">{t.prix.toFixed(0)} €</span>
                  <span className="text-sm text-green-400/70">{t.gain.toFixed(0)} € net</span>
                </div>
              ))}
            </div>
          </div>

          {/* Majorations */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Nuit (21h–6h)', value: '+20%', icon: '🌙' },
              { label: 'Dimanche & jours fériés', value: '+10%', icon: '📅' },
              { label: 'Supplément aéroport', value: '+5 €', icon: '✈️' },
              { label: 'Attente (au-delà de 5 min)', value: '0,40 €/min', icon: '⏱️' },
            ].map(m => (
              <div key={m.label} className="flex items-center gap-3 bg-white/[0.03] border border-white/8 rounded-xl px-4 py-3">
                <span className="text-xl">{m.icon}</span>
                <div>
                  <p className="text-white font-bold text-sm">{m.value}</p>
                  <p className="text-white/40 text-xs">{m.label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-white/25 text-xs">Les tarifs affichés sont des estimations à titre indicatif. Le prix final dépend de la distance réelle, de la durée et des conditions au moment de la course. Longues distances (au-delà de 40 km) : majoration de 25 % sur le prix au km pour compenser le retour à vide.</p>
        </div>
      </section>

      <section id="reserver" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(227,6,19,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(227,6,19,0.025) 1px,transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E30613]/4 to-transparent pointer-events-none" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">Prêt à démarrer ?</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Réserver avec JO'DRIVE</h2>
            <p className="text-white/45 text-base max-w-lg mx-auto">Remplissez le formulaire, nous vous mettons en relation avec un transporteur disponible.</p>
          </motion.div>

          {reservSent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="p-10 rounded-3xl bg-[#E30613]/5 border border-[#E30613]/30 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E30613] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Demande envoyée !</h3>
              <p className="text-white/55 mb-6">Votre demande a été transmise. Un transporteur va vous contacter rapidement.</p>
              <button onClick={() => setReservSent(false)} className="text-[#E30613] text-sm font-semibold hover:underline">Faire une nouvelle demande</button>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              onSubmit={submitReserv} className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Nom et prénom *</label>
                  <input required value={reservForm.nom} onChange={e => setReservForm(f => ({ ...f, nom: e.target.value }))} placeholder="Jean Dupont" className={inputCls} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">WhatsApp / Téléphone *</label>
                  <input required value={reservForm.tel} onChange={e => setReservForm(f => ({ ...f, tel: e.target.value }))} placeholder="+594 6XX XXX XXX" className={inputCls} /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Point de départ *</label>
                  <input required value={reservForm.depart} onChange={e => setReservForm(f => ({ ...f, depart: e.target.value }))} placeholder="Adresse ou lieu" className={inputCls} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Point d'arrivée *</label>
                  <input required value={reservForm.arrivee} onChange={e => setReservForm(f => ({ ...f, arrivee: e.target.value }))} placeholder="Adresse ou lieu" className={inputCls} /></div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Type de besoin *</label>
                <select required value={reservForm.type} onChange={e => setReservForm(f => ({ ...f, type: e.target.value }))} className={selectCls} style={{ colorScheme: 'dark' }}>
                  <option value="" disabled>Choisir...</option>
                  <option>Livraison d'achats volumineux</option>
                  <option>Transport de meubles</option>
                  <option>Transport d'électroménager</option>
                  <option>Transport de matériaux</option>
                  <option>Course express</option>
                  <option>Mobilité / Déplacement</option>
                  <option>Autre</option>
                </select>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Ce qu'il faut transporter</label>
                <input value={reservForm.objet} onChange={e => setReservForm(f => ({ ...f, objet: e.target.value }))} placeholder="Ex : frigo, canapé, 20 sacs de ciment..." className={inputCls} /></div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Date et heure souhaitées</label>
                  <input type="datetime-local" value={reservForm.date} onChange={e => setReservForm(f => ({ ...f, date: e.target.value }))} className={inputCls} style={{ colorScheme: 'dark' }} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Aide au chargement ?</label>
                  <select value={reservForm.aide} onChange={e => setReservForm(f => ({ ...f, aide: e.target.value }))} className={selectCls} style={{ colorScheme: 'dark' }}>
                    <option value="">Pas nécessaire</option>
                    <option value="Oui">Oui, j'en ai besoin</option>
                    <option value="Non">Non, je m'en charge</option>
                  </select>
                </div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Message complémentaire</label>
                <textarea value={reservForm.message} onChange={e => setReservForm(f => ({ ...f, message: e.target.value }))} placeholder="Informations utiles pour le transporteur..." rows={3} className={`${inputCls} resize-none`} /></div>
              <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(227,6,19,0.5)' }} whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-bold text-base py-4 rounded-2xl transition-all shadow-[0_0_25px_rgba(227,6,19,0.3)]">
                Envoyer ma demande via WhatsApp <ArrowRight className="w-5 h-5" />
              </motion.button>
              <p className="text-center text-xs text-white/25">Votre demande sera envoyée via WhatsApp à notre équipe.</p>
            </motion.form>
          )}
        </div>
      </section>

      {/* FORMULAIRE TRANSPORTEUR */}
      <section id="transporteurs" className="py-28 bg-white/[0.01] border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E30613]/5 via-[#E30613]/3 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E30613]/40 to-transparent" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-xs font-semibold text-[#E30613] uppercase tracking-widest">Rejoignez notre réseau</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Devenir transporteur JO'DRIVE</h2>
            <p className="text-white/50 text-base max-w-lg mx-auto">Vous avez une camionnette, un fourgon, un pickup ou un véhicule adapté ? Rejoignez JO'DRIVE pour gagner en visibilité et recevoir des demandes de transport en Guyane.</p>
          </motion.div>
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[{ Icon: TrendingUp, text: "Jusqu'à 2 000€/mois" }, { Icon: Clock, text: 'Horaires flexibles' }, { Icon: MapPin, text: 'Missions en Guyane' }].map(({ Icon, text }) => (
              <div key={text} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                <Icon className="w-5 h-5 text-[#E30613]" />
                <span className="text-xs text-white/60 font-medium">{text}</span>
              </div>
            ))}
          </div>

          {transSent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="p-10 rounded-3xl bg-[#E30613]/5 border border-[#E30613]/30 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E30613] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Inscription envoyée !</h3>
              <p className="text-white/55 mb-6">Bienvenue dans le réseau JO'DRIVE. Notre équipe va vous contacter très prochainement.</p>
              <button onClick={() => setTransSent(false)} className="text-[#E30613] text-sm font-semibold hover:underline">Soumettre une autre inscription</button>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              onSubmit={submitTrans} className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Nom et prénom *</label>
                  <input required value={transForm.nom} onChange={e => setTransForm(f => ({ ...f, nom: e.target.value }))} placeholder="Jean Dupont" className={inputCls} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Téléphone / WhatsApp *</label>
                  <input required value={transForm.tel} onChange={e => setTransForm(f => ({ ...f, tel: e.target.value }))} placeholder="+594 6XX XXX XXX" className={inputCls} /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Commune *</label>
                  <input required value={transForm.commune} onChange={e => setTransForm(f => ({ ...f, commune: e.target.value }))} placeholder="Cayenne, Kourou, Saint-Laurent..." className={inputCls} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Type de véhicule *</label>
                  <select required value={transForm.vehicule} onChange={e => setTransForm(f => ({ ...f, vehicule: e.target.value }))} className={selectCls} style={{ colorScheme: 'dark' }}>
                    <option value="" disabled>Choisir...</option>
                    <option>Camionnette</option><option>Fourgon</option><option>Pickup</option>
                    <option>Utilitaire léger</option><option>Grand utilitaire</option><option>Voiture</option><option>Autre</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Zone de déplacement</label>
                  <input value={transForm.zone} onChange={e => setTransForm(f => ({ ...f, zone: e.target.value }))} placeholder="Ex : Cayenne et environs" className={inputCls} /></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Disponibilité</label>
                  <input value={transForm.dispo} onChange={e => setTransForm(f => ({ ...f, dispo: e.target.value }))} placeholder="Ex : Semaine, week-end..." className={inputCls} /></div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Services proposés</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Transport d'objets", 'Livraison de colis', 'Course express', 'Mobilité / Déplacements'].map(s => (
                    <label key={s} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 cursor-pointer hover:border-[#E30613]/30 transition-colors">
                      <input type="checkbox" className="accent-[#E30613]"
                        onChange={e => {
                          const cur = transForm.services.split(', ').filter(Boolean)
                          setTransForm(f => ({ ...f, services: e.target.checked ? [...cur, s].join(', ') : cur.filter(x => x !== s).join(', ') }))
                        }} />
                      <span className="text-sm text-white/60">{s}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Message complémentaire</label>
                <textarea value={transForm.message} onChange={e => setTransForm(f => ({ ...f, message: e.target.value }))} placeholder="Parlez-nous de votre expérience, véhicule, etc." rows={3} className={`${inputCls} resize-none`} /></div>
              <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(227,6,19,0.5)' }} whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0050f] text-white font-bold text-base py-4 rounded-2xl transition-all shadow-[0_0_25px_rgba(227,6,19,0.3)]">
                Rejoindre JO'DRIVE <ArrowRight className="w-5 h-5" />
              </motion.button>
              <p className="text-center text-xs text-white/25">Votre inscription sera envoyée via WhatsApp à notre équipe.</p>
            </motion.form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="relative bg-[#0A0A0A] overflow-hidden">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E30613] to-transparent opacity-50" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#E30613]/4 rounded-full blur-[80px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 mb-14">
            <div className="lg:col-span-2 space-y-5">
              <div>
                <span className="text-3xl font-black tracking-tight text-white">JO<span className="text-[#E30613]">'</span>DRIVE</span>
                <p className="text-white/35 text-sm font-semibold tracking-[0.25em] mt-1 uppercase">Mobilité • Livraison • Course</p>
                <p className="text-white/30 text-xs mt-1">Guyane française 🇫🇷</p>
              </div>
              <p className="text-white/45 text-sm leading-relaxed max-w-xs">La plateforme de transport à la demande de référence en Guyane. Rapide, fiable et disponible pour tous vos besoins.</p>
              <div className="space-y-2.5">
                <a href="mailto:contact@jodrive.gf" className="flex items-center gap-3 text-sm text-white/40 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-[#E30613]/10 flex items-center justify-center transition-colors"><Mail className="w-3.5 h-3.5 text-[#E30613]" /></div>
                  contact@jodrive.gf
                </a>
                <a href="https://wa.me/594694000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white/40 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-[#E30613]/10 flex items-center justify-center transition-colors"><Phone className="w-3.5 h-3.5 text-[#E30613]" /></div>
                  +594 694 00 00 00
                </a>
              </div>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#E30613]/20 border border-white/5 hover:border-[#E30613]/25 flex items-center justify-center text-white/35 hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white/25 uppercase tracking-widest mb-4">Navigation</h4>
              <ul className="space-y-3">
                {[{ label: 'Accueil', href: '#hero' }, { label: 'Réserver', href: '#reserver' }, { label: 'Devenir transporteur', href: '#transporteurs' }, { label: 'Comment ça marche', href: '#comment' }, { label: 'Contact', href: '#contact' }].map(l => (
                  <li key={l.label}><button onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-white/40 hover:text-white transition-colors text-left">{l.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white/25 uppercase tracking-widest mb-4">Légal</h4>
              <ul className="space-y-3">
                {['Conditions générales', 'Confidentialité', 'Mentions légales', 'Cookies'].map(l => (
                  <li key={l}><a href="#" className="text-sm text-white/40 hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/25">© {new Date().getFullYear()} JO'DRIVE. Tous droits réservés.</p>
            <p className="text-xs text-white/15">Conçu avec passion pour la Guyane</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

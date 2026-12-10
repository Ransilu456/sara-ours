import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ChevronRight, MapPin } from 'lucide-react'
import { useSettings } from '../lib/hooks'
import HeaderWave from './HeaderWave'

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  crumbs = [],
  tone = 'light',
  wave = true,
  waveColor = 'paper',
}: {
  eyebrow: string
  title: string
  lead?: string
  image?: string
  crumbs?: { to: string; label: string }[]
  tone?: 'light' | 'dark'
  wave?: boolean
  waveColor?: 'paper' | 'white'
}) {
  const { data } = useSettings()
  const school = data?.school
  const dark = tone === 'dark'

  return (
    <section className={`relative isolate overflow-hidden ${dark ? 'bg-navy-950 pb-20 pt-32 text-white sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44' : 'bg-paper pb-12 pt-32 text-navy-900 sm:pb-16 sm:pt-40 lg:pb-20 lg:pt-44'}`}>
      {image && <img src={image} alt="" loading="eager" decoding="async" className={`absolute inset-0 z-0 h-full w-full object-cover object-top ${dark ? 'opacity-55' : 'opacity-75'}`} />}
      <div className={`absolute inset-0 z-10 ${dark ? 'bg-linear-to-r from-navy-950/85 via-navy-950/55 to-navy-950/35' : 'bg-linear-to-r from-paper/90 via-paper/75 to-paper/45'}`} />
      <div className="wrap relative z-20">
        <nav aria-label="Breadcrumb" className={`mb-6 inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border px-4 py-2 text-xs backdrop-blur-md sm:mb-8 ${dark ? 'border-white/25 bg-navy-950/35 text-white/75' : 'border-white/70 bg-white/55 text-muted'}`}>
          <Link to="/" className={`py-1 transition ${dark ? 'hover:text-white' : 'hover:text-navy-900'}`}>Home</Link>
          {crumbs.map((c) => (
            <span key={c.to} className="inline-flex items-center gap-1"><ChevronRight className="h-3 w-3" /><Link to={c.to} className={`py-1 transition ${dark ? 'hover:text-gold-300' : 'hover:text-gold-600'}`}>{c.label}</Link></span>
          ))}
          <ChevronRight className="h-3 w-3" /><span className={`font-medium ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</span>
        </nav>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
          <div className={`eyebrow ${dark ? 'text-gold-300' : ''}`}>{eyebrow}</div>
          <h1 className={`mt-2.5 max-w-5xl text-balance font-sans text-4xl font-semibold leading-[1.04] sm:mt-3 sm:text-6xl lg:text-7xl ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h1>
          {lead && <p className={`mt-4 max-w-2xl text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8 ${dark ? 'text-white/80' : 'hero-subtitle'}`}>{lead}</p>}
          <div className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-semibold tracking-[0.16em] backdrop-blur-sm sm:mt-7 sm:text-xs ${dark ? 'border-white/30 bg-navy-950/30 text-white/85' : 'border-white/85 bg-white/30 text-navy-900'}`}>
            <MapPin className={`h-3.5 w-3.5 ${dark ? 'text-gold-300' : 'text-gold-600'}`} />
            <span>{(school?.location || 'Kuliyapitiya').toUpperCase()}</span>
            <span aria-hidden="true" className={`h-3 w-px ${dark ? 'bg-white/30' : 'bg-navy-900/30'}`} />
            <span>SINCE {school?.founded ?? 1882}</span>
          </div>
        </motion.div>
      </div>
      {wave && <HeaderWave fill={waveColor} />}
    </section>
  )
}

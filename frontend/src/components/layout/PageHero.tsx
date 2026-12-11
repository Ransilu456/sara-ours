import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ChevronRight, MapPin } from 'lucide-react'
import { useSettings } from '../../lib/hooks'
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
      {image && <img src={image} alt="" loading="eager" decoding="async" className="absolute inset-0 z-0 h-full w-full object-cover object-center" />}
      <div className={`absolute inset-0 z-10 ${dark ? 'bg-linear-to-r from-black/85 via-black/65 to-black/35' : 'bg-linear-to-r from-paper/90 via-paper/75 to-paper/50 dark:bg-linear-to-r dark:from-black/85 dark:via-black/65 dark:to-black/35'}`} />
      <div className="wrap relative z-20">
        <nav aria-label="Breadcrumb" className={`mb-6 inline-flex max-w-full flex-wrap items-center gap-1 border-b pb-2 text-sm sm:mb-8 ${dark ? 'border-white/40 text-white/90' : 'border-navy-900/25 text-navy-800 dark:border-white/40 dark:text-white/90'}`}>
          <Link to="/" className={`py-1 transition ${dark ? 'hover:text-white' : 'hover:text-navy-950 dark:hover:text-white'}`}>Home</Link>
          {crumbs.map((c) => (
            <span key={c.to} className="inline-flex items-center gap-1"><ChevronRight className="h-3.5 w-3.5 text-current/70" /><Link to={c.to} className={`py-1 transition ${dark ? 'hover:text-white' : 'hover:text-navy-950 dark:hover:text-white'}`}>{c.label}</Link></span>
          ))}
          <ChevronRight className="h-3.5 w-3.5 text-current/70" /><span className={`font-semibold ${dark ? 'text-white' : 'text-navy-950 dark:text-white'}`}>{title}</span>
        </nav>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
          <div className={`eyebrow ${dark ? 'text-amber-300' : 'text-rose-800 dark:text-amber-300'}`}>{eyebrow}</div>
          <h1 className={`mt-2.5 max-w-5xl text-balance font-sans text-4xl font-semibold leading-[1.04] sm:mt-3 sm:text-6xl lg:text-7xl ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h1>
          {lead && <p className={`mt-4 max-w-2xl text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8 ${dark ? 'text-white/80' : 'hero-subtitle'}`}>{lead}</p>}
          <div className={`mt-6 inline-flex items-center gap-2 border-t border-current/30 pt-3 text-xs font-semibold tracking-[0.16em] sm:mt-7 sm:text-sm ${dark ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
            <MapPin className={`h-4 w-4 ${dark ? 'text-white' : 'text-navy-900 dark:text-white'}`} />
            <span>{(school?.location || 'Kuliyapitiya').toUpperCase()}</span>
            <span aria-hidden="true" className="mx-1 h-4 w-px bg-current/45" />
            <span>SINCE {school?.founded ?? 1882}</span>
          </div>
        </motion.div>
      </div>
      {wave && <HeaderWave fill={waveColor} />}
    </section>
  )
}

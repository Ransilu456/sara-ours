import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock, MapPin, Trophy } from 'lucide-react'
import { motion } from 'motion/react'
import Img from '../../components/Img'
import HeaderWave from '../../components/HeaderWave'
import { ApiError } from '../../lib/api'
import { useEvent } from '../../lib/hooks'
import { daysUntil, fmtDate, paragraphs } from '../../lib/format'
import ErrorPage from './ErrorPage'
import NotFound from './NotFound'

export default function EventDetail() {
  const { slug = '' } = useParams()
  const { data: e, isLoading, isError, error, refetch } = useEvent(slug)
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />
    return <ErrorPage onRetry={() => { void refetch() }} />
  }
  if (isLoading || !e) return <div className="wrap pb-20 pt-28 sm:pt-36"><div className="skeleton h-[50vh] sm:h-[60vh]" /></div>
  const d = daysUntil(e.date)

  return (
    <article>
      <header className="relative isolate overflow-hidden bg-paper pb-10 pt-28 text-navy-900 sm:pb-14 sm:pt-36 lg:pb-16">
        <img src={e.image} alt="" aria-hidden="true" loading="eager" decoding="async" className={`absolute inset-0 z-0 h-full w-full ${e.image_fit === 'contain' ? 'object-contain opacity-85' : 'object-cover opacity-85'}`} />
        <div className="absolute inset-0 z-10 bg-linear-to-r from-paper/75 via-paper/55 to-paper/30" />
        <div className="wrap relative z-20 max-w-4xl">
          <Link to="/events" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-sm text-muted ring-1 ring-white/70 backdrop-blur-md hover:text-navy-900"><ArrowLeft className="h-4 w-4" />All events</Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600 sm:mt-7 sm:text-sm">
              <span>{e.category}</span>
              <span aria-hidden="true" className="text-navy-900/45">·</span>
              <span className="hero-subtitle">{d > 0 ? `In ${d} days` : d === 0 ? 'Today' : 'Past event'}</span>
            </div>
            <h1 className="mt-3 max-w-4xl text-balance font-sans text-4xl font-semibold leading-tight sm:mt-4 sm:text-6xl lg:text-7xl">{e.title}</h1>
            <div className="hero-subtitle mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm sm:mt-6 sm:gap-x-6 sm:text-base">
              <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-gold-600 sm:h-5 sm:w-5" />{fmtDate(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              {e.time && <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-gold-600 sm:h-5 sm:w-5" />{e.time}</span>}
              {e.venue && <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-gold-600 sm:h-5 sm:w-5" />{e.venue}</span>}
            </div>
          </motion.div>
        </div>
        <HeaderWave />
      </header>
      <div className="wrap max-w-3xl py-10 sm:py-14">
        {e.excerpt && <p className="mb-6 font-sans text-xl leading-snug text-navy-900 sm:mb-8 sm:text-2xl">{e.excerpt}</p>}
        <div className="prose-school">{paragraphs(e.body).filter((p) => p !== e.excerpt).map((p, i) => <p key={i}>{p}</p>)}</div>
        {e.photos && e.photos.length > 0 && (
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
            {e.photos.map((src, i) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_12px_32px_-16px_rgba(20,26,43,.12)]">
                <Img src={src} alt={`${e.title} photo ${i + 1}`} className="aspect-4/3 h-full w-full object-contain" />
              </div>
            ))}
          </div>
        )}
        {e.outcome && (
          <div className="mt-8 rounded-2xl bg-gold-300/25 p-5 ring-1 ring-gold-500/30 sm:p-6">
            <div className="flex items-center gap-2 font-semibold text-navy-900"><Trophy className="h-5 w-5 text-gold-600" />Highlights & results</div>
            <div className="prose-school mt-3">{paragraphs(e.outcome).map((p, i) => <p key={i}>{p}</p>)}</div>
          </div>
        )}
      </div>
    </article>
  )
}

import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock, MapPin, Trophy } from 'lucide-react'
import { motion } from 'motion/react'
import Img from '../../components/ui/Img'
import { ApiError } from '../../lib/api'
import { useEvent } from '../../lib/hooks'
import { daysUntil, fmtDate, paragraphs } from '../../lib/format'
import ErrorPage from '../../ErrorPage'
import NotFound from '../../NotFound'
import PageSurface from '../../components/layout/PageSurface'

export default function EventDetail() {
  const { slug = '' } = useParams()
  const { data: e, isLoading, isError, error, refetch } = useEvent(slug)
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />
    return <ErrorPage onRetry={() => { void refetch() }} />
  }
  if (isLoading || !e) return <PageSurface><div className="wrap pb-20 pt-28 sm:pt-36"><div className="skeleton h-[50vh] sm:h-[60vh]" /></div></PageSurface>
  const d = daysUntil(e.date)

  return (
    <PageSurface>
      <article>
      <header className="wrap max-w-4xl border-b border-line pb-8 pt-28 text-navy-900 sm:pb-10 sm:pt-36">
          <Link to="/events" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" />All events</Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-600 dark:text-neutral-300 sm:mt-7 sm:text-sm">
              <span>{e.category}</span>
              <span aria-hidden="true" className="text-muted">/</span>
              <span className="text-muted">{d > 0 ? `In ${d} days` : d === 0 ? 'Today' : 'Past event'}</span>
            </div>
            <h1 className="mt-3 max-w-4xl text-balance font-sans text-4xl font-semibold leading-tight sm:mt-4 sm:text-6xl lg:text-7xl">{e.title}</h1>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted sm:mt-6 sm:gap-x-6 sm:text-base">
              <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-crimson-600 dark:text-neutral-300 sm:h-5 sm:w-5" />{fmtDate(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              {e.time && <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-crimson-600 dark:text-neutral-300 sm:h-5 sm:w-5" />{e.time}</span>}
              {e.venue && <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-crimson-600 dark:text-neutral-300 sm:h-5 sm:w-5" />{e.venue}</span>}
            </div>
          </motion.div>
      </header>
      {e.image && (
        <div className="wrap max-w-4xl pt-6 sm:pt-8">
          <div className="grid max-h-112 place-items-center overflow-hidden border-y border-line bg-paper">
            <Img src={e.image} alt={e.image_alt || e.title} loading="eager" className={e.image_fit === 'contain' ? 'max-h-112 max-w-full object-contain' : 'aspect-video max-h-112 w-full object-cover'} />
          </div>
        </div>
      )}
      <div className="wrap max-w-3xl py-10 sm:py-14">
        {e.excerpt && <p className="mb-6 font-sans text-xl leading-snug text-navy-900 sm:mb-8 sm:text-2xl">{e.excerpt}</p>}
        <div className="prose-school">{paragraphs(e.body).filter((p) => p !== e.excerpt).map((p, i) => <p key={i}>{p}</p>)}</div>
        {e.photos && e.photos.length > 0 && (
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
            {e.photos.map((src, i) => (
              <div key={src} className="overflow-hidden border-y border-line bg-paper">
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
    </PageSurface>
  )
}

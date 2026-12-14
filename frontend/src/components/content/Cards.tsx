import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import Img from '../ui/Img'
import type { News, SchoolEvent } from '../../lib/types'
import { dayMonth, fmtDate } from '../../lib/format'

export function NewsCard({ n }: { n: News }) {
  return (
    <Link to={`/news/${n.slug}`} className="group flex h-full flex-col overflow-hidden border-b border-line bg-white transition-colors hover:border-crimson-600 dark:bg-neutral-950 dark:hover:border-neutral-300">
      <div className="relative aspect-16/10 overflow-hidden bg-paper dark:bg-neutral-900">
        {n.image ? (
          <img
            src={n.image}
            alt={n.image_alt || n.title}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition duration-500 ${n.image_fit === 'contain' ? 'object-contain p-2' : 'object-cover group-hover:scale-[1.02]'}`}
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <img src="/assets/branding/saranath-crest-transparent.webp" alt="" className="h-1/3 max-h-24 w-auto opacity-30" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-crimson-600 dark:text-neutral-300">
          <span>{n.category}</span>
          {n.date && <><span aria-hidden="true" className="text-muted">/</span><time className="text-muted">{fmtDate(n.date)}</time></>}
        </div>
        <h3 className="mt-2 font-sans text-xl font-semibold leading-snug text-navy-900 group-hover:underline sm:text-2xl">{n.title}</h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-muted sm:mt-3 sm:leading-7">{n.excerpt}</p>
        <span className="mt-auto inline-flex min-h-9 items-center gap-1 pt-4 text-sm font-semibold text-ink sm:pt-5">Read story <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  )
}

export function EventRow({ e }: { e: SchoolEvent }) {
  const d = dayMonth(e.date)
  return (
    <Link to={`/events/${e.slug}`} className="group grid grid-cols-[68px_1fr] items-start gap-4 border-y border-line bg-transparent py-4 transition-colors hover:bg-paper/60 sm:grid-cols-[80px_144px_1fr] sm:items-center sm:gap-5 sm:py-5">
      <div className="grid h-17 w-17 place-items-center bg-navy-900 text-center text-white dark:bg-neutral-100 dark:text-neutral-950 sm:h-20 sm:w-20">
        <div>
          <div className="font-sans text-2xl font-bold leading-none tabular-nums sm:text-3xl">{d.day}</div>
          <div className="mt-1 text-[0.62rem] font-bold tracking-[0.18em] text-white/75 dark:text-neutral-700">{d.month} {String(d.year).slice(2)}</div>
        </div>
      </div>
      <div className="hidden overflow-hidden rounded-xl bg-paper sm:block"><Img src={e.image} alt={e.image_alt} className={`h-20 w-full transition duration-700 ${e.image_fit === 'contain' ? 'object-contain' : 'object-cover group-hover:scale-110'}`} /></div>
      <div className="min-w-0">
        <span className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-crimson-600 dark:text-neutral-300">{e.category}</span>
        <h3 className="mt-0.5 font-sans text-xl font-semibold leading-snug text-navy-900 sm:mt-1 sm:text-2xl">{e.title}</h3>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5 shrink-0" />{fmtDate(e.date)}{e.time && ` · ${e.time}`}</span>
          {e.venue && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" />{e.venue}</span>}
        </div>
      </div>
    </Link>
  )
}

export function Skeletons({ n = 3, className = 'h-72' }: { n?: number; className?: string }) {
  return <>{Array.from({ length: n }).map((_, i) => <div key={i} className={`skeleton ${className}`} />)}</>
}

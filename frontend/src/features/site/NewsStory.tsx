import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import { motion } from 'motion/react'
import { NewsCard } from '../../components/Cards'
import HeaderWave from '../../components/HeaderWave'
import Img from '../../components/Img'
import { ApiError } from '../../lib/api'
import { useNews, useNewsStory } from '../../lib/hooks'
import { fmtDate, paragraphs } from '../../lib/format'
import ErrorPage from './ErrorPage'
import NotFound from './NotFound'

export default function NewsStory() {
  const { slug = '' } = useParams()
  const { data: n, isLoading, isError, error, refetch } = useNewsStory(slug)
  const { data: all } = useNews()
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />
    return <ErrorPage onRetry={() => { void refetch() }} />
  }
  if (isLoading || !n) return <div className="wrap pb-20 pt-28 sm:pt-36"><div className="skeleton h-[50vh] sm:h-[60vh]" /></div>
  const more = (all ?? []).filter((x) => x.id !== n.id).slice(0, 3)

  return (
    <article>
      <header className="relative isolate overflow-hidden bg-paper pb-8 pt-28 text-navy-900 sm:pb-10 sm:pt-36">
        {n.image && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] sm:block">
            <img src={n.image} alt="" loading="eager" decoding="async" className="h-full w-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-linear-to-r from-paper via-paper/75 to-transparent" />
          </div>
        )}
        <div className="wrap relative z-10 max-w-4xl">
          <Link to="/news" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-sm text-muted ring-1 ring-white/70 backdrop-blur-md hover:text-navy-900"><ArrowLeft className="h-4 w-4" />All news</Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600 sm:mt-7 sm:text-sm">
              <span>{n.category}</span>
              {n.date && <><span aria-hidden="true" className="text-navy-900/45">·</span><span className="hero-subtitle inline-flex items-center gap-1.5 font-normal normal-case tracking-normal"><CalendarDays className="h-4 w-4" />{fmtDate(n.date)}</span></>}
            </div>
            <h1 className="mt-3 max-w-3xl text-balance font-sans text-4xl font-semibold leading-tight sm:mt-4 sm:text-6xl lg:text-7xl">{n.title}</h1>
            {n.excerpt && <p className="hero-subtitle mt-4 max-w-2xl text-base leading-7 sm:mt-5 sm:text-lg sm:leading-8">{n.excerpt}</p>}
          </motion.div>
        </div>
        <HeaderWave />
      </header>
      {n.image && (
        <div className="wrap max-w-4xl pt-6 sm:pt-8">
          <figure className="mx-auto grid max-h-112 max-w-3xl place-items-center overflow-hidden rounded-xl border border-line bg-white sm:rounded-2xl">
            <Img
              src={n.image}
              alt={n.image_alt || n.title}
              loading="eager"
              className={n.image_fit === 'contain' ? 'max-h-112 max-w-full object-contain' : 'aspect-video max-h-112 w-full object-cover'}
            />
          </figure>
        </div>
      )}
      <div className="wrap max-w-4xl">
        <div className="prose-school mx-auto max-w-2xl py-10 sm:py-14">{paragraphs(n.body).map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
      {more.length > 0 && (
        <section className="bg-paper py-12 sm:py-16"><div className="wrap"><h2 className="mb-6 font-sans text-2xl font-semibold text-navy-900 sm:mb-8 sm:text-3xl">More news</h2><div className="grid gap-5 sm:gap-6 md:grid-cols-3">{more.map((m) => <NewsCard key={m.id} n={m} />)}</div></div></section>
      )}
    </article>
  )
}

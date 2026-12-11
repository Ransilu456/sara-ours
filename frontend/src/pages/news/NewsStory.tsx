import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import { motion } from 'motion/react'
import { NewsCard } from '../../components/content/Cards'
import Img from '../../components/ui/Img'
import { ApiError } from '../../lib/api'
import { useNews, useNewsStory } from '../../lib/hooks'
import { fmtDate, paragraphs } from '../../lib/format'
import ErrorPage from '../../ErrorPage'
import NotFound from '../../NotFound'
import PageSurface from '../../components/layout/PageSurface'

export default function NewsStory() {
  const { slug = '' } = useParams()
  const { data: n, isLoading, isError, error, refetch } = useNewsStory(slug)
  const { data: all } = useNews()
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />
    return <ErrorPage onRetry={() => { void refetch() }} />
  }
  if (isLoading || !n) return <PageSurface><div className="wrap pb-20 pt-28 sm:pt-36"><div className="skeleton h-[50vh] sm:h-[60vh]" /></div></PageSurface>
  const more = (all ?? []).filter((x) => x.id !== n.id).slice(0, 3)

  return (
    <PageSurface>
      <article>
      <header className="wrap max-w-4xl border-b border-line pb-8 pt-28 text-navy-900 sm:pb-10 sm:pt-36">
          <Link to="/news" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" />All news</Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-600 dark:text-neutral-300 sm:mt-7 sm:text-sm">
              <span>{n.category}</span>
              {n.date && <><span aria-hidden="true" className="text-muted">/</span><time dateTime={n.date} className="inline-flex items-center gap-1.5 font-normal normal-case tracking-normal text-muted"><CalendarDays className="h-4 w-4" />{fmtDate(n.date)}</time></>}
            </div>
            <h1 className="mt-3 max-w-3xl text-balance font-sans text-4xl font-semibold leading-tight sm:mt-4 sm:text-6xl">{n.title}</h1>
            {n.excerpt && <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8">{n.excerpt}</p>}
          </motion.div>
      </header>
      {n.image && (
        <div className="wrap max-w-4xl pt-6 sm:pt-8">
          <figure className="mx-auto grid max-h-112 max-w-3xl place-items-center overflow-hidden border-y border-line bg-paper">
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
        <section className="border-t border-line bg-paper py-12 sm:py-16"><div className="wrap"><h2 className="mb-6 font-sans text-2xl font-semibold text-navy-900 sm:mb-8 sm:text-3xl">More news</h2><div className="grid gap-x-6 gap-y-8 md:grid-cols-3">{more.map((m) => <NewsCard key={m.id} n={m} />)}</div></div></section>
      )}
      </article>
    </PageSurface>
  )
}

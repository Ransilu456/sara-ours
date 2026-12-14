import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Share2 } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { NewsCard } from '../../components/content/Cards'
import { ApiError } from '../../lib/api'
import { useNews, useNewsStory } from '../../lib/hooks'
import { fmtDate, paragraphs } from '../../lib/format'
import ErrorPage from '../../ErrorPage'
import NotFound from '../../NotFound'
import PageSurface from '../../components/layout/PageSurface'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'

export default function NewsStory() {
  const { slug = '' } = useParams()
  const reduceMotion = useReducedMotion()
  const { data: n, isLoading, isError, error, refetch } = useNewsStory(slug)
  const { data: all } = useNews()
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />
    return <ErrorPage onRetry={() => { void refetch() }} />
  }
  if (isLoading || !n) return <PageSurface><div className="wrap pb-20 pt-28 sm:pt-36"><div className="skeleton h-[50vh] sm:h-[60vh]" /></div></PageSurface>
  const more = (all ?? []).filter((x) => x.id !== n.id).slice(0, 3)
  const shareArticle = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: n.title, text: n.excerpt, url: window.location.href })
        return
      }
      await navigator.clipboard.writeText(window.location.href)
    } catch {
      // Dismissing the native share sheet or denied clipboard access needs no UI error.
    }
  }

  return (
    <PageSurface>
      <article className="bg-[#f5f4f1] text-[#171717] dark:bg-black dark:text-white">
        <header className="relative min-h-97.5 overflow-hidden bg-[#000000] pt-20 text-white sm:min-h-117.5 sm:pt-24">
          <picture className="absolute inset-0 h-full w-full bg-[#000000]">
            <motion.img
              src={n.image || SCHOOL_PHOTOS.heroSunset}
              alt={n.image_alt || n.title}
              loading="eager"
              decoding="sync"
              onError={(event) => { event.currentTarget.src = SCHOOL_PHOTOS.heroSunset }}
              className={`h-full w-full ${n.image && n.image_fit === 'contain' ? 'object-contain p-4' : 'object-cover'}`}
              initial={reduceMotion ? false : { scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </picture>


          <div className="wrap relative z-10 flex min-h-77.5 flex-col justify-end pb-10 sm:min-h-97.5 sm:pb-14">
                        <Link to="/news" className="mb-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-white/85 transition hover:text-white">
              <ArrowLeft className="h-4 w-4" />Back to news
            </Link>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-300 sm:text-sm">
                <span>{n.category}</span>
                {n.date && (
                  <>
                    <span aria-hidden="true" className="text-white/50">/</span>
                    <time dateTime={n.date} className="inline-flex items-center gap-1.5 font-medium normal-case tracking-normal text-white/75">
                      <CalendarDays className="h-4 w-4" />{fmtDate(n.date)}
                    </time>
                  </>
                )}
              </div>
              <h1 className="mt-4 max-w-4xl text-balance font-sans text-4xl font-semibold leading-[1.03] text-white sm:text-5xl lg:text-6xl">{n.title}</h1>
            </motion.div>
          </div>
        </header>

        <div className="wrap pb-12 sm:pb-16">
          <div className="grid items-start gap-8 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
            <div className="border border-[#dedede] bg-white px-5 pb-6 pt-7 text-[#171717] shadow-[0_12px_40px_rgba(15,23,42,.08)] sm:px-10 sm:pt-9 lg:px-12 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
              {n.excerpt && <p className="mb-7 border-b border-[#dedede] pb-7 text-lg font-medium leading-8 text-[#171717] sm:text-xl dark:border-neutral-800 dark:text-neutral-100">{n.excerpt}</p>}
              <div className="prose-school max-w-none text-[#30343b] [&_p:first-child]:first-letter:text-5xl [&_p:first-child]:first-letter:font-bold [&_p:first-child]:first-letter:text-navy-900 dark:text-neutral-300 dark:[&_p:first-child]:first-letter:text-white">{paragraphs(n.body).map((p, i) => <p key={i}>{p}</p>)}</div>
              <div className="mt-10 flex items-center justify-between border-t border-[#dedede] pt-5 dark:border-neutral-800">
                <span className="text-sm font-medium text-[#737373] dark:text-neutral-400">Share this article</span>
                <button
                  type="button"
                  onClick={() => { void shareArticle() }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#dedede] text-[#737373] transition hover:border-navy-700 hover:text-navy-700 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
                  aria-label="Share this article"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <aside>
              <div className="bg-[#071126] px-6 py-7 text-center text-white shadow-[0_12px_40px_rgba(15,23,42,.16)] sm:px-8 dark:border dark:border-neutral-800 dark:bg-neutral-900">
                <h2 className="font-sans text-xl font-semibold sm:text-2xl">Stay Connected</h2>
                <p className="mt-3 text-sm leading-6 text-white/70">Follow Saranath College for daily updates and highlights.</p>
                <Link to="/contact" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-gold-400 bg-gold-400 px-5 text-sm font-bold text-[#09152d] shadow-[0_8px_24px_rgba(230,189,94,.18)] transition hover:border-gold-300 hover:bg-gold-300 dark:border-gold-300 dark:bg-gold-300 dark:text-[#09152d]">
                  Subscribe to Updates
                </Link>
              </div>
            </aside>
          </div>
        </div>
      {more.length > 0 && (
          <section className="border-t border-[#dedede] bg-[#f5f4f1] py-12 text-[#171717] sm:py-16 dark:border-neutral-800 dark:bg-black dark:text-white">
            <div className="wrap">
              <h2 className="mb-6 font-sans text-2xl font-semibold text-[#171717] sm:mb-8 sm:text-3xl dark:text-white">More news</h2>
              <div className="grid gap-x-6 gap-y-8 md:grid-cols-3">{more.map((m) => <NewsCard key={m.id} n={m} />)}</div>
            </div>
          </section>
      )}
      </article>
    </PageSurface>
  )
}

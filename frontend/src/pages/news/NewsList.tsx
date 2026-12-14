import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageSurface from '../../components/layout/PageSurface'
import Img from '../../components/ui/Img'
import { NewsCard, Skeletons } from '../../components/content/Cards'
import { useNews } from '../../lib/hooks'
import { fmtDate } from '../../lib/format'

export default function NewsList() {
  const { data } = useNews()
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const cats = useMemo(() => ['all', ...Array.from(new Set((data ?? []).map((n) => n.category)))], [data])
  const list = (data ?? []).filter((n) => (cat === 'all' || n.category === cat) && (n.title + n.excerpt).toLowerCase().includes(q.toLowerCase()))
  const featured = list[0]
  const stories = list.slice(1)

  return (
    <PageSurface>
      <>
        <header className="wrap border-b border-line pb-8 pt-28 sm:pb-10 sm:pt-36">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson-600 dark:text-neutral-300">Saranath today / stories and announcements</p>
          <h1 className="mt-4 font-sans text-5xl font-semibold leading-none tracking-[-0.04em] text-navy-950 sm:text-7xl">News</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Announcements, achievements and stories from across the Saranath community.
          </p>
        </header>

        <section className="wrap py-8 sm:py-10" aria-label="Filter school news">
          <div className="flex flex-col gap-5 border-b border-line pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-line lg:max-w-[70%]">
              {cats.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCat(category)}
                  aria-pressed={cat === category}
                  className={`relative min-h-11 shrink-0 text-sm font-medium capitalize transition ${
                    cat === category ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {category === 'all' ? 'All stories' : category}
                  {cat === category && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-crimson-600 dark:bg-neutral-200" />}
                </button>
              ))}
            </div>
            <label className="relative w-full lg:max-w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="Search news"
                className="field rounded-none pl-10 pr-10 dark:bg-neutral-900 dark:text-white"
                aria-label="Search news"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-muted hover:text-ink" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          </div>

          {!data && <div className="grid gap-8 py-8 lg:grid-cols-[1.55fr_0.85fr]"><Skeletons n={1} className="aspect-video" /><Skeletons n={3} className="h-24" /></div>}
          {data && list.length === 0 && <p className="border-b border-line py-16 text-center text-base text-muted">No stories match your search.</p>}

          {featured && (
            <div className="border-b border-line py-8 lg:py-10">
              <article className="group">
                <Link to={`/news/${featured.slug}`} className="block">
                  <div className="aspect-video overflow-hidden bg-paper">
                    {featured.image && (
                      <Img
                        src={featured.image}
                        alt={featured.image_alt || featured.title}
                        className={`h-full w-full transition duration-500 group-hover:scale-[1.015] ${featured.image_fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                      />
                    )}
                  </div>
                  <div className="border-b border-line px-5 py-5 sm:px-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson-600 dark:text-neutral-300">
                      {featured.category}{featured.date && <> <span className="px-2 text-muted">/</span>{fmtDate(featured.date)}</>}
                    </p>
                    <h2 className="mt-3 max-w-3xl font-sans text-3xl font-semibold leading-tight text-navy-950 group-hover:underline sm:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{featured.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      Read the story <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </article>

            </div>
          )}

          {stories.length > 0 && (
            <section className="pt-8 sm:pt-10" aria-label="More school news">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-4">
                <h2 className="font-sans text-2xl font-semibold text-navy-950 sm:text-3xl">More stories</h2>
                <span className="text-sm text-muted">{stories.length} {stories.length === 1 ? 'story' : 'stories'}</span>
              </div>
              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {stories.map((story) => <NewsCard key={story.id} n={story} />)}
              </div>
            </section>
          )}

          {data && list.length > 0 && <div className="border-t border-line pt-5 text-sm text-muted">{list.length} {list.length === 1 ? 'story' : 'stories'}</div>}
        </section>
      </>
    </PageSurface>
  )
}

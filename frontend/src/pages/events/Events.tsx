import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import PageHero from '../../components/layout/PageHero'
import { EventRow, Skeletons } from '../../components/content/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { FEATURED_EVENTS } from '../../lib/eventHighlights'
import { splitEvents, useEvents } from '../../lib/hooks'
import PageSurface from '../../components/layout/PageSurface'

export default function Events() {
  const { data } = useEvents()
  const { upcoming, past } = splitEvents(data)
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')
  const [cat, setCat] = useState('all')
  const base = tab === 'upcoming' ? upcoming : past
  const cats = useMemo(() => ['all', ...Array.from(new Set([
    ...base.map((event) => event.category),
    ...(tab === 'upcoming' ? FEATURED_EVENTS.map((event) => event.category) : []),
  ]))], [base, tab])
  const list = base.filter((event) => cat === 'all' || event.category === cat)
  const featured = tab === 'upcoming'
    ? FEATURED_EVENTS.filter((event) => cat === 'all' || event.category === cat)
    : []

  return (
    <PageSurface>
      <>
        <PageHero
          eyebrow="School calendar"
          title="Events at Saranath"
          lead="Discover the moments that bring our students, families and school community together."
          image={SCHOOL_PHOTOS.groundsStudents}
        />

        <section className="bg-paper py-12 sm:py-16">
          <div className="wrap max-w-6xl">
            <div className="mb-8 flex flex-col gap-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">Make a date</p>
                  <h2 className="mt-1 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">The school year, in motion</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Explore upcoming announcements, confirmed dates and highlights from the Saranath community.</p>
                </div>
                <div className="inline-flex w-full shrink-0 border-b border-line sm:w-auto">
                  {(['upcoming', 'past'] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => { setTab(value); setCat('all') }}
                      aria-pressed={tab === value}
                      className={`relative min-h-11 flex-1 px-4 py-2 text-sm font-semibold whitespace-nowrap transition sm:flex-initial sm:px-5 ${tab === value ? 'text-ink' : 'text-muted hover:text-ink'}`}
                    >
                      {tab === value && <motion.span layoutId="event-tab" className="absolute inset-x-4 bottom-0 h-0.5 bg-crimson-600 dark:bg-neutral-200 sm:inset-x-5" />}
                      <span className="relative tabular-nums">{value === 'upcoming' ? `Upcoming (${upcoming.length + FEATURED_EVENTS.length})` : `Past (${past.length})`}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-line" aria-label="Filter events by category">
                {cats.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCat(category)}
                    aria-pressed={cat === category}
                    className={`relative min-h-10 shrink-0 text-sm font-medium transition ${cat === category ? 'text-ink' : 'text-muted hover:text-ink'}`}
                  >
                    {category === 'all' ? 'All events' : category}
                    {cat === category && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-crimson-600 dark:bg-neutral-200" />}
                  </button>
                ))}
              </div>
            </div>

            {featured.length > 0 && (
              <section aria-label="Featured upcoming events" className="mb-10">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="eyebrow">Coming up</p>
                    <h2 className="mt-1 font-sans text-2xl font-semibold text-navy-900 sm:text-3xl">Save the spirit, dates to follow</h2>
                  </div>
                  <span className="text-xs text-muted">Dates will be announced by the school</span>
                </div>
                <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
                  {featured.map((event) => (
                    <article key={event.title} className="group min-w-0 border-y border-line">
                      <div className="aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                        <img
                          src={event.image}
                          alt={event.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="py-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson-600 dark:text-neutral-300">{event.category}</p>
                        <h3 className="mt-2 font-sans text-2xl font-semibold leading-tight text-navy-900 sm:text-3xl">{event.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-muted">{event.description}</p>
                        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted"><CalendarDays className="h-4 w-4" /> Date to be announced</div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section aria-label="School event list">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <p className="eyebrow">{tab === 'upcoming' ? 'On the calendar' : 'Looking back'}</p>
                  <h2 className="mt-1 font-sans text-2xl font-semibold text-navy-900 sm:text-3xl">{tab === 'upcoming' ? 'Confirmed events' : 'Past events'}</h2>
                </div>
                <span className="text-xs text-muted">{list.length} {list.length === 1 ? 'event' : 'events'}</span>
              </div>
              <div className="divide-y divide-line border-t border-line">
                {!data && <Skeletons n={4} className="h-24 sm:h-28" />}
                <AnimatePresence mode="popLayout">
                  {list.map((event, index) => (
                    <motion.div key={event.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: index * 0.03 }}>
                      <EventRow e={event} />
                    </motion.div>
                  ))}
                </AnimatePresence>
                {data && list.length === 0 && featured.length === 0 && (
                  <div className="py-12 text-center">
                    <p className="text-sm text-muted">{tab === 'upcoming' ? 'No upcoming events have been announced yet. Check back soon.' : 'No past events to show.'}</p>
                    {tab === 'upcoming' && <span className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-ink">See featured events above <ArrowRight className="h-4 w-4" /></span>}
                  </div>
                )}
              </div>
            </section>
          </div>
        </section>
      </>
    </PageSurface>
  )
}

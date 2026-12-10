import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import PageHero from '../../components/PageHero'
import { EventRow, Skeletons } from '../../components/Cards'
import EventDeck from '../../components/EventDeck'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { splitEvents, useEvents } from '../../lib/hooks'

const FEATURED_EVENTS = [
  {
    title: 'Inter-House Sports Meet',
    category: 'Sports & Athletics',
    image: SCHOOL_PHOTOS.athleticsRace,
    imageAlt: 'Students competing in an athletics race',
    description: 'A celebration of house spirit, track and field, and the joy of competing together.',
  },
  {
    title: 'Saranath Walk',
    category: 'Community',
    image: SCHOOL_PHOTOS.groundsStudents,
    imageAlt: 'Saranath students walking across the school grounds',
    description: 'Students and the wider school community come together for a day on the move.',
  },
] as const

export default function Events() {
  const { data } = useEvents()
  const { upcoming, past } = splitEvents(data)
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')
  const [cat, setCat] = useState('all')
  const [selectedDate, setSelectedDate] = useState('')
  const [displayMonth, setDisplayMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const base = tab === 'upcoming' ? upcoming : past
  const cats = useMemo(() => ['all', ...Array.from(new Set([
    ...base.map((e) => e.category),
    ...(tab === 'upcoming' ? FEATURED_EVENTS.map((event) => event.category) : []),
  ]))], [base, tab])
  const dateCounts = useMemo(() => {
    const counts = new Map<string, number>()
    base.forEach((event) => counts.set(event.date, (counts.get(event.date) ?? 0) + 1))
    return counts
  }, [base])
  const list = base.filter((e) => (cat === 'all' || e.category === cat) && (!selectedDate || e.date === selectedDate))
  const featured = tab === 'upcoming' && !selectedDate
    ? FEATURED_EVENTS.filter((event) => cat === 'all' || event.category === cat)
    : []
  const year = displayMonth.getFullYear()
  const month = displayMonth.getMonth()
  const monthLabel = displayMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstWeekday = new Date(year, month, 1).getDay()
  const calendarDays: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  function dateKey(day: number) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  return (
    <>
      <PageHero eyebrow="School calendar" title="Events at Saranath" lead="Discover the moments that bring our students, families and school community together." image={SCHOOL_PHOTOS.groundsStudents}  />
      <section className="bg-white py-12 sm:py-16">
        <div className="wrap">
          <div className="mb-9 text-center">
            <div className="eyebrow">Featured events</div>
            <h2 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">A little Saranath spirit</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">Browse highlights from the school calendar and open an event for more details.</p>
          </div>
          {data ? <EventDeck upcoming={upcoming} past={past} /> : <div className="skeleton mx-auto h-130 max-w-155 rounded-4xl" />}
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap max-w-6xl">
          <div className="mb-8 flex flex-col gap-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="eyebrow">Make a date</div>
                <h2 className="mt-1 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">The school year, in motion</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Explore upcoming announcements, confirmed dates and highlights from the Saranath community.</p>
              </div>
              <div className="inline-flex w-full shrink-0 rounded-full bg-white p-1 ring-1 ring-line sm:w-auto">
                {(['upcoming', 'past'] as const).map((t) => (
                  <button key={t} onClick={() => { setTab(t); setCat('all'); setSelectedDate('') }} className={`relative min-h-11 flex-1 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap sm:flex-initial sm:px-5 ${tab === t ? 'text-white' : 'text-navy-900/70'}`}>
                    {tab === t && <motion.span layoutId="ev-tab" className="absolute inset-0 rounded-full bg-navy-900" />}
                    <span className="relative tabular-nums">{t === 'upcoming' ? `Upcoming (${upcoming.length + FEATURED_EVENTS.length})` : `Past (${past.length})`}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Filter events by category">
              {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition ${cat === c ? 'bg-gold-500 text-navy-900' : 'bg-white text-muted ring-1 ring-line hover:text-navy-900'}`}>{c === 'all' ? 'All events' : c}</button>)}
            </div>
          </div>
          {featured.length > 0 && (
            <section aria-label="Featured upcoming events" className="mb-10">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <div className="eyebrow">Coming up</div>
                  <h2 className="mt-1 font-sans text-2xl font-semibold text-navy-900 sm:text-3xl">Save the spirit, dates to follow</h2>
                </div>
                <span className="hidden text-xs text-muted sm:block">Dates will be announced by the school</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {featured.map((event) => (
                  <article key={event.title} className="group relative isolate flex min-h-75 overflow-hidden rounded-3xl bg-navy-900 shadow-[0_20px_45px_-28px_rgba(6,23,61,.55)] sm:min-h-85">
                    <img src={event.image} alt={event.imageAlt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-navy-950/65 to-navy-950/5" />
                    <div className="relative mt-auto w-full p-5 text-white sm:p-7">
                      <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-300 backdrop-blur">{event.category}</span>
                      <h3 className="mt-3 font-sans text-3xl font-semibold sm:text-4xl">{event.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">{event.description}</p>
                      <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white/90"><CalendarDays className="h-4 w-4 text-gold-300" /> Date to be announced</div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,.8fr)]">
            <section aria-label="School event list">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <div className="eyebrow">{tab === 'upcoming' ? 'On the calendar' : 'Looking back'}</div>
                  <h2 className="mt-1 font-sans text-2xl font-semibold text-navy-900 sm:text-3xl">{tab === 'upcoming' ? 'Confirmed events' : 'Past events'}</h2>
                </div>
                <span className="text-xs text-muted">{list.length} {list.length === 1 ? 'event' : 'events'}</span>
              </div>
              <div className="space-y-3.5 sm:space-y-4">
                {!data && <Skeletons n={4} className="h-24 sm:h-28" />}
                <AnimatePresence mode="popLayout">
                  {list.map((e, i) => (
                    <motion.div key={e.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.03 }}><EventRow e={e} /></motion.div>
                  ))}
                </AnimatePresence>
                {data && list.length === 0 && featured.length === 0 && <p className="rounded-2xl border border-dashed border-line bg-white px-5 py-12 text-center text-sm text-muted">{tab === 'upcoming' ? 'No upcoming events have been announced yet. Check back soon.' : 'No past events to show.'}</p>}
              </div>
            </section>
            <section aria-label="School events calendar" className="rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_-20px_rgba(6,23,61,.2)] sm:p-6 lg:sticky lg:top-28">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="eyebrow">Browse dates</div>
                  <h2 className="mt-1 font-sans text-xl font-semibold text-navy-900 sm:text-2xl">School calendar</h2>
                  <p className="mt-1 text-xs leading-5 text-muted">Select a highlighted date to filter confirmed events.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => { setDisplayMonth(new Date(year, month - 1, 1)); setSelectedDate('') }} aria-label="Previous month" className="grid h-10 w-10 place-items-center rounded-full border border-line text-navy-900 transition hover:bg-paper"><ChevronLeft className="h-4 w-4" /></button>
                  <span aria-live="polite" className="min-w-30 text-center text-sm font-semibold text-navy-900">{monthLabel}</span>
                  <button type="button" onClick={() => { setDisplayMonth(new Date(year, month + 1, 1)); setSelectedDate('') }} aria-label="Next month" className="grid h-10 w-10 place-items-center rounded-full border border-line text-navy-900 transition hover:bg-paper"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <div key={day} className="py-2 text-[0.65rem] font-semibold uppercase tracking-wide text-muted">{day}</div>)}
                {calendarDays.map((day, index) => {
                  if (day === null) return <div key={`empty-${index}`} aria-hidden="true" className="min-h-11" />
                  const key = dateKey(day)
                  const count = dateCounts.get(key) ?? 0
                  const active = selectedDate === key
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={count === 0}
                      aria-label={`${monthLabel} ${day}${count ? `, ${count} event${count === 1 ? '' : 's'}` : ', no events'}`}
                      aria-pressed={active}
                      onClick={() => setSelectedDate((current) => current === key ? '' : key)}
                      className={`relative mx-auto grid min-h-11 w-full max-w-12 place-items-center rounded-xl text-sm transition ${active ? 'bg-navy-900 font-semibold text-white' : count ? 'bg-gold-300/40 font-semibold text-navy-900 hover:bg-gold-300/70' : 'text-muted/70'}`}
                    >
                      {day}
                      {count > 0 && <span className={`absolute bottom-1 h-1 w-1 rounded-full ${active ? 'bg-gold-300' : 'bg-gold-600'}`} />}
                    </button>
                  )
                })}
              </div>
              {selectedDate && <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs text-muted"><span>Showing events for {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</span><button type="button" onClick={() => setSelectedDate('')} className="font-semibold text-navy-700 hover:text-navy-900">Clear date</button></div>}
            </section>
          </div>
        </div>
      </section>
    </>
  )
}

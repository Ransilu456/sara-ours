import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Pause, Play, Zap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { SchoolEvent } from '../lib/types'
import { daysUntil, fmtDate } from '../lib/format'

const tints = [
  { surface: '#bff3a8', shade: '#2e8c3b' },
  { surface: '#a9caff', shade: '#2b5fc4' },
  { surface: '#ffdc6e', shade: '#a87900' },
  { surface: '#d3c8ff', shade: '#5b46c9' },
]

export default function EventDeck({ upcoming, past }: { upcoming: SchoolEvent[]; past: SchoolEvent[] }) {
  const reduceMotion = useReducedMotion()
  const [channel, setChannel] = useState<'upcoming' | 'past'>(upcoming.length ? 'upcoming' : 'past')
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const touchStartX = useRef<number | null>(null)
  const events = (channel === 'upcoming' ? upcoming : past).slice(0, 6)
  const activeIndex = events.length ? index % events.length : 0

  useEffect(() => setIndex(0), [channel])
  useEffect(() => {
    if (!playing || events.length < 2) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % events.length), 6000)
    return () => clearInterval(timer)
  }, [channel, events.length, playing])

  const move = (offset: number) => {
    if (events.length < 2) return
    setIndex((current) => (current + offset + events.length) % events.length)
  }

  return (
    <div className="mx-auto max-w-155">
      <div
        role="region"
        aria-label="Featured school events"
        aria-roledescription="carousel"
        className="relative h-130 touch-pan-y sm:h-137.5"
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return
          const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
          touchStartX.current = null
          if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            move(1)
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            move(-1)
          }
        }}
        tabIndex={0}
      >
        {events.length ? (
          events.slice(0, 3).map((_, depth) => {
            const event = events[(activeIndex + depth) % events.length]
            const tint = tints[event.id % tints.length]
            const days = daysUntil(event.date)
            const label = channel === 'past'
              ? 'Past event'
              : days === 0
                ? 'Starts today'
                : days > 0
                  ? `Starts in ${days} ${days === 1 ? 'day' : 'days'}`
                  : 'Upcoming'

            return (
              <motion.article
                key={event.id}
                initial={false}
                animate={{
                  y: depth === 0 ? 0 : depth === 1 ? -48 : -86,
                  scale: depth === 0 ? 1 : depth === 1 ? 0.93 : 0.86,
                  rotate: depth === 1 ? 1.4 : depth === 2 ? -1.7 : 0,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.62, ease: [0.2, 1.13, 0.31, 1] }}
                style={{ zIndex: 4 - depth, backgroundColor: tint.surface }}
                aria-hidden={depth !== 0}
                className={`absolute inset-x-0 bottom-0 flex h-105 flex-col overflow-hidden rounded-4xl border border-black/5 p-5 shadow-[0_20px_40px_-24px_rgba(6,23,61,.2)] sm:h-110 sm:p-7 ${depth === 0 ? '' : 'pointer-events-none'}`}
              >
                <header className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 text-xs font-medium text-navy-900 sm:left-7 sm:right-7 sm:top-6">
                  <span className="min-w-0 truncate">
                    {depth === 0 ? (
                      <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/65 px-3 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.55)]">
                        {channel === 'upcoming' && <Zap aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />}
                        <span className="truncate">{label}</span>
                      </span>
                    ) : event.title}
                  </span>
                  <time dateTime={event.date} className="shrink-0 tabular-nums">{fmtDate(event.date, { day: 'numeric', month: 'short' })}</time>
                </header>

                <svg aria-hidden="true" viewBox="0 0 220 260" className="pointer-events-none absolute -right-6 top-22.5 h-52.5 w-45 opacity-45 sm:-right-3 sm:top-19.5 sm:h-65 sm:w-55">
                  {Array.from({ length: 11 }, (_, ring) => {
                    const offset = ring - 5
                    return (
                      <ellipse
                        key={ring}
                        cx={110 + offset * 1.5}
                        cy="130"
                        rx={46 + Math.abs(offset) * 3}
                        ry={88 - Math.abs(offset) * 2}
                        transform={`rotate(${offset * 8} 110 130)`}
                        fill="none"
                        stroke={tint.shade}
                        strokeWidth="1.1"
                      />
                    )
                  })}
                </svg>

                <div className="relative z-10 mt-17 flex min-h-0 flex-1 flex-col">
                  <h3 className="max-w-[82%] text-[clamp(1.8rem,6vw,3rem)] font-semibold leading-[1.05] tracking-[-.045em] text-navy-900 sm:max-w-[76%]">
                    {event.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 max-w-[82%] text-sm leading-6 text-[#4f5963] sm:max-w-[70%] sm:text-base sm:leading-7">
                    {event.excerpt}
                  </p>
                  <div className="mt-4 flex min-w-0 items-center gap-2 text-xs font-medium text-navy-900/75 sm:text-sm">
                    {event.venue ? <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" /> : <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" />}
                    <span className="truncate">{event.venue || event.category}</span>
                  </div>
                  <div className="mt-auto pt-5">
                    <Link
                      to={`/events/${event.slug}`}
                      tabIndex={depth === 0 ? 0 : -1}
                      className="inline-flex min-h-12 items-center gap-3 rounded-full bg-navy-900 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(6,23,61,.55)] transition hover:-translate-y-0.5 hover:bg-navy-800"
                    >
                      View event
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })
        ) : (
          <div className="absolute inset-x-0 bottom-0 grid h-105 place-items-center rounded-4xl border border-line bg-paper p-8 text-center text-muted sm:h-110">
            No {channel} events to display right now.
          </div>
        )}
      </div>

      <div className="mt-5 flex min-h-10 items-center justify-center gap-2" role="group" aria-label="Choose event">
        {events.map((event, eventIndex) => (
          <button
            key={event.id}
            type="button"
            aria-label={`Show ${event.title}`}
            aria-pressed={eventIndex === activeIndex}
            onClick={() => setIndex(eventIndex)}
            className={`h-2.5 rounded-full transition-all ${eventIndex === activeIndex ? 'w-7 bg-navy-900' : 'w-2.5 bg-[#c6c9cf] hover:bg-muted'}`}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          {(['upcoming', 'past'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setChannel(value)}
              className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition ${channel === value ? 'bg-gold-500 text-navy-900' : 'text-muted hover:text-navy-900'}`}
            >
              {value === 'upcoming' ? `Upcoming (${upcoming.length})` : `Past (${past.length})`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} disabled={events.length < 2} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper disabled:opacity-40" aria-label="Previous event">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setPlaying((current) => !current)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper" aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => move(1)} disabled={events.length < 2} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper disabled:opacity-40" aria-label="Next event">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

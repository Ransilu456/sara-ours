import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin, Pause, Play } from 'lucide-react'
import type { SchoolEvent } from '../../lib/types'
import { daysUntil, fmtDate } from '../../lib/format'

export default function EventsTV({ upcoming, past }: { upcoming: SchoolEvent[]; past: SchoolEvent[] }) {
  const [channel, setChannel] = useState<'upcoming' | 'past'>(upcoming.length ? 'upcoming' : 'past')
  const list = (channel === 'upcoming' ? upcoming : past).slice(0, 6)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const touchStartX = useRef<number | null>(null)
  const event = list[index % Math.max(1, list.length)]

  useEffect(() => setIndex(0), [channel])
  useEffect(() => {
    if (!playing || list.length < 2) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % list.length), 6000)
    return () => clearInterval(timer)
  }, [channel, list.length, playing])

  const move = (offset: number) => {
    if (list.length < 2) return
    setIndex((current) => (current + offset + list.length) % list.length)
  }

  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="border-y border-line bg-paper p-2.5 sm:p-3">
        <div
          className="relative min-h-90 overflow-hidden bg-[#282822] sm:aspect-video sm:min-h-0"
          onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return
            const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current
            touchStartX.current = null
            if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
          }}
        >
          <AnimatePresence mode="wait">
            {event ? (
              <motion.div
                key={`${channel}-${event.id}`}
                className="absolute inset-0 flex flex-col justify-end"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <motion.img
                  src={event.image || '/assets/school/college/hero-sunset.jpeg'}
                  alt={event.image_alt}
                  loading="eager"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full ${event.image_fit === 'contain' ? 'object-contain p-8' : 'object-cover'}`}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 7, ease: 'linear' }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#171815]/90 via-[#171815]/55 to-[#171815]/10" />
                <div className="relative z-10 p-4 pt-14 sm:p-10">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                    <span>{event.category}</span>
                    {channel === 'upcoming' && daysUntil(event.date) >= 0 && (
                      <>
                        <span aria-hidden="true" className="text-white/40">·</span>
                        <span className="text-white/90">{daysUntil(event.date) === 0 ? 'Today' : `In ${daysUntil(event.date)} days`}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2.5 max-w-2xl font-sans text-2xl font-semibold leading-tight text-white sm:mt-3 sm:text-5xl">{event.title}</h3>
                  <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm leading-6 text-white/80 sm:mt-3 sm:text-base sm:leading-7">{event.excerpt}</p>
                  <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-white/85 sm:mt-4 sm:gap-x-5 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-gold-400" />{fmtDate(event.date)}</span>
                    {event.time && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold-400" />{event.time}</span>}
                    {event.venue && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold-400" />{event.venue}</span>}
                  </div>
                  <Link to={`/events/${event.slug}`} className="btn-gold mt-5 w-full sm:mt-6 sm:w-auto">View event</Link>
                </div>
              </motion.div>
            ) : (
              <div className="absolute inset-0 grid place-items-center text-white/60">No events on this channel yet.</div>
            )}
          </AnimatePresence>

          <div className="absolute left-4 top-4 z-10 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.2em] text-white backdrop-blur-md sm:left-6 sm:top-6">
            {channel === 'upcoming' ? 'COMING UP' : 'REPLAY'}
          </div>
          <div className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 font-sans text-[0.65rem] tracking-widest text-white backdrop-blur-md tabular-nums sm:right-6 sm:top-6">
            {list.length ? `${(index % list.length) + 1} / ${list.length}` : ''}
          </div>
          {playing && list.length > 1 && (
            <motion.div
              key={`bar-${channel}-${index}`}
              className="absolute bottom-0 left-0 z-10 h-1 bg-gold-400"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 6, ease: 'linear' }}
            />
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-0.5 sm:mt-4 sm:gap-3 sm:px-1">
          <div className="inline-flex rounded-full border border-line bg-white/75 p-1">
            {(['upcoming', 'past'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setChannel(value)}
                className={`min-h-10 rounded-full px-3 py-2 text-[11px] font-semibold whitespace-nowrap transition sm:px-4 sm:text-xs ${channel === value ? 'bg-gold-500 text-navy-900' : 'text-muted hover:bg-paper hover:text-navy-900'}`}
              >
                {value === 'upcoming' ? `Upcoming (${upcoming.length})` : `Past (${past.length})`}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={() => move(-1)} disabled={list.length < 2} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper disabled:opacity-40" aria-label="Previous event"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => setPlaying((current) => !current)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper" aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
            <button type="button" onClick={() => move(1)} disabled={list.length < 2} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-900 transition hover:bg-paper disabled:opacity-40" aria-label="Next event"><ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="mx-auto hidden h-3 w-36 rounded-b-2xl bg-line sm:block" />
        </div>
      </div>
    </div>
  )
}

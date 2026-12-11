import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { SCHOOL_LANDMARKS } from '../../lib/schoolMedia'
import Img from '../ui/Img'
import { Reveal, SectionHeading } from '../ui/Reveal'

export default function SchoolShowcase({ bg = 'bg-paper' }: { bg?: string }) {
  const [activeId, setActiveId] = useState(SCHOOL_LANDMARKS[0].id)
  const touchStartX = useRef<number | null>(null)
  const foundIndex = SCHOOL_LANDMARKS.findIndex((item) => item.id === activeId)
  const currentIndex = foundIndex >= 0 ? foundIndex : 0
  const current = SCHOOL_LANDMARKS[currentIndex]

  const step = (delta: number) => {
    const nextIdx = (currentIndex + delta + SCHOOL_LANDMARKS.length) % SCHOOL_LANDMARKS.length
    setActiveId(SCHOOL_LANDMARKS[nextIdx].id)
  }

  return (
    <section className={`${bg} py-16 sm:py-24 lg:py-28`}>
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Life at School"
            title="Inside Saranath"
            lead="Explore the halls, academic wings, playing fields and shaded courtyards where our community learns and grows each day."
          />
          <Reveal className="mb-8 md:mb-12">
            <Link to="/gallery" className="btn-outline w-full sm:w-auto">
              Full school gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-8">
          <div
            className="overflow-hidden border border-line bg-white sm:bg-navy-950"
            onTouchStart={(e) => { touchStartX.current = e.touches[0]?.clientX ?? null }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
              touchStartX.current = null
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.5, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 0.28 }}
                className="relative aspect-4/3 w-full overflow-hidden bg-navy-950 sm:aspect-16/10"
              >
                <Img
                  src={current.image}
                  alt={current.title}
                  loading="eager"
                  className={`h-full w-full ${current.orientation === 'portrait' ? 'object-cover object-[center_56%]' : 'object-cover'}`}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-navy-950/95 via-navy-950/55 to-transparent p-4 pt-16 text-white sm:p-8 sm:pt-20">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    <span className="tabular-nums">{String(currentIndex + 1).padStart(2, '0')} / {String(SCHOOL_LANDMARKS.length).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="text-white/40">·</span>
                    <span className="truncate">{current.subtitle}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:mt-1.5 sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 hidden max-w-xl text-sm leading-6 text-white/85 sm:block">
                    {current.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col gap-3 border-t border-line bg-white p-4 sm:hidden">
              <p className="text-sm leading-6 text-muted">
                {current.description}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900/60 tabular-nums">
                  Swipe or tap arrows · {currentIndex + 1} of {SCHOOL_LANDMARKS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="grid h-10 w-10 place-items-center border border-line bg-paper text-navy-900 active:scale-95"
                    aria-label="Previous landmark"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="grid h-10 w-10 place-items-center bg-navy-900 text-white active:scale-95"
                    aria-label="Next landmark"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

         
          <div className="flex flex-col justify-between gap-4">
            <div
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-1"
              role="tablist"
              aria-label="School landmarks"
            >
              {SCHOOL_LANDMARKS.map((item, idx) => {
                const active = item.id === current.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex w-full min-w-0 items-center gap-3 border p-2.5 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:p-3 ${
                      active
                        ? 'border-gold-500/70 bg-white text-navy-900 shadow-[0_8px_24px_-18px_rgba(6,23,61,.38)] ring-1 ring-gold-500/20'
                        : 'border-line bg-white text-navy-900 hover:border-gold-500/50 hover:bg-paper/60'
                    }`}
                  >
                    <div className="h-12 w-14 shrink-0 overflow-hidden bg-paper ring-1 ring-black/5 sm:h-14 sm:w-16">
                      <Img src={item.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-600 tabular-nums sm:text-[11px]">
                        {String(idx + 1).padStart(2, '0')} · Landmark
                      </div>
                      <div className="truncate font-sans text-base font-semibold sm:text-lg">
                        {item.title}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="hidden items-center justify-between border-t border-line bg-white px-2 py-4 text-xs text-muted lg:flex">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-600" />
                Kuliyapitiya, North Western Province
              </span>
              <Link to="/contact" className="font-semibold text-navy-900 hover:text-gold-600">
                Visit the school →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

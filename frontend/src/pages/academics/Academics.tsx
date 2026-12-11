import PageSurface from '../../components/layout/PageSurface'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Briefcase, Check, ChevronDown, Target } from 'lucide-react'
import PageHero from '../../components/layout/PageHero'
import { Reveal, SectionHeading } from '../../components/ui/Reveal'
import Img from '../../components/ui/Img'
import { Skeletons } from '../../components/content/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { useAcademics } from '../../lib/hooks'

export default function Academics() {
  const { data } = useAcademics()
  const [searchParams] = useSearchParams()
  const streamParam = searchParams.get('stream')
  const alParam = searchParams.get('al')
  const initialStream = streamParam !== null && !Number.isNaN(Number(streamParam)) ? Math.max(0, Number(streamParam)) : 0

  const [showStreams, setShowStreams] = useState(() => alParam === 'open' || streamParam !== null)
  const [active, setActive] = useState(initialStream)
  const streamsRef = useRef<HTMLDivElement>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  const streams = data?.streams ?? []
  const s = streams[active] ?? streams[0]

  useEffect(() => {
    if (streamParam !== null && !Number.isNaN(Number(streamParam))) {
      setShowStreams(true)
      setActive(Math.max(0, Number(streamParam)))
    } else if (alParam === 'open') {
      setShowStreams(true)
    }
  }, [streamParam, alParam])

  useEffect(() => {
    if ((alParam === 'open' || streamParam !== null) && streams.length > 0 && streamsRef.current) {
      streamsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [alParam, streamParam, streams.length])

  const toggleAL = () => {
    setShowStreams((prev) => {
      const next = !prev
      if (next) {
        setTimeout(() => {
          streamsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 120)
      }
      return next
    })
  }

  return (
    <PageSurface>
      <>
      <PageHero eyebrow="Education & Academic Pathways" title="Academics" lead="A learning journey from junior secondary through the G.C.E. Ordinary Level and Advanced Level programmes." image={SCHOOL_PHOTOS.corridorPalm} />

      <section className="bg-paper py-16 sm:py-24">
        <div className="wrap">
          <SectionHeading eyebrow="01. Stages of Learning" title="Stages of learning" />
          <div className="relative grid gap-5 sm:gap-6 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-13 hidden h-px bg-linear-to-r from-gold-500/0 via-gold-500 to-gold-500/0 md:block" />
            {data ? data.levels.map((l, i) => {
              const isAL = /a\/l|advanced level/i.test(l.name)
              if (isAL) {
                return (
                  <Reveal key={l.id} delay={i * 0.08} className="h-full">
                    <button
                      type="button"
                      onClick={toggleAL}
                      aria-expanded={showStreams}
                      aria-controls="al-streams"
                      className={`card group relative flex h-full w-full flex-col overflow-hidden text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,.26)] dark:!border-neutral-700 dark:!bg-neutral-900 dark:!text-neutral-100 ${showStreams ? 'ring-2 ring-gold-500' : ''}`}
                    >
                      <div className="flex items-center gap-4 p-5 sm:p-6">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-paper font-sans text-xl font-bold text-navy-900 tabular-nums sm:h-14 sm:w-14 sm:text-2xl dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100">{i + 1}</div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-[0.18em] text-gold-600 dark:text-neutral-200">{l.grade_range}</div>
                          <h3 className="font-sans text-xl font-semibold text-navy-900 sm:text-2xl dark:text-neutral-50">{l.name}</h3>
                        </div>
                      </div>
                      <Img src={l.image} alt={l.name} className="aspect-4/3 w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]" />
                      <p className="flex-1 p-5 text-sm leading-7 text-muted sm:p-6 dark:text-neutral-300">{l.description}</p>
                      <div className="flex items-center justify-between border-t border-line bg-paper px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-900 sm:px-6 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100">
                        <span>{showStreams ? 'Hide A/L streams' : 'Choose your stream'}</span>
                        <ChevronDown className={`h-4 w-4 text-gold-600 transition-transform duration-300 ${showStreams ? 'rotate-180' : ''}`} />
                      </div>
                    </button>
                  </Reveal>
                )
              }
              return (
                <Reveal key={l.id} delay={i * 0.08} className="card relative flex h-full flex-col overflow-hidden dark:!border-neutral-700 dark:!bg-neutral-900">
                  <div className="flex items-center gap-4 p-5 sm:p-6">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-paper font-sans text-xl font-bold text-navy-900 tabular-nums sm:h-14 sm:w-14 sm:text-2xl dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100">{i + 1}</div>
                    <div><div className="text-xs font-bold uppercase tracking-[0.18em] text-gold-600 dark:text-neutral-200">{l.grade_range}</div><h3 className="font-sans text-xl font-semibold text-navy-900 sm:text-2xl dark:text-neutral-50">{l.name}</h3></div>
                  </div>
                  <Img src={l.image} alt={l.name} className="aspect-4/3 w-full object-cover object-center" />
                  <p className="p-5 text-sm leading-7 text-muted sm:p-6 dark:text-neutral-300">{l.description}</p>
                </Reveal>
              )
            }) : <Skeletons n={3} className="h-96" />}
          </div>

          <AnimatePresence initial={false}>
            {showStreams && streams.length > 0 && s && (
              <motion.div
                id="al-streams"
                ref={streamsRef}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-[0_12px_36px_-18px_rgba(0,0,0,.16)] sm:mt-16 sm:p-10 dark:!border-neutral-700 dark:!bg-neutral-900"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <SectionHeading
                    eyebrow="02. Advanced Level"
                    title="Choose your stream"
                    lead="Subject combinations and availability can change. Please contact the school office for current A/L options."
                  />
                  <button
                    type="button"
                    onClick={() => setShowStreams(false)}
                    className="btn-outline mb-8 shrink-0 self-start sm:mb-12 sm:self-auto"
                  >
                    Close <ChevronDown className="h-4 w-4 rotate-180" />
                  </button>
                </div>

                <div className="space-y-6 sm:space-y-8">
                  <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4" role="tablist" aria-label="A/L streams">
                    {streams.map((st, i) => {
                      const isActive = i === active
                      return (
                        <button
                          key={st.id}
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActive(i)
                            if (window.innerWidth < 640) {
                              setTimeout(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 140)
                            }
                          }}
                          className={`group relative flex flex-row items-center gap-3 overflow-hidden rounded-2xl p-2.5 text-left transition duration-300 sm:flex-col sm:items-stretch sm:gap-0 sm:p-0 ${
                            isActive
                              ? 'bg-white text-navy-900 ring-2 ring-gold-500 shadow-[0_12px_28px_-18px_rgba(0,0,0,.22)] dark:!bg-neutral-800 dark:!text-neutral-50'
                              : 'border border-line bg-paper text-navy-900 hover:-translate-y-0.5 hover:border-navy-900/25 hover:bg-white hover:shadow-md dark:border-neutral-700 dark:text-neutral-200 dark:hover:!bg-neutral-800'
                          }`}
                        >
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-neutral-100 sm:aspect-16/10 sm:h-auto sm:w-full dark:bg-neutral-800">
                            <Img
                              src={st.image}
                              alt={st.name}
                              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col justify-between sm:p-5">
                            <div>
                              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-neutral-300">
                                {String(i + 1).padStart(2, '0')} <span className="px-1">/</span> {st.category}
                              </div>
                              <h3 className="truncate font-sans text-lg font-semibold leading-snug sm:whitespace-normal sm:text-2xl">{st.name}</h3>
                              <p className="mt-0.5 line-clamp-1 text-xs leading-5 text-muted sm:mt-1.5 sm:line-clamp-2 dark:text-neutral-300">
                                {st.focus || st.description}
                              </p>
                            </div>
                            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900/65 tabular-nums sm:mt-3 sm:border-t sm:border-line sm:pt-2.5">
                              {st.subjects.length} subjects
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div ref={detailRef} className="scroll-mt-20">
                  <AnimatePresence mode="wait">
                    <motion.div key={s.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="card overflow-hidden dark:!border-neutral-700 dark:!bg-neutral-900">
                      <div className="grid bg-white text-navy-900 md:grid-cols-[1.05fr_0.95fr] dark:!bg-neutral-900 dark:text-neutral-100">
                        <div className="relative aspect-4/3 overflow-hidden bg-paper md:h-90 md:aspect-auto">
                          {s.image === SCHOOL_PHOTOS.mainHall || s.image === SCHOOL_PHOTOS.scienceSection ? (
                            <Img src={s.image} alt={s.name} loading="eager" className="h-full w-full object-cover object-center" />
                          ) : (
                            <Img src={s.image} alt={s.name} loading="eager" className="relative z-10 mx-auto h-full max-w-full w-auto object-contain p-3" />
                          )}
                        </div>
                        <div className="flex flex-col justify-center p-6 sm:p-8">
                          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 dark:text-neutral-200">{s.category}</div>
                          <h3 className="mt-2 font-sans text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl dark:text-neutral-50">{s.name}</h3>
                          <p className="mt-3 text-sm leading-7 text-muted sm:text-base dark:text-neutral-300">{s.description}</p>
                        </div>
                      </div>
                      <div className="grid gap-6 p-5 sm:gap-8 sm:p-8 md:grid-cols-[0.85fr_1.15fr]">
                        <div>
                          <div className="eyebrow">Pathway Overview</div>
                          <div className="mt-4 space-y-4 text-sm">
                            {s.focus && <div className="flex gap-3"><Target className="h-5 w-5 shrink-0 text-gold-600" /><div><b className="text-navy-900">Focus.</b> {s.focus}</div></div>}
                            {s.careers && <div className="flex gap-3"><Briefcase className="h-5 w-5 shrink-0 text-gold-600" /><div><b className="text-navy-900">Careers.</b> {s.careers}</div></div>}
                          </div>
                        </div>
                        <div className="rounded-2xl bg-paper p-5 sm:p-6 dark:bg-neutral-950">
                          <div className="eyebrow">Subjects</div>
                          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                            {s.subjects.map((sub, i) => (
                              <motion.li
                                key={sub}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.04 + i * 0.03 }}
                                className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 dark:border-neutral-700! dark:bg-neutral-800! dark:text-neutral-100"
                              >
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-500 text-navy-900"><Check className="h-3 w-3 text-white" /></span>
                                <span>{sub}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      </>
    </PageSurface>
  )
}

import PageSurface from '../../components/layout/PageSurface'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { User, X } from 'lucide-react'
import PageHero from '../../components/layout/PageHero'
import { SectionHeading } from '../../components/ui/Reveal'
import Img from '../../components/ui/Img'
import { Skeletons } from '../../components/content/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { useClubs } from '../../lib/hooks'
import type { Club } from '../../lib/types'

export default function Clubs() {
  const { data } = useClubs()
  const [kind, setKind] = useState<'all' | 'club' | 'sport'>('all')
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState<Club | null>(null)

  const byKind = (data ?? []).filter((c) => kind === 'all' || c.kind === kind)
  const cats = useMemo(() => ['all', ...Array.from(new Set(byKind.map((c) => c.category).filter(Boolean)))], [byKind])
  const list = byKind.filter((c) => cat === 'all' || c.category === cat)

  return (
    <PageSurface>
      <>
      <PageHero eyebrow="Student Life" title="Clubs, Societies & Sports" lead="Find a community, explore an interest and take part in the activities that bring Saranathians together." image={SCHOOL_PHOTOS.athleticsRace} wave />
      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap">
          <SectionHeading eyebrow={kind === 'sport' ? 'Sport · Teamwork · House pride' : 'Find your community'} title={kind === 'sport' ? 'The teams that move us' : 'Grow through shared interests'} />
          <div className="mb-4 inline-flex w-full border-b border-line sm:w-auto">
            {(['all', 'club', 'sport'] as const).map((k) => (
              <button key={k} onClick={() => { setKind(k); setCat('all') }} aria-pressed={kind === k} className={`relative min-h-11 flex-1 px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition sm:flex-initial sm:px-5 sm:text-sm ${kind === k ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                <span className="relative">{k === 'all' ? 'Everything' : k === 'club' ? 'Clubs & Societies' : 'Sports'}</span>
                {kind === k && <motion.span layoutId="kind-pill" className="absolute inset-x-3 bottom-0 h-0.5 bg-crimson-600 dark:bg-neutral-200 sm:inset-x-5" />}
              </button>
            ))}
          </div>
          <div className="no-scrollbar mb-8 flex gap-5 overflow-x-auto border-b border-line sm:mb-10">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`relative min-h-10 shrink-0 text-sm font-medium whitespace-nowrap transition ${cat === c ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                {c === 'all' ? 'All' : c}
                {cat === c && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-crimson-600 dark:bg-neutral-200" />}
              </button>
            ))}
          </div>
          <motion.div layout className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {!data && <Skeletons n={6} className="h-80" />}
            <AnimatePresence mode="popLayout">
              {list.map((c) => (
                <motion.button
                  layout key={c.id} onClick={() => setOpen(c)}
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}
                  className="group overflow-hidden border-b border-line bg-white text-left transition hover:border-crimson-600 dark:bg-neutral-950 dark:hover:border-neutral-300"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    {c.image === SCHOOL_PHOTOS.dramaSociety ||
                    c.image === SCHOOL_PHOTOS.volleyballTeam ||
                    c.image === SCHOOL_PHOTOS.cricketTeam ||
                    c.image === SCHOOL_PHOTOS.mediaUnit ? (
                      <Img src={c.image} alt={c.name} className="mx-auto h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.02]" />
                    ) : (
                      <Img
                        src={c.image}
                        alt={c.name}
                        className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                          c.image === SCHOOL_PHOTOS.athleticsRace ||
                          c.image === SCHOOL_PHOTOS.danceSociety ||
                          c.image === SCHOOL_PHOTOS.musicSociety
                            ? 'object-bottom'
                            : c.image === SCHOOL_PHOTOS.prefectBoard
                              ? 'object-top'
                              : 'object-center'
                        }`}
                      />
                    )}
                  </div>
                  <div className="py-4 sm:py-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-crimson-600 dark:text-neutral-300">
                      {c.kind === 'sport' ? 'Sport' : 'Club'}{c.category ? ` · ${c.category}` : ''}
                    </div>
                    <h3 className="mt-1.5 font-sans text-xl font-semibold text-navy-900 sm:text-2xl">{c.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted sm:leading-7">{c.description}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-ink">Learn more →</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-80 grid place-items-end bg-black/70 p-0 backdrop-blur-sm sm:place-items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setOpen(null)}>
            <motion.div
              role="dialog" aria-modal="true" aria-label={open.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-line bg-white pb-safe text-navy-900 dark:bg-neutral-950 dark:text-neutral-100 sm:rounded-none"
            >
              <div className="relative overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                {open.image === SCHOOL_PHOTOS.dramaSociety ||
                open.image === SCHOOL_PHOTOS.volleyballTeam ||
                open.image === SCHOOL_PHOTOS.mediaUnit ? (
                  <div className="relative aspect-4/3 w-full overflow-hidden">
                    <Img src={open.image} alt={open.name} className="h-full w-full object-contain p-3" />
                  </div>
                ) : (
                  <Img
                    src={open.image}
                    alt={open.name}
                    className={`${
                      open.image === SCHOOL_PHOTOS.environmentClub
                        ? 'aspect-video'
                        : open.image === SCHOOL_PHOTOS.prefectBoard ||
                            open.image === SCHOOL_PHOTOS.danceSociety ||
                            open.image === SCHOOL_PHOTOS.musicSociety
                          ? 'aspect-3/2'
                          : 'aspect-4/3'
                    } w-full object-cover`}
                  />
                )}
                <button onClick={() => setOpen(null)} className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center border border-black/10 bg-white text-black dark:border-white/15 dark:bg-black dark:text-white" aria-label="Close"><X className="h-5 w-5" /></button>
              </div>
              <div className="p-6 pb-8 sm:p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson-600 dark:text-neutral-300">{open.kind === 'sport' ? 'Sport' : 'Club'}{open.category ? ` · ${open.category}` : ''}</div>
                <h3 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">{open.name}</h3>
                <p className="mt-4 leading-7 text-muted sm:leading-8">{open.description}</p>
                {open.details && <p className="mt-3 leading-7 text-muted sm:leading-8">{open.details}</p>}
                {open.teacher_in_charge && <div className="mt-5 flex items-center gap-2 text-sm text-navy-900 dark:text-neutral-100"><User className="h-4 w-4 text-muted" /><b>Teacher in charge:</b> {open.teacher_in_charge}</div>}
                {open.kind === 'club' && (
                  <Link
                    to={`/contact?section=clubs&club=${encodeURIComponent(open.name)}#feedback`}
                    className="mt-6 inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-navy-900 transition hover:border-gold-500 hover:bg-paper"
                  >
                    Ask about joining
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </>
    </PageSurface>
  )
}

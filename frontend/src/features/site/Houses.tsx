import PageHero from '../../components/PageHero'
import { Reveal, SectionHeading } from '../../components/Reveal'
import HouseStandings from '../../components/HouseStandings'
import { Skeletons } from '../../components/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { useHouses, useSettings } from '../../lib/hooks'

export default function Houses() {
  const { data: houses } = useHouses()
  const { data: site } = useSettings()
  return (
    <>
      <PageHero
        eyebrow={site?.school.sports_meet_title || 'Inter-House Sports Meet'}
        title="Our Houses"
        lead="Four houses bring every Saranathian together in friendly competition, on the track, the field and the stage."
        image={SCHOOL_PHOTOS.sportsGroundCollege}
        crumbs={[{ to: '/student-life', label: 'Student Life' }]}
        tone="dark"
        wave
      />
      <section className="relative bg-paper pb-24 pt-14 sm:pb-32 sm:pt-20">
        <div className="wrap relative z-10">
          <SectionHeading eyebrow="Live standings" title="House points" lead={site?.school.sports_meet_note} />
          {houses ? <HouseStandings houses={houses} /> : <div className="grid gap-4"><Skeletons n={4} className="h-24" /></div>}
        </div>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-16" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path fill="#fff" d="M0 72c180 42 310-24 488 0s274 62 472 14 306-38 480 2v32H0z" />
        </svg>
      </section>
      <section className="bg-white py-14 sm:py-20">
        <div className="wrap">
          <div className="grid gap-x-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-x-20">
            <SectionHeading eyebrow="Meet the houses" title="Four houses, one Saranath" lead="Each house brings its own colour, spirit and tradition to school life." />
            <div className="border-t border-line">
              {(houses ?? []).slice().sort((a, b) => a.position - b.position).map((h, i) => (
                <Reveal key={h.id} delay={i * 0.06} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-6 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-6 sm:py-8 lg:grid-cols-[7rem_minmax(0,1fr)_minmax(10rem,0.65fr)]">
                  <div className="relative grid h-18 w-18 place-items-center self-start text-white sm:h-24 sm:w-24" style={{ backgroundColor: h.color_hex }}>
                    <span className="font-sans text-4xl font-semibold sm:text-5xl">{h.name.slice(0, 1)}</span>
                    <span className="absolute bottom-1 right-2 text-[0.6rem] font-semibold tabular-nums text-white/75">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">{h.colour_name} house</div>
                    <h3 className="mt-1 font-sans text-3xl font-semibold leading-none text-navy-900 sm:text-4xl">{h.name}</h3>
                    {h.name_si && <div className="mt-1 font-sinhala text-sm text-muted sm:text-base">{h.name_si}</div>}
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:mt-4 sm:text-base sm:leading-7">{h.description}</p>
                  </div>
                  <div className="col-start-2 mt-4 grid gap-3 border-t border-line pt-3 sm:grid-cols-2 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:grid-cols-1 lg:content-center lg:gap-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    {h.motto && (
                      <div>
                        <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">House motto</div>
                        <p className="mt-1 wrap-break-word font-sans text-base italic text-navy-900 sm:text-lg">“{h.motto}”</p>
                      </div>
                    )}
                    {h.symbol && (
                      <div>
                        <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">House symbol</div>
                        <p className="mt-1 wrap-break-word text-sm text-navy-900">{h.symbol}</p>
                      </div>
                    )}
                    {h.captain && (
                      <div>
                        <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-600">House captain</div>
                        <p className="mt-1 wrap-break-word text-sm text-navy-900">{h.captain}</p>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

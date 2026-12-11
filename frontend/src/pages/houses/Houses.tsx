import PageSurface from '../../components/layout/PageSurface'
import PageHero from '../../components/layout/PageHero'
import HouseStandings from '../../components/school/HouseStandings'
import Img from '../../components/ui/Img'
import { Skeletons } from '../../components/content/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { useHouses, useSettings } from '../../lib/hooks'

const SPORT_MOMENTS = [
  {
    title: 'Athletics',
    detail: 'Track and field',
    image: SCHOOL_PHOTOS.athleticsRace,
    alt: 'Students competing in an athletics race',
    fit: 'cover',
  },
  {
    title: 'Cricket',
    detail: 'Team play',
    image: SCHOOL_PHOTOS.cricketTeam,
    alt: 'Saranath College cricket team',
    fit: 'contain',
  },
  {
    title: 'Volleyball',
    detail: 'Team spirit',
    image: SCHOOL_PHOTOS.volleyballTeam,
    alt: 'Saranath College volleyball team',
    fit: 'contain',
  },
] as const

export default function Houses() {
  const { data: houses } = useHouses()
  const { data: site } = useSettings()
  const rankedHouses = (houses ?? []).slice().sort((a, b) => a.position - b.position)

  return (
    <PageSurface>
      <>
        <PageHero
          eyebrow={site?.school.sports_meet_title || 'Inter-House Sports Meet'}
          title="Four houses. One Saranath."
          lead="House life brings every Saranathian together in friendly competition, shared traditions and lasting friendships."
          image={SCHOOL_PHOTOS.sportsGroundCollege}
          crumbs={[{ to: '/student-life', label: 'Student Life' }]}
          tone="dark"
          wave={false}
        />

        <section className="border-b border-line bg-paper py-14 sm:py-20">
          <div className="wrap">
            <div className="mb-8 grid gap-5 border-b border-line pb-7 sm:mb-10 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="eyebrow">Live standings</p>
                <h2 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">House points</h2>
                {site?.school.sports_meet_note && <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">{site.school.sports_meet_note}</p>}
              </div>
              <p className="text-sm text-muted">Competition, participation and house spirit.</p>
            </div>
            {houses ? (
              houses.length > 0
                ? <HouseStandings houses={houses} />
                : <p className="border-y border-line py-10 text-center text-sm text-muted">House standings will be shared here.</p>
            ) : <div className="grid gap-3"><Skeletons n={4} className="h-24" /></div>}
          </div>
        </section>

        <section className="border-b border-line bg-paper py-14 sm:py-20" aria-labelledby="sports-meet-heading">
          <div className="wrap">
            <div className="mb-8 grid gap-4 border-b border-line pb-6 sm:mb-10 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Inter-house sports meet</p>
                <h2 id="sports-meet-heading" className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">A celebration of teamwork.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted">Track and field, cricket and volleyball bring the houses together in friendly competition.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SPORT_MOMENTS.map((sport) => (
                <figure key={sport.title} className="min-w-0 border-b border-line pb-4">
                  <div className="aspect-[4/3] overflow-hidden bg-[#eeece6] dark:bg-neutral-900">
                    <Img src={sport.image} alt={sport.alt} className={`h-full w-full ${sport.fit === 'contain' ? 'object-contain p-2' : 'object-cover'}`} />
                  </div>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-3">
                    <span className="font-sans text-xl font-semibold text-navy-900">{sport.title}</span>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{sport.detail}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20 dark:bg-neutral-950">
          <div className="wrap">
            <div className="mb-8 max-w-2xl border-b border-line pb-7 sm:mb-10">
              <p className="eyebrow">Meet the houses</p>
              <h2 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">Pride in every colour.</h2>
              <p className="mt-3 text-base leading-7 text-muted">Each house brings its own traditions, character and energy to college life.</p>
            </div>
            {houses ? (
              rankedHouses.length ? (
                <div className="grid gap-x-8 md:grid-cols-2">
                  {rankedHouses.map((house, index) => (
                    <article
                      key={house.id}
                      className="grid min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 border-b border-line py-6 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:py-8"
                    >
                      <div
                        className="grid h-18 w-18 place-items-center border-l-4 font-sans text-4xl font-semibold text-navy-900 dark:text-neutral-100 sm:h-22 sm:w-22 sm:text-5xl"
                        style={{
                          borderColor: house.color_hex,
                          backgroundColor: `color-mix(in srgb, ${house.color_hex} 14%, transparent)`,
                        }}
                      >
                        {house.name.slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{String(index + 1).padStart(2, '0')} / {house.colour_name} house</div>
                        <h3 className="mt-1 font-sans text-2xl font-semibold leading-tight text-navy-900 sm:text-3xl">{house.name}</h3>
                        {house.name_si && <p className="mt-1 font-sinhala text-sm text-muted sm:text-base">{house.name_si}</p>}
                        <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">{house.description}</p>
                        {(house.motto || house.symbol || house.captain) && (
                          <dl className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                            {house.motto && <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">House motto</dt><dd className="mt-1 text-sm font-medium text-ink">“{house.motto}”</dd></div>}
                            {house.symbol && <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">House symbol</dt><dd className="mt-1 text-sm font-medium text-ink">{house.symbol}</dd></div>}
                            {house.captain && <div><dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">House captain</dt><dd className="mt-1 text-sm font-medium text-ink">{house.captain}</dd></div>}
                          </dl>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : <p className="border-y border-line py-10 text-center text-sm text-muted">House details will be shared here.</p>
            ) : <div className="grid gap-6 md:grid-cols-2"><Skeletons n={4} className="h-64" /></div>}
          </div>
        </section>
      </>
    </PageSurface>
  )
}

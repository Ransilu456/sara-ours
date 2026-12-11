import PageSurface from '../../components/layout/PageSurface'
import { ArrowRight, BookOpen, CalendarDays, MapPin, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import IntroMotto from '../../components/school/IntroMotto'
import CountUp from '../../components/ui/CountUp'
import HouseStandings from '../../components/school/HouseStandings'
import Img from '../../components/ui/Img'
import { Skeletons } from '../../components/content/Cards'
import { dayMonth } from '../../lib/format'
import { splitEvents, useAcademics, useClubs, useEvents, useHouses, useNews, useSettings } from '../../lib/hooks'
import { SCHOOL_LANDMARKS, SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import type { Club } from '../../lib/types'

const SECTIONS = [
  { to: '/academics', label: 'Academics' },
  { to: '/student-life', label: 'Student life' },
  { to: '/clubs', label: 'Clubs & sport' },
  { to: '/houses', label: 'Houses' },
  { to: '/news', label: 'College news' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Our story' },
]

const COMMUNITY_FALLBACK: Pick<Club, 'id' | 'name' | 'description' | 'image' | 'category'>[] = [
  { id: -1, name: 'Athletics', description: 'Build confidence, discipline and team spirit on the field.', image: SCHOOL_PHOTOS.athleticsRace, category: 'Sport' },
  { id: -2, name: 'Cricket', description: 'Learn the game together and play with pride.', image: SCHOOL_PHOTOS.cricketTeam, category: 'Teamwork' },
  { id: -3, name: 'Arts & culture', description: 'Find your voice through music, dance and performance.', image: SCHOOL_PHOTOS.danceSociety, category: 'Creativity' },
]

const FALLBACK_STATS = [
  { value: '1882', suffix: '', label: 'Founded' },
  { value: '30', suffix: '', label: 'First students' },
  { value: '500', suffix: '+', label: 'Growing together' },
  { value: '4', suffix: '', label: 'Student houses' },
]

type EditorialStory = { label: string; title: string; summary: string; to: string }

export default function Home({ showIntro = false }: { showIntro?: boolean }) {
  const { data: site } = useSettings()
  const { data: academics } = useAcademics()
  const { data: clubs } = useClubs()
  const { data: events } = useEvents()
  const { data: houses } = useHouses()
  const { data: news } = useNews()
  const school = site?.school
  const principal = site?.principal
  const stats = school?.stats?.length ? school.stats.slice(0, 4) : FALLBACK_STATS
  const upcoming = splitEvents(events).upcoming.slice(0, 3)
  const activities = clubs?.filter((club) => club.kind === 'sport').slice(0, 3)
  const communityCards = activities?.length ? activities : COMMUNITY_FALLBACK
  const featuredNews = news?.[0]
  const firstLevel = academics?.levels[0]
  const firstStream = academics?.streams[0]

  const sideStories: EditorialStory[] = [
    ...upcoming.slice(0, 1).map((event) => ({
      label: event.category || 'School event',
      title: event.title,
      summary: event.time || event.venue || 'On the school calendar',
      to: `/events/${event.slug}`,
    })),
    ...(firstLevel
      ? [{
          label: 'Academics',
          title: firstLevel.name,
          summary: firstLevel.description,
          to: '/academics',
        }]
      : []),
    ...(firstStream
      ? [{
          label: firstStream.category || 'Study pathways',
          title: firstStream.name,
          summary: firstStream.description,
          to: '/academics',
        }]
      : []),
    ...(principal?.message
      ? [{
          label: 'From the principal',
          title: principal.name,
          summary: principal.quote || principal.message,
          to: '/about#principal',
        }]
      : []),
  ].slice(0, 4)

  const latestNews = (news ?? []).slice(featuredNews ? 1 : 0, featuredNews ? 4 : 3)
  const dateLabel = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <PageSurface>
      <>
      <header className="wrap pt-20 sm:pt-24">
        <div className="flex items-center justify-between border-y border-line py-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy-800 dark:text-neutral-200">
          <span>{dateLabel}</span>
          <span className="hidden sm:inline">{school?.location || 'Kuliyapitiya'} · Since {school?.founded || 1882}</span>
          <span className="sm:hidden">Since {school?.founded || 1882}</span>
        </div>
        <div className="border-b border-line py-5 text-center sm:py-7">
          <p className="font-sinhala text-sm text-navy-800 sm:text-base">{school?.motto_si || 'පඤ්ඤා නරානං රතනං'}</p>
          <h1 className="mt-1 font-sans text-5xl font-semibold leading-none tracking-[-0.035em] text-navy-950 sm:text-7xl">
            {school?.name || 'Saranath College'}
          </h1>
          <p className="mt-2 font-sans text-lg italic text-muted sm:text-xl">
            {school?.tagline || 'A proud legacy of learning, unity and excellence since 1882.'}
          </p>
        </div>
        <nav className="no-scrollbar flex overflow-x-auto border-b border-line" aria-label="Explore college sections">
          {SECTIONS.map((section) => (
            <Link
              key={section.to}
              to={section.to}
              className="shrink-0 border-r border-line px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-navy-900 transition hover:bg-paper hover:text-crimson-600 first:pl-0 last:border-r-0 sm:flex-1 sm:px-2 sm:text-center"
            >
              {section.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="wrap">
        <section className="grid gap-6 border-b border-line py-7 sm:gap-8 sm:py-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-800 dark:text-neutral-200">
              {school?.location || 'Kuliyapitiya'} · Since {school?.founded || 1882}
            </p>
            <h2 className="mt-3 font-sans text-5xl font-semibold leading-[0.98] tracking-tight text-navy-950 sm:text-6xl">
              A legacy of learning. A future of possibility.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {school?.intro_statement || 'A proud community shaped by learning, character and a shared belief in every student’s potential.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/about" className="inline-flex min-h-11 items-center gap-2 border-b-2 border-gold-500 text-sm font-semibold text-navy-900 hover:text-crimson-600">
                Discover our college <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/academics" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
                Explore academics <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <figure className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-navy-900 sm:aspect-[16/10]">
              <Img
                src={SCHOOL_PHOTOS.heroSunset}
                alt="Saranath College campus at sunset"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">
              {school?.name || 'Saranath College'} · {school?.location || 'Kuliyapitiya'}
            </figcaption>
          </figure>
        </section>

        <section className="grid gap-8 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-8">
          <article className="min-w-0 lg:col-span-8">
            {featuredNews ? (
              <Link to={`/news/${featuredNews.slug}`} className="group block">
                <div className={`overflow-hidden ${featuredNews.image_fit === 'contain' ? 'aspect-[4/3] bg-white p-3 sm:p-5' : 'aspect-[16/9] bg-navy-900'}`}>
                  <Img
                    src={featuredNews.image}
                    alt={featuredNews.image_alt}
                    loading="eager"
                    className={`h-full w-full transition-opacity duration-300 group-hover:opacity-95 ${featuredNews.image_fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                  />
                </div>
                <div className="pt-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">{featuredNews.category}</p>
                  <h2 className="mt-2 max-w-4xl font-sans text-4xl font-semibold leading-[1.02] tracking-tight text-navy-950 decoration-crimson-600 decoration-2 underline-offset-4 group-hover:underline sm:text-5xl">
                    {featuredNews.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{featuredNews.excerpt}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                    Read the story <ArrowRight className="h-4 w-4 text-crimson-600 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ) : news ? (
              <p className="py-6 text-sm leading-6 text-muted">Explore the college’s news and stories.</p>
            ) : (
              <Skeletons n={1} className="aspect-[16/10] rounded-none" />
            )}
          </article>

          <aside className="border-t border-line lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7" aria-label="More from Saranath">
            <div className="flex items-center justify-between border-b border-line py-3">
              <h2 className="font-sans text-2xl font-semibold text-navy-950">More from Saranath</h2>
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-crimson-600">Latest</span>
            </div>
            {sideStories.length ? (
              <div className="divide-y divide-line">
                {sideStories.map((story) => (
                  <Link key={`${story.to}-${story.title}`} to={story.to} className="group block py-4">
                    <span className="text-sm font-semibold uppercase tracking-[0.15em] text-crimson-600">{story.label}</span>
                    <h3 className="mt-1 font-sans text-2xl font-medium leading-tight text-navy-950 decoration-crimson-600 decoration-2 underline-offset-3 group-hover:underline">
                      {story.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{story.summary}</p>
                  </Link>
                ))}
              </div>
            ) : news ? (
              <p className="py-5 text-sm leading-6 text-muted">Explore the college’s learning, student life and history.</p>
            ) : (
              <Skeletons n={3} className="my-4 h-20 rounded-none" />
            )}
            <Link to="/news" className="inline-flex min-h-11 items-center gap-2 border-t border-line text-sm font-semibold text-navy-900 hover:text-crimson-600">
              All college news <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </section>

        <section className="border-b border-line py-7 sm:py-9" aria-label="Saranath College at a glance">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={`${stat.label}-${index}`} className="border-r border-line px-3 py-3 text-center last:border-r-0 sm:px-5">
                <div className="font-sans text-4xl font-semibold leading-none text-navy-950 sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-line py-12 sm:py-16">
          <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">Academics</p>
              <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">Find your path. Build your future.</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                From a strong foundation to specialist study, our learning pathways help every student discover what they can become.
              </p>
            </div>
            <Link to="/academics" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
              Explore academics <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[firstLevel, firstStream].map((item, index) => {
              const fallback = index === 0
                ? { name: 'Strong foundations', category: 'Grades 6–11', description: 'Curiosity, confidence and a love of learning begin here.', image: SCHOOL_PHOTOS.scienceSection }
                : { name: 'Explore your interests', category: 'Advanced study', description: 'Discover focused pathways and the possibilities they open.', image: SCHOOL_PHOTOS.facultyOfTech }
              const story = item || fallback
              return (
                <Link key={story.name} to="/academics" className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                    <Img src={story.image || fallback.image} alt={story.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                  </div>
                  <div className="border-b border-line py-4">
                    <span className="text-sm font-semibold uppercase tracking-[0.15em] text-crimson-600">{('grade_range' in story ? story.grade_range : undefined) || ('category' in story ? story.category : undefined)}</span>
                    <h3 className="mt-2 font-sans text-3xl font-semibold leading-tight text-navy-950 decoration-crimson-600 decoration-2 underline-offset-3 group-hover:underline">{story.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{story.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="border-b border-line py-12 sm:py-16">
          <div className="mb-7 max-w-2xl sm:mb-9">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">Student life</p>
            <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">A community to belong to.</h2>
            <p className="mt-3 text-base leading-7 text-muted">Sport, creativity and house spirit bring Saranathians together. There’s room for every student to take part and thrive.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {communityCards.map((club) => (
              <Link key={club.id} to="/clubs" className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                  <Img src={club.image} alt={club.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="border-b border-line py-4">
                  <span className="text-sm font-semibold uppercase tracking-[0.15em] text-crimson-600">{club.category}</span>
                  <h3 className="mt-1 font-sans text-2xl font-semibold text-navy-950 decoration-crimson-600 decoration-2 underline-offset-3 group-hover:underline">{club.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{club.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/student-life" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
            Explore student life <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {principal?.message && (
          <section className="grid gap-8 border-b border-line bg-paper py-10 sm:gap-12 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="relative mx-auto w-full max-w-sm">
              <div className="aspect-[4/5] overflow-hidden bg-navy-900">
                {principal.photo
                  ? <Img src={principal.photo} alt={principal.name} className="h-full w-full object-cover object-top" />
                  : <div className="grid h-full place-items-center"><img src={school?.logo} alt="" className="h-32 w-32 object-contain" /></div>}
              </div>
              <div className="mt-3 border-t border-line pt-3">
                <p className="font-sans text-xl font-semibold text-navy-950">{principal.name}</p>
                <p className="text-sm font-semibold uppercase tracking-[0.13em] text-muted">{principal.title}</p>
              </div>
            </div>
            <article className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">A message from our principal</p>
              <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">Every student deserves the chance to shine.</h2>
              {principal.quote && <blockquote className="mt-5 border-l-2 border-gold-500 pl-5 font-sans text-2xl italic leading-snug text-navy-900 sm:text-3xl">“{principal.quote}”</blockquote>}
              <p className="mt-5 line-clamp-5 text-base leading-7 text-muted">{principal.message}</p>
              <Link to="/about#principal" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
                Read the principal’s message <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </section>
        )}

        <section className="grid gap-8 border-b border-line py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">{school?.sports_meet_title || 'Inter-house sports'}</p>
            <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">One college. Four houses. Endless spirit.</h2>
            <div className="relative mt-5 aspect-[16/9] overflow-hidden bg-navy-900">
              <Img src={SCHOOL_PHOTOS.athleticsRace} alt="Students competing in an athletics race" className="h-full w-full object-cover" />
            </div>
            <div className="border-b border-line py-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-crimson-600">Compete · Connect · Celebrate</p>
              <p className="mt-1 font-sans text-3xl font-semibold text-navy-950">Proud to be Saranathian.</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:self-end">
            {houses ? (
              <div className="border-y border-line bg-white py-2">
                <HouseStandings houses={houses} compact />
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2"><Skeletons n={4} className="h-24 rounded-none" /></div>
            )}
            <Link to="/houses" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
              Meet the houses <Trophy className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="border-b border-line py-12 sm:py-16">
          <div className="mb-7 grid gap-5 border-b border-line pb-6 sm:mb-9 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-800 dark:text-neutral-200">Life at school</p>
              <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">Moments at Saranath.</h2>
              <p className="mt-3 text-base leading-7 text-muted">Explore the halls, academic wings, playing fields and shaded courtyards where our community learns and grows each day.</p>
            </div>
            <Link to="/gallery" className="inline-flex min-h-11 items-center gap-2 border-b border-navy-900 pb-1 text-sm font-semibold text-navy-900 transition hover:gap-3 dark:border-neutral-300 dark:text-neutral-100">
              Explore the gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-12">
            {SCHOOL_LANDMARKS.slice(0, 3).map((landmark, index) => (
              <Link
                key={landmark.id}
                to="/gallery"
                className={`group relative isolate block min-w-0 overflow-hidden bg-neutral-900 ${
                  index === 0
                    ? 'aspect-[4/3] sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:aspect-auto'
                    : 'aspect-[4/3] lg:col-span-5 lg:aspect-auto'
                }`}
              >
                <Img src={landmark.image} alt={landmark.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">{landmark.subtitle}</p>
                  <h3 className="mt-1 font-sans text-2xl font-semibold leading-tight sm:text-3xl">{landmark.title}</h3>
                  <p className="mt-2 hidden max-w-xl text-sm leading-6 text-white/85 sm:block">{landmark.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-line pb-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">From the school community</p>
                <h2 className="mt-2 font-sans text-4xl font-semibold text-navy-950 sm:text-5xl">The latest from Saranath.</h2>
              </div>
              <Link to="/news" className="hidden min-h-10 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600 sm:inline-flex">
                All news <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {latestNews.length ? (
              <div className="divide-y divide-line">
                {latestNews.map((story) => (
                  <Link key={story.slug} to={`/news/${story.slug}`} className="group grid gap-4 py-4 sm:grid-cols-[150px_1fr]">
                    <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                      <Img src={story.image} alt={story.image_alt} className={`h-full w-full ${story.image_fit === 'contain' ? 'object-contain' : 'object-cover'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-crimson-600">{story.category}</p>
                      <h3 className="mt-1 font-sans text-2xl font-semibold leading-tight text-navy-950 decoration-crimson-600 decoration-2 underline-offset-3 group-hover:underline">{story.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{story.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : news ? (
              <p className="py-5 text-sm leading-6 text-muted">Visit the news page for stories and announcements from the college.</p>
            ) : (
              <Skeletons n={2} className="my-4 h-24 rounded-none" />
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">Dates for your diary</p>
                <h2 className="mt-2 font-sans text-3xl font-semibold text-navy-950">Upcoming events</h2>
              </div>
              <CalendarDays className="h-5 w-5 text-navy-800" />
            </div>
            {events ? (
              upcoming.length ? (
                <div className="divide-y divide-line">
                  {upcoming.map((event) => {
                    const date = dayMonth(event.date)
                    return (
                      <Link key={event.id} to={`/events/${event.slug}`} className="group grid grid-cols-[52px_1fr_auto] items-center gap-3 py-4">
                        <span className="text-center">
                          <span className="block font-sans text-3xl font-semibold leading-none text-crimson-600">{date.day}</span>
                          <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.1em] text-muted">{date.month}</span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold uppercase tracking-[0.13em] text-muted">{event.category}</span>
                          <span className="mt-1 block font-sans text-xl font-semibold leading-tight text-navy-950 group-hover:underline">{event.title}</span>
                          <span className="mt-1 block truncate text-sm text-muted">{event.time || event.venue || 'School event'}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-crimson-600" />
                      </Link>
                    )
                  })}
                </div>
              ) : (
                <p className="py-5 text-sm leading-6 text-muted">There are no upcoming events at the moment. Visit the calendar for recent school activities.</p>
              )
            ) : (
              <Skeletons n={2} className="my-4 h-20 rounded-none" />
            )}
            <Link to="/events" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600">
              View the school calendar <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </section>

        <section className="border-t border-line bg-paper py-10 sm:py-14">
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-crimson-600">Your story starts here</p>
              <h2 className="mt-2 max-w-3xl font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">Come discover what makes Saranath feel like home.</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                {school?.intro_statement || 'A proud community shaped by learning, character and a shared belief in every student’s potential.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 border-b-2 border-gold-500 px-1 text-sm font-semibold text-navy-900 hover:text-crimson-600">
                Get in touch <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex min-h-11 items-center gap-2 border-b border-line px-1 text-sm font-semibold text-navy-900 hover:border-navy-900">
                Our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-crimson-600" />{school?.location || 'Kuliyapitiya'}, Sri Lanka</span>
            <Link to="/academics" className="inline-flex items-center gap-2 hover:text-navy-900"><BookOpen className="h-4 w-4" />Academic pathways</Link>
            <Link to="/student-life" className="inline-flex items-center gap-2 hover:text-navy-900"><Users className="h-4 w-4" />Student life</Link>
          </div>
        </section>
      </div>

      {showIntro && (
        <IntroMotto
          motto={school?.motto_si || 'පඤ්ඤා නරානං රතනං'}
          logo={school?.logo || '/assets/branding/saranath-crest-transparent.webp'}
        />
      )}
      </>
    </PageSurface>
  )
}

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Play, ShieldCheck, Star, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { splitEvents, useAcademics, useClubs, useEvents, useNews, useSettings } from '../../lib/hooks'
import { SCHOOL_LANDMARKS, SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import Img from '../../components/ui/Img'
import { dayMonth } from '../../lib/format'
import type { News, SchoolEvent } from '../../lib/types'
import IntroMotto from '../../components/school/IntroMotto'
import { FEATURED_EVENTS } from '../../lib/eventHighlights'

const COMMUNITY_LINKS = [
  { title: 'Academics', description: 'Find your path. Build your future.', image: SCHOOL_PHOTOS.scienceSection, href: '/academics', Icon: BookOpen },
  { title: 'Student life', description: 'Make memories, friendships and discoveries.', image: SCHOOL_PHOTOS.athleticsRace, href: '/student-life', Icon: Star },
  { title: 'Houses & sport', description: 'Four houses. One Saranathian spirit.', image: SCHOOL_PHOTOS.cricketTeam, href: '/houses', Icon: Trophy },
]

function PreviewNews({ dark, featured, latest }: { dark: boolean; featured?: News; latest: News[] }) {
  return (
    <section id="updates" className={`border-y py-16 sm:py-20 ${dark ? 'border-white/10 bg-[#0b0b0b]' : 'border-[var(--preview-border)] bg-[var(--preview-bg-soft)]'}`}>
      <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
        <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--preview-faint)]">Saranath today</p>
            <h2 className="mt-3 font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">News from our community.</h2>
          </div>
          <Link to="/news" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-muted)] transition hover:text-[var(--preview-foreground)]">
            All news and announcements <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:gap-10">
          {featured ? (
            <article className="group">
              <Link to={`/news/${featured.slug}`} className="block">
                <div className={`aspect-[16/9] overflow-hidden ${dark ? 'bg-[#161616]' : 'bg-[#dedbd5]'}`}>
                  {featured.image && <Img src={featured.image} alt={featured.image_alt || featured.title} className={`h-full w-full transition duration-500 group-hover:scale-[1.02] ${featured.image_fit === 'contain' ? 'object-contain' : 'object-cover'}`} />}
                </div>
                <div className={`border-b py-5 ${dark ? 'border-white/15' : 'border-[var(--preview-border)]'}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--preview-faint)]">{featured.category} <span className="mx-2">/</span> {featured.date}</p>
                  <h3 className="mt-3 max-w-3xl font-sans text-3xl font-medium leading-tight text-[var(--preview-foreground)] transition group-hover:underline sm:text-4xl">{featured.title}</h3>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--preview-muted)]">{featured.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--preview-foreground)]">Read the story <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </div>
              </Link>
            </article>
          ) : (
            <div className={`flex min-h-64 flex-col justify-center border-y py-8 ${dark ? 'border-white/15' : 'border-[var(--preview-border)]'}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--preview-faint)]">Stories and announcements</p>
              <h3 className="mt-3 font-sans text-3xl font-medium text-[var(--preview-foreground)]">A community always moving forward.</h3>
              <p className="mt-3 max-w-xl text-base leading-7 text-[var(--preview-muted)]">Catch up on the latest news, achievements and moments from Saranath College.</p>
              <Link to="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-foreground)]">Visit college news <ArrowRight className="h-4 w-4" /></Link>
            </div>
          )}
          <aside className={`divide-y border-t ${dark ? 'divide-white/10 border-white/15' : 'divide-[var(--preview-border)] border-[var(--preview-border)]'}`} aria-label="More school news">
            {latest.length ? latest.map((story) => (
              <Link key={story.id} to={`/news/${story.slug}`} className="group block py-5 first:pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--preview-faint)]">{story.category} <span className="mx-2">/</span> {story.date}</p>
                <h3 className="mt-2 font-sans text-xl font-medium leading-snug text-[var(--preview-foreground)] group-hover:underline">{story.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--preview-muted)]">{story.excerpt}</p>
              </Link>
            )) : <Link to="/news" className="block py-6 text-sm leading-6 text-[var(--preview-muted)] hover:text-[var(--preview-foreground)]">Explore the latest college stories and announcements.</Link>}
          </aside>
        </div>
      </div>
    </section>
  )
}

function PreviewEvents({ dark, events }: { dark: boolean; events: SchoolEvent[] }) {
  return (
    <section id="events" className={`py-16 sm:py-20 ${dark ? 'bg-black' : 'bg-[var(--preview-bg)]'}`}>
      <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--preview-faint)]">What is coming up</p>
            <h2 className="mt-3 font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">Upcoming events.</h2>
          </div>
          <Link to="/events" className="hidden min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-muted)] transition hover:text-[var(--preview-foreground)] sm:inline-flex">View calendar <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {events.length ? (
          <div className={`grid border-y ${dark ? 'divide-white/10 border-white/15' : 'divide-[var(--preview-border)] border-[var(--preview-border)]'} sm:grid-cols-2 sm:divide-x lg:grid-cols-3`}>
            {events.map((event) => {
              const date = dayMonth(event.date)
              return (
                <Link key={event.id} to={`/events/${event.slug}`} className="group flex min-h-36 gap-5 border-b py-6 transition sm:border-b-0 sm:px-5 sm:first:pl-0 lg:py-7">
                  <div className="w-14 shrink-0 text-center">
                    <span className="block font-sans text-3xl font-medium leading-none text-[var(--preview-foreground)]">{date.day}</span>
                    <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.15em] text-[var(--preview-faint)]">{date.month}</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--preview-faint)]">{event.category || 'College event'}</p>
                    <h3 className="mt-2 font-sans text-xl font-medium leading-snug text-[var(--preview-foreground)] group-hover:underline">{event.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--preview-muted)]">{event.venue || event.excerpt}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="grid gap-5 border-t border-[var(--preview-border)] pt-5 md:grid-cols-2">
            {FEATURED_EVENTS.map((event) => (
              <Link key={event.title} to="/events" className={`group grid min-w-0 grid-cols-[7rem_minmax(0,1fr)] overflow-hidden border transition sm:grid-cols-[10rem_minmax(0,1fr)] ${dark ? 'border-white/15 bg-white/[0.03]' : 'border-[var(--preview-border)] bg-white'}`}>
                <div className="aspect-square overflow-hidden">
                  <Img src={event.image} alt={event.imageAlt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="min-w-0 p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--preview-faint)]">{event.category} <span className="mx-1">/</span> Dates to follow</p>
                  <h3 className="mt-2 font-sans text-lg font-medium leading-snug text-[var(--preview-foreground)] group-hover:underline sm:text-xl">{event.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--preview-muted)]">{event.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default function HomePreview() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('public-site-theme') === 'light' ? 'light' : 'dark',
  )
  const { data: site } = useSettings()
  const { data: academics } = useAcademics()
  const { data: clubs } = useClubs()
  const { data: news } = useNews()
  const { data: events } = useEvents()
  const reduceMotion = useReducedMotion()
  const school = site?.school
  const principal = site?.principal
  const firstLevel = academics?.levels[0]
  const firstStream = academics?.streams[0]
  const featuredNews = news?.[0]
  const latestNews = news?.slice(featuredNews ? 1 : 0, featuredNews ? 4 : 3) ?? []
  const upcomingEvents = splitEvents(events).upcoming.slice(0, 3)
  const dark = theme === 'dark'

  const entrance = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] as const },
  })

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('home-preview-theme-change', { detail: theme }))
  }, [theme])

  useEffect(() => {
    const handleToggle = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')
    window.addEventListener('home-preview-theme-toggle', handleToggle)
    return () => window.removeEventListener('home-preview-theme-toggle', handleToggle)
  }, [])

  const themeStyle = {
    '--preview-bg': dark ? '#000000' : '#f5f4f1',
    '--preview-bg-soft': dark ? '#0d0d0d' : '#eeede9',
    '--preview-card': dark ? 'rgba(255,255,255,.03)' : '#ffffff',
    '--preview-foreground': dark ? '#ffffff' : '#171717',
    '--preview-muted': dark ? 'rgba(255,255,255,.65)' : '#55534f',
    '--preview-faint': dark ? 'rgba(255,255,255,.5)' : '#6b6862',
    '--preview-border': dark ? 'rgba(255,255,255,.12)' : '#d8d6d1',
  } as CSSProperties

  const groups = [
    { ...COMMUNITY_LINKS[0], image: firstStream?.image || firstLevel?.image || COMMUNITY_LINKS[0].image },
    { ...COMMUNITY_LINKS[1], image: clubs?.find((club) => club.kind === 'club')?.image || COMMUNITY_LINKS[1].image },
    { ...COMMUNITY_LINKS[2], image: clubs?.find((club) => club.kind === 'sport')?.image || COMMUNITY_LINKS[2].image },
  ]

  return (
    <div style={themeStyle} className="overflow-hidden bg-[var(--preview-bg)] text-[var(--preview-foreground)] transition-colors duration-300">
      <IntroMotto
        motto={school?.motto_si || 'පඤ්ඤා නරානං රතනං'}
        logo={school?.logo || '/assets/branding/saranath-crest-transparent.webp'}
      />
      <section id="dark-home" className={`relative overflow-hidden pt-20 ${dark ? 'flex min-h-[92svh] flex-col bg-black sm:min-h-screen' : 'bg-[var(--preview-bg)]'}`}>
        {dark ? (
          <>
            <Img
              src={SCHOOL_PHOTOS.heroSunset}
              alt="Saranath College campus at sunset"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover opacity-65"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/45 via-black/10 to-black/85" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/45 via-black/10 to-transparent" />
          </>
        ) : null}

        <div className={`relative z-10 mx-auto w-full max-w-[1120px] px-6 sm:px-8 ${
          dark
            ? 'flex flex-1 flex-col justify-center pb-16 pt-16 sm:pb-24 lg:pt-20'
            : 'grid gap-8 py-12 sm:py-16 md:grid-cols-2 md:items-center lg:gap-16 lg:py-20'
        }`}>
          <div>
            <motion.p {...entrance(0)} className={`text-sm font-medium uppercase tracking-[0.2em] ${dark ? 'text-white/75' : 'text-[var(--preview-faint)]'}`}>
              {school?.location || 'Kuliyapitiya'} <span className={`mx-2 ${dark ? 'text-white/40' : 'text-black/35'}`}>/</span> Established {school?.founded || 1882}
            </motion.p>
            <motion.h1 {...entrance(0.12)} className={`mt-6 max-w-4xl font-sans text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl ${dark ? 'text-white' : 'text-[var(--preview-foreground)]'}`}>
              A legacy built<br className="hidden sm:block" /> on learning.
            </motion.h1>
            <motion.p {...entrance(0.24)} className={`mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8 ${dark ? 'text-white/75' : 'text-[var(--preview-muted)]'}`}>
              {school?.intro_statement || 'A proud community shaped by learning, character and a shared belief in every student’s potential.'}
            </motion.p>
            <motion.div {...entrance(0.36)} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                to="/academics"
                className={`inline-flex min-h-12 items-center gap-3 border px-5 text-sm font-medium transition-colors duration-300 ${
                  dark
                    ? 'border-white/80 text-white hover:bg-white hover:text-black'
                    : 'border-black/70 text-black hover:bg-black hover:text-white'
                }`}
              >
                Explore academics <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium transition ${dark ? 'text-white/80 hover:text-white' : 'text-black/70 hover:text-black'}`}>
                Discover our story <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {!dark && (
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-[#e6e3dd]">
                <Img src={SCHOOL_PHOTOS.heroSunset} alt="Saranath College campus at sunset" loading="eager" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-[var(--preview-faint)]">{school?.name || 'Saranath College'} · {school?.location || 'Kuliyapitiya'}</figcaption>
            </figure>
          )}

          <motion.div {...entrance(0.5)} className={`relative z-10 mx-auto flex w-full items-center justify-between py-5 text-sm ${
            dark ? 'max-w-[1120px] border-t border-white/20 px-6 text-white/65 sm:px-8' : 'border-t border-[var(--preview-border)] md:col-span-2 md:mt-4'
          }`}>
            <span className={`font-sinhala text-base ${dark ? 'text-white/80' : 'text-[var(--preview-faint)]'}`}>{school?.motto_si || 'පඤ්ඤා නරානං රතනං'}</span>
            <a href="#discover" aria-label="Scroll to discover Saranath College" className={`grid h-11 w-11 place-items-center border transition ${
              dark ? 'border-white/30 hover:bg-white hover:text-black' : 'border-black/30 hover:bg-black hover:text-white'
            }`}>
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {principal?.message && (
        <section id="principal" className={`py-16 sm:py-20 ${dark ? 'bg-[#0d0d0d]' : 'bg-[var(--preview-bg-soft)]'}`}>
          <div className="mx-auto grid w-full max-w-[1120px] gap-8 border-b px-6 pb-12 sm:px-8 sm:pb-16 md:grid-cols-[0.7fr_1.3fr] md:items-center md:gap-14" style={{ borderColor: 'var(--preview-border)' }}>
            <div className="mx-auto w-full max-w-xs md:mx-0">
              <div className={`aspect-[4/5] overflow-hidden ${dark ? 'bg-[#191919]' : 'bg-[#dedbd5]'}`}>
                {principal.photo
                  ? <Img src={principal.photo} alt={principal.name} className="h-full w-full object-cover object-top" />
                  : <div className="grid h-full place-items-center"><img src={school?.logo} alt="" className="h-28 w-28 object-contain" /></div>}
              </div>
              <p className="mt-3 font-medium text-[var(--preview-foreground)]">{principal.name}</p>
              <p className="mt-1 text-sm text-[var(--preview-muted)]">{principal.title}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--preview-faint)]">A word from the principal</p>
              <h2 className="mt-4 font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">A future of possibility.</h2>
              {principal.quote && <blockquote className="mt-5 max-w-2xl font-sans text-xl leading-relaxed text-[var(--preview-muted)] sm:text-2xl">“{principal.quote}”</blockquote>}
              <Link to="/about#principal" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-foreground)] hover:underline">
                Read the full message <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section id="discover" className={`border-t py-20 sm:py-28 ${dark ? 'border-white/10 bg-black' : 'border-[var(--preview-border)] bg-[var(--preview-bg)]'}`}>
        <div className="mx-auto grid w-full max-w-[1120px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-20">
          <motion.div {...entrance()}>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--preview-faint)]">A school with a story</p>
            <h2 className="mt-5 max-w-xl font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">
              Wisdom is the true jewel.
            </h2>
          </motion.div>
          <motion.div {...entrance(0.12)}>
            <p className="text-base leading-8 text-[var(--preview-muted)] sm:text-lg">
              {principal?.quote || school?.tagline || 'A proud legacy of learning, unity and excellence since 1882.'}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--preview-border)] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-sans text-4xl font-medium text-[var(--preview-foreground)] sm:text-5xl">{school?.founded || 1882}</p>
                <p className="mt-2 text-sm text-[var(--preview-faint)]">A tradition of learning</p>
              </div>
              <div>
                <p className="font-sans text-4xl font-medium text-[var(--preview-foreground)] sm:text-5xl">{school?.stats?.find((stat) => stat.label.toLowerCase().includes('student'))?.value || '30'}</p>
                <p className="mt-2 text-sm text-[var(--preview-faint)]">Students at the beginning</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-sans text-4xl font-medium text-[var(--preview-foreground)] sm:text-5xl">{school?.location || 'Kuliyapitiya'}</p>
                <p className="mt-2 text-sm text-[var(--preview-faint)]">North Western Province</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="community" className={`py-16 sm:py-20 ${dark ? 'bg-[#0d0d0d]' : 'bg-[var(--preview-bg-soft)]'}`}>
        <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
          <div className="mb-10 grid gap-5 border-b pb-7 sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10" style={{ borderColor: 'var(--preview-border)' }}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--preview-faint)]">Learning beyond the classroom</p>
              <h2 className="mt-3 max-w-3xl font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">An education shaped by curiosity and community.</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[var(--preview-muted)] sm:justify-self-end">
              Find a path to follow, a team to join and a place to grow at Saranath.
            </p>
          </div>
          <div className="space-y-12 sm:space-y-16">
            {groups.map(({ title, description, image, href, Icon }, index) => (
              <motion.article
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : index * 0.08 }}
                className={`grid gap-6 md:grid-cols-2 md:items-center md:gap-10 lg:gap-16 ${index % 2 ? 'md:[&>a]:order-2' : ''}`}
              >
                <Link to={href} className="group block">
                  <div className={`aspect-[16/10] overflow-hidden ${dark ? 'bg-[#171717]' : 'bg-[#dedbd5]'}`}>
                    <Img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
                  </div>
                </Link>
                <div className={index % 2 ? 'md:order-1' : ''}>
                  <div className={`flex items-center gap-3 border-b pb-3 ${dark ? 'border-white/15' : 'border-[var(--preview-border)]'}`}>
                    <Icon className="h-4 w-4 text-[var(--preview-faint)]" />
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--preview-faint)]">0{index + 1} <span className="mx-2">/</span> {title}</p>
                  </div>
                  <h3 className="mt-5 font-sans text-3xl font-medium leading-tight tracking-[-0.03em] text-[var(--preview-foreground)] sm:text-4xl">
                    {index === 0 ? 'Find your path. Build your future.' : index === 1 ? 'Make room for new interests and friendships.' : 'Grow through teamwork and shared pride.'}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-7 text-[var(--preview-muted)]">{description}</p>
                  <Link to={href} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-foreground)] transition hover:gap-3">
                    Explore {title.toLowerCase()} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="campus" className={`py-20 sm:py-28 ${dark ? 'bg-black' : 'bg-[var(--preview-bg)]'}`}>
        <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
          <div className="mb-9 grid gap-5 border-b pb-7 sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10" style={{ borderColor: 'var(--preview-border)' }}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--preview-faint)]">A glimpse of school life</p>
              <h2 className="mt-3 font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">Moments at Saranath.</h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-[var(--preview-muted)]">Places, people and everyday moments that make our college feel like home.</p>
            </div>
            <Link to="/gallery" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--preview-muted)] transition hover:text-[var(--preview-foreground)]">
              Explore the gallery <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:auto-rows-[190px] lg:grid-cols-12 lg:gap-4">
            {SCHOOL_LANDMARKS.slice(0, 5).map((landmark, index) => (
              <Link
                key={landmark.id}
                to="/gallery"
                className={`group relative block min-h-56 overflow-hidden bg-[#141414] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-0 ${
                  index === 0
                    ? 'lg:col-span-7 lg:row-span-2'
                    : index === 1 || index === 2
                      ? 'lg:col-span-5'
                      : 'lg:col-span-6'
                }`}
                aria-label={`View ${landmark.title} in the gallery`}
              >
                <Img src={landmark.image} alt={landmark.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/75">{landmark.subtitle}</p>
                  <h3 className="mt-2 font-sans text-xl font-semibold text-white sm:text-2xl">{landmark.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Explore Saranath College"
        className={`border-y py-10 sm:py-14 ${dark ? 'border-white/10 bg-[#080808]' : 'border-[var(--preview-border)] bg-[var(--preview-bg-soft)]'}`}
      >
        <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
          <a
            href={school?.youtube || 'https://www.youtube.com/@SaranathCollegeKuliyapitiya'}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch Saranath College videos on YouTube"
            className="group relative block aspect-[4/3] overflow-hidden bg-[#121212] sm:aspect-[16/7] focus-visible:outline-white"
          >
            <Img
              src={SCHOOL_PHOTOS.groundsStudents}
              alt="Students walking across the Saranath College grounds"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-65 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-75"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/70 via-black/25 to-black/20" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/25" />
            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-10 lg:p-14">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/75 sm:text-sm">
                Saranath College <span className="mx-2 text-white/45">/</span> Kuliyapitiya
              </p>
              <div className="flex items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">A closer look at campus life</p>
                  <h2 className="mt-3 font-sans text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                    Discover life at Saranath.
                  </h2>
                  <p className="mt-3 hidden max-w-xl text-base leading-7 text-white/75 sm:block">
                    Step inside the classrooms, friendships and traditions that make our college home.
                  </p>
                </div>
                <span className="mb-1 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/70 bg-black/20 text-white backdrop-blur-sm transition duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-black sm:h-[72px] sm:w-[72px]">
                  <Play className="ml-1 h-5 w-5 sm:h-6 sm:w-6" />
                </span>
              </div>
            </div>
            <span className="absolute right-6 top-1/2 hidden -translate-y-1/2 text-xs font-medium uppercase tracking-[0.2em] text-white/70 [writing-mode:vertical-rl] lg:block">
              Watch our film
            </span>
          </a>
        </div>
      </section>

      <section id="values" className={`border-y py-16 sm:py-20 ${
        dark ? 'border-white/10 bg-[#0d0d0d]' : 'border-[var(--preview-border)] bg-[var(--preview-bg-soft)]'
      }`}>
        <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8">
          <div className="grid gap-5 border-b border-[var(--preview-border)] pb-8 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-12">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--preview-faint)]">The Saranath difference</p>
              <h2 className="mt-4 max-w-2xl font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-[var(--preview-foreground)] sm:text-5xl">
                Every student deserves room to thrive.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-[var(--preview-muted)] md:justify-self-end">
              A committed college community makes room for curiosity, achievement and the confidence to find your own way.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: 'A tradition of learning', body: 'Building knowledge and opening new possibilities since 1882.', Icon: BookOpen },
              { title: 'A place to find your people', body: 'Clubs, houses and sports bring students together.', Icon: Star },
              { title: 'A community that stands together', body: 'Respect, pride and care connect generations of Saranathians.', Icon: ShieldCheck },
            ].map(({ title, body, Icon }, index) => (
              <article
                key={title}
                className={`border p-5 sm:p-6 ${dark ? 'border-white/10 bg-white/[0.03]' : 'border-[var(--preview-border)] bg-white'}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-10 w-10 place-items-center border ${dark ? 'border-white/15' : 'border-black/10'}`}>
                    <Icon className="h-4 w-4 text-[var(--preview-faint)]" />
                  </span>
                  <span className="font-sans text-sm font-medium tabular-nums text-[var(--preview-faint)]">0{index + 1}</span>
                </div>
                <h3 className="mt-8 font-sans text-xl font-semibold text-[var(--preview-foreground)]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--preview-muted)]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PreviewNews dark={dark} featured={featuredNews} latest={latestNews} />
      <PreviewEvents dark={dark} events={upcomingEvents} />

      <section id="contact" className="relative overflow-hidden bg-[#101010] py-20 sm:py-28">
        <Img src={SCHOOL_PHOTOS.groundsStudents} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/75" />
        <div className="relative mx-auto w-full max-w-[1120px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/80">Come be part of our story</p>
            <h2 className="mt-4 font-sans text-4xl font-medium leading-tight tracking-[-0.035em] text-white sm:text-5xl">Your next chapter starts here.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
              Find out more about learning, student life and the Saranath College community.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex min-h-12 items-center gap-3 border border-white/80 px-5 text-sm text-white transition hover:bg-white hover:text-black">
                Contact the college <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex min-h-12 items-center gap-2 text-sm text-white/75 transition hover:text-white">
                Learn more about Saranath <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

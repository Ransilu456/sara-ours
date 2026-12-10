import { useLayoutEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import IntroMotto from '../../components/IntroMotto'
import { Reveal, SectionHeading } from '../../components/Reveal'
import CountUp from '../../components/CountUp'
import Timeline from '../../components/Timeline'
import HouseStandings from '../../components/HouseStandings'
import EventsTV from '../../components/EventsTV'
import VisionMissionSection from '../../components/VisionMissionSection'
import SchoolShowcase from '../../components/SchoolShowcase'
import { NewsCard, Skeletons } from '../../components/Cards'
import Img from '../../components/Img'
import HeaderWave from '../../components/HeaderWave'
import SchoolCrest from '../../components/SchoolCrest'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { splitEvents, useAcademics, useClubs, useEvents, useGallery, useHouses, useNews, useSettings, useTimeline } from '../../lib/hooks'
import { paragraphs } from '../../lib/format'
import type { SiteSettings } from '../../lib/types'

const rise = { hidden: { y: '110%', opacity: 0 }, show: { y: 0, opacity: 1 } }
const HOME_GALLERY_FALLBACK = [
  { id: 'students', image: SCHOOL_PHOTOS.groundsStudents, alt: 'Students at Saranath', caption: 'Our students' },
  { id: 'grounds', image: SCHOOL_PHOTOS.sportsGroundCollege, alt: 'The Saranath College grounds', caption: 'Our school grounds' },
  { id: 'main-hall', image: SCHOOL_PHOTOS.mainHall, alt: 'The Saranath College main hall', caption: 'Our school spaces' },
  { id: 'courtyard', image: SCHOOL_PHOTOS.groundsTreeCourtyard, alt: 'The Saranath College courtyard', caption: 'Everyday moments' },
  { id: 'mural', image: SCHOOL_PHOTOS.muralWorldMap, alt: 'A learning mural at Saranath', caption: 'Learning together' },
]

export default function Home({ showIntro = false }: { showIntro?: boolean }) {
  const { data: site } = useSettings()
  const [introComplete, setIntroComplete] = useState(!showIntro)
  const motto = site?.school.motto_si || 'පඤ්ඤා නරානං රතනං'

  useLayoutEffect(() => {
    if (showIntro && introComplete) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [introComplete, showIntro])

  return (
    <>
      <HomeContent site={site} />
      {showIntro && !introComplete && (
        <IntroMotto
          motto={motto}
          logo={site?.school.logo || '/assets/branding/saranath-crest-transparent.webp'}
          onReveal={() => setIntroComplete(true)}
        />
      )}
    </>
  )
}

function HomeContent({ site }: { site: SiteSettings | undefined }) {
  const school = site?.school
  const principal = site?.principal
  const { data: timeline } = useTimeline()
  const { data: houses } = useHouses()
  const { data: events } = useEvents()
  const { data: news } = useNews()
  const { data: academics } = useAcademics()
  const { data: clubs } = useClubs()
  const { data: gallery } = useGallery()
  const { upcoming, past } = splitEvents(events)

  const galleryItems = gallery?.length
    ? gallery.slice(0, 5).map(({ id, image, alt, caption }) => ({ id, image, alt, caption }))
    : HOME_GALLERY_FALLBACK

  const founded = school?.founded ?? 1882
  const age = new Date().getFullYear() - founded
  const motto = school?.motto_si || 'පඤ්ඤා නරානං රතනං'
  const featureSections = [
    {
      label: '01 · Academic pathways',
      title: 'Academics',
      description: 'Build a strong foundation with engaging learning from junior secondary through G.C.E. Ordinary Level and Advanced Level.',
      to: '/academics',
      link: 'Explore academics',
      images: [
        { src: academics?.levels[0]?.image || SCHOOL_PHOTOS.scienceSection, alt: 'Saranath academic learning spaces' },
        { src: academics?.streams[0]?.image || SCHOOL_PHOTOS.facultyOfTech, alt: 'The Faculty of Technology at Saranath' },
      ],
    },
    {
      label: '02 · Student community',
      title: 'Clubs & Societies',
      description: 'Explore music, drama, media and service groups. Find an interest, learn together and make it your own.',
      to: '/clubs',
      link: 'Discover student life',
      images: [
        { src: clubs?.find((club) => /drama/i.test(club.name))?.image || SCHOOL_PHOTOS.dramaSociety, alt: 'Students taking part in drama and performance' },
        { src: clubs?.find((club) => /music/i.test(club.name))?.image || SCHOOL_PHOTOS.musicSociety, alt: 'Students sharing their love of music' },
      ],
    },
  ]
  const sportHighlights = [
    { number: '01', title: 'Athletics', note: 'Speed, resilience and the joy of giving your best.', image: SCHOOL_PHOTOS.athleticsRace, to: '/houses' },
    { number: '02', title: 'Cricket', note: 'Teamwork, discipline and pride in the Saranath colours.', image: SCHOOL_PHOTOS.cricketTeam, to: '/clubs' },
    { number: '03', title: 'House spirit', note: 'Four houses. One college. A season of shared memories.', image: SCHOOL_PHOTOS.volleyballTeam, to: '/houses' },
  ]

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[88svh] overflow-hidden bg-navy-950 text-white sm:min-h-[92svh]">
        <Img
          src={SCHOOL_PHOTOS.heroSunset}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-950/55 to-navy-950/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy-950/55 via-transparent to-navy-950/20" />
        <div aria-hidden="true" className="absolute right-[7%] top-32 hidden h-[62%] w-px bg-linear-to-b from-transparent via-gold-300/35 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute right-[7%] top-[calc(50%-8rem)] hidden h-16 w-16 -translate-y-1/2 rounded-full border border-gold-300/30 lg:block" />
        <div className="wrap relative z-10 flex min-h-[88svh] items-center pb-24 pt-28 sm:min-h-[92svh] sm:pb-28 sm:pt-36">
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
            className="max-w-3xl"
          >
            <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 0.6 }} className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gold-300 sm:text-xs">
             Kuliyapitiya
            </motion.p>
            <motion.h1 variants={rise} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="mt-6 max-w-3xl text-balance font-sans text-[clamp(3.5rem,9vw,7.5rem)] font-semibold leading-[.88] tracking-[-.045em] text-white sm:mt-8">
              SARANATH <span className="italic text-gold-300">COLLEGE.</span>
            </motion.h1>
            <motion.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mt-5 max-w-2xl text-pretty text-base leading-7 text-white/85 sm:mt-7 sm:text-lg sm:leading-8">
              {school?.intro_statement || 'A proud community shaped by learning, character and a shared belief in every student’s potential.'}
            </motion.p>
            <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mt-6 flex flex-wrap gap-2 sm:mt-8">
              <Link to="/about" className="btn-gold">Discover our college <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/events" className="btn-ghost">Explore events</Link>
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-8 flex max-w-full items-center gap-3 border-l-2 border-gold-400 pl-3 text-white/85 sm:mt-10">
              <SchoolCrest src={school?.logo || '/assets/branding/saranath-crest-transparent.webp'} className="h-9 w-9" imageClassName="h-9 w-9" />
              <div>
                <span className="block font-sinhala text-sm font-semibold text-white">{motto}</span>
                <span className="mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.16em] text-gold-300">Proudly Saranathian</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <HeaderWave fill="white" />
      </section>


      {/* STATEMENT  */}
      <section id="legacy" className="relative bg-white pb-24 pt-16 sm:pb-32 sm:pt-24 lg:pb-40 lg:pt-32">
        <div className="wrap text-center">
          <Reveal><div className="eyebrow">A legacy of {age} years</div></Reveal>
          <Reveal delay={0.08}><div className="mx-auto my-5 h-px w-20 bg-gold-500 sm:my-6" /></Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto max-w-4xl text-balance font-sans text-2xl leading-snug text-navy-900 sm:text-4xl lg:text-[2.6rem]">{school?.intro_statement}</p>
          </Reveal>
        </div>
        <div className="wrap mt-12 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line sm:mt-20 lg:grid-cols-4">
          {(school?.stats ?? []).map((s, i) => (
            <Reveal key={i} delay={i * 0.08} className="bg-white px-4 py-7 text-center sm:px-6 sm:py-10">
              <div className="font-sans text-4xl font-bold text-navy-900 tabular-nums sm:text-5xl lg:text-6xl"><CountUp value={s.value} suffix={s.suffix} /></div>
              <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-xs sm:tracking-[0.2em]">{s.label}</div>
            </Reveal>
          ))}
        </div>
        <HeaderWave fill="paper" />
      </section>

      {/* VISION & MISSION */}
      <VisionMissionSection bg="bg-paper" />

      {/* HISTORY */}
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="wrap">
          <SectionHeading center eyebrow="Our History" title="A Journey Through Time" lead="The milestones that shaped our College, from a humble beginning to the institution we are proud of today." />
          {timeline ? <Timeline items={timeline} /> : <div className="mx-auto grid max-w-3xl gap-4"><Skeletons n={4} className="h-24" /></div>}
        </div>
      </section>

      {/* PRINCIPAL */}
      {principal?.message && (
        <section className="relative overflow-hidden bg-paper py-16 sm:py-24 lg:py-32">
          <div className="wrap grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <Reveal className="relative mx-auto w-full max-w-75 sm:max-w-sm">
              <div className="relative aspect-4/5 overflow-hidden bg-navy-900">
                {principal.photo ? <Img src={principal.photo} alt={principal.name} className="h-full w-full object-cover object-top" /> : (
                  <div className="grid h-full place-items-center"><SchoolCrest src={school?.logo} className="h-32 w-32 opacity-90 sm:h-40 sm:w-40" imageClassName="h-32 w-32 sm:h-40 sm:w-40" /></div>
                )}
              </div>
              <div className="relative -mt-8 mx-4 border-l-2 border-gold-400 bg-navy-900 px-5 py-3.5 text-white sm:-mt-10 sm:mx-6 sm:px-6 sm:py-4">
                <div className="font-sans text-lg font-semibold sm:text-xl">{principal.name}</div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-400">{principal.title}</div>
              </div>
            </Reveal>
            <div>
              <Reveal><div className="eyebrow">From the Principal</div></Reveal>
              <Reveal delay={0.08}><h2 className="mt-3 font-sans text-3xl font-semibold text-navy-900 sm:text-5xl">Principal's Message</h2></Reveal>
              <Reveal delay={0.12}>
                <blockquote className="my-6 border-y border-line py-5 font-sans text-xl italic leading-snug text-navy-800 sm:my-8 sm:py-6 sm:text-3xl">
                  “{principal.quote}”
                </blockquote>
              </Reveal>
              <Reveal delay={0.16}><p className="leading-7 text-muted sm:leading-8">{paragraphs(principal.message)[0]}</p></Reveal>
              <Reveal delay={0.2}><Link to="/about#principal" className="btn-gold mt-7 w-full sm:mt-8 sm:w-auto">Read the full message <ArrowRight className="h-4 w-4" /></Link></Reveal>
            </div>
          </div>
        </section>
      )}

      {/* LIFE AT SARANATH */}
      <section className="overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
        <div className="wrap">
          <SectionHeading center eyebrow="Life at School" title="Learn, belong and thrive" lead="Discover the learning, friendships and activities that make every day at Saranath unique." />
          <div className="space-y-14 sm:space-y-20 lg:space-y-24">
            {featureSections.map((feature, index) => {
              const reverse = index % 2 === 1
              return (
                <Reveal key={feature.title} delay={0.04} className="grid items-center gap-7 md:grid-cols-2 md:gap-14 lg:gap-20">
                  <article className={`order-1 mx-auto max-w-lg text-center ${reverse ? 'md:order-2' : 'md:order-1'}`}>
                    <div className="mx-auto mb-4 h-px w-12 bg-gold-500" />
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-600">{feature.label}</div>
                    <h3 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">{feature.title}</h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted sm:text-base">{feature.description}</p>
                    <Link to={feature.to} className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-gold-500 px-1 text-sm font-semibold text-navy-900 transition hover:gap-3 hover:text-navy-700">
                      {feature.link} <ArrowRight className="h-4 w-4 text-gold-600" />
                    </Link>
                    <div className="mx-auto mt-4 h-px w-8 bg-gold-500/70" />
                  </article>
                  <div className={`relative order-2 mx-auto h-75 w-full max-w-122.5 sm:h-87.5 lg:h-97.5 ${reverse ? 'md:order-1' : 'md:order-2'}`}>
                    <div className="absolute left-[5%] top-0 h-[80%] w-[58%] overflow-hidden bg-paper ring-4 ring-white sm:left-[8%]">
                      <Img src={feature.images[0].src} alt={feature.images[0].alt} className="h-full w-full object-cover" />
                    </div>
                    <div className="absolute bottom-0 right-[5%] h-[72%] w-[54%] overflow-hidden bg-paper ring-[6px] ring-white sm:right-[8%]">
                      <Img src={feature.images[1].src} alt={feature.images[1].alt} className="h-full w-full object-cover" />
                    </div>
                    <div aria-hidden="true" className="absolute bottom-5 left-[10%] h-9 w-px bg-gold-500" />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* SCHOOL SHOWCASE */}
      <SchoolShowcase bg="bg-paper" />

      {/* SPORT */}
      <section className="relative isolate overflow-hidden bg-paper py-16 sm:py-24 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-16 hidden h-36 w-px bg-gold-500/35 lg:block" />
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal className="relative">
              <div className="relative aspect-4/3 overflow-hidden bg-navy-900 sm:aspect-16/10 lg:aspect-4/3">
                <Img src={SCHOOL_PHOTOS.athleticsRace} alt="Saranath students competing in an athletics race" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/85 via-navy-950/30 to-transparent p-4 pt-16 sm:p-6 sm:pt-20">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-300">On the field · At Saranath</span>
                  <p className="mt-1 font-sans text-2xl text-white sm:text-3xl">Together, we go further.</p>
                </div>
              </div>
              <span className="absolute -bottom-3 -right-3 -z-10 h-1/2 w-1/2 border-b border-r border-gold-500/50" aria-hidden="true" />
            </Reveal>
            <div className="max-w-2xl">
              <Reveal><div className="eyebrow">Sport · Teamwork · House pride</div></Reveal>
              <Reveal delay={0.08}><h2 className="mt-3 font-sans text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[.92] tracking-tighter text-navy-900">Play with<br />purpose.</h2></Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">From the first race to the final whistle, sport gives every Saranathian room to grow, compete and belong.</p>
                <Link to="/clubs" className="btn-navy mt-5">Explore sports and clubs <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
          </div>
          <div className="mt-12 border-t border-line sm:mt-16">
            {sportHighlights.map((sport) => (
              <Link key={sport.number} to={sport.to} className="group grid min-h-28 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-line px-2 py-5 transition-colors hover:bg-white sm:min-h-32 sm:grid-cols-[minmax(0,1fr)_6rem_auto] sm:gap-5 sm:px-4 sm:py-6 lg:grid-cols-[minmax(0,1fr)_8rem_auto]">
                <div className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6">
                  <span className="font-sans text-xs text-gold-600 sm:text-sm">{sport.number}</span>
                  <div>
                    <h3 className="font-sans text-4xl font-semibold leading-none tracking-tight text-navy-900 transition-transform duration-500 group-hover:translate-x-2 sm:text-6xl lg:text-7xl">{sport.title}</h3>
                    <p className="mt-2 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">{sport.note}</p>
                  </div>
                </div>
                <div className="relative hidden h-14 w-24 overflow-hidden bg-white sm:block lg:h-16 lg:w-32">
                  <Img src={sport.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-800">
                  Discover <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOUSE STANDINGS */}
      <section className="bg-paper py-16 sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow={school?.sports_meet_title || 'Inter-House Sports Meet'} title="House Standings" lead={school?.sports_meet_note} />
            <Reveal className="mb-12 md:mb-14"><Link to="/houses" className="btn-outline w-full sm:w-auto">About our houses <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          {houses ? <HouseStandings houses={houses} compact /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Skeletons n={4} className="h-48" /></div>}
        </div>
      </section>

      
      {/* NEWS */}
      <section className="relative overflow-hidden bg-paper py-14 sm:py-18 lg:py-24">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Latest School News" title="Stories from Saranath" />
            <Reveal className="mb-8 md:mb-12"><Link to="/news" className="btn-outline w-full sm:w-auto">All news <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
            {news ? news.slice(0, 3).map((n, i) => <Reveal key={n.id} delay={i * 0.08}><NewsCard n={n} /></Reveal>) : <Skeletons n={3} className="h-96" />}
          </div>
        </div>
      </section>

      {/* EVENTS TV */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
        <div className="wrap relative">
          <SectionHeading center eyebrow="Upcoming & Past Events" title="Saranath TV" lead="Tune in to what’s coming up at the College, or replay the highlights." />
          {events ? <EventsTV upcoming={upcoming} past={past} /> : <div className="skeleton mx-auto aspect-4/5 max-w-5xl sm:aspect-video" />}
          <Reveal className="mt-8 text-center sm:mt-10"><Link to="/events" className="btn-gold w-full sm:w-auto">Full events calendar <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
      </section>

      {/* SCHOOL GALLERY */}
      <section className="overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="max-w-xl">
            <div className="eyebrow">School Gallery</div>
            <h2 className="mt-3 font-sans text-4xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">Everyday moments at Saranath</h2>
            <div className="mt-5 h-px w-20 bg-gold-500" />
            <p className="mt-5 text-[1.05rem] leading-8 text-muted">A glimpse of the people, places and memories that make our college community.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {galleryItems.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative h-48 min-w-0 overflow-hidden border-b border-line bg-paper transition sm:h-56"
              >
                <Img src={item.image} alt={item.alt || item.caption} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent p-3">
                  <span className="line-clamp-2 text-left text-xs font-semibold text-white sm:text-sm">{item.caption}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <Reveal className="wrap mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
          <Link to="/clubs" className="btn-gold w-full sm:w-auto">Clubs & sports <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/gallery" className="btn-outline w-full sm:w-auto">Open the gallery</Link>
        </Reveal>
      </section>

      {/* MOTTO + FEEDBACK */}
      <section className="bg-paper py-16 text-center text-navy-900 sm:py-24 lg:py-32">
        <div className="wrap">
          <Reveal><SchoolCrest src={school?.logo} alt="Saranath College crest" className="mx-auto h-20 w-20 sm:h-24 sm:w-24" imageClassName="h-20 w-20 sm:h-24 sm:w-24" /></Reveal>
          <Reveal delay={0.08}><div className="eyebrow mt-6 sm:mt-8">Our Motto</div></Reveal>
          <Reveal delay={0.12}><div className="mt-3 font-sinhala text-3xl font-bold text-navy-900 sm:mt-4 sm:text-5xl lg:text-6xl">{motto}</div></Reveal>
          <Reveal delay={0.16}><div className="mt-3 font-sans text-xl italic text-muted sm:mt-4 sm:text-2xl">“{school?.motto_en}”</div></Reveal>
          
        </div>
      </section>
    </>
  )
}

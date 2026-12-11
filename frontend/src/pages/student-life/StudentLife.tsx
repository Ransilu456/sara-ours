import PageSurface from '../../components/layout/PageSurface'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/layout/PageHero'
import Img from '../../components/ui/Img'
import { Reveal, SectionHeading } from '../../components/ui/Reveal'
import { useGallery } from '../../lib/hooks'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'

const topics = [
  {
    eyebrow: 'Student leadership',
    title: 'Find your voice and lead',
    description:
      'School life gives students opportunities to take responsibility, support one another and contribute to their community. More details and photographs will be added as they are confirmed.',
    action: 'Explore clubs and activities',
    to: '/clubs',
    imageLabel: 'Student leadership',
  },
  {
    eyebrow: 'Student achievements',
    title: 'Celebrate learning and effort',
    description:
      'Academic, sporting and creative milestones are part of the Saranath story. Visit School News for the latest published updates and achievements.',
    action: 'Read school news',
    to: '/news',
    imageLabel: 'Student achievements',
  },
  {
    eyebrow: 'Student support',
    title: 'A community to grow in',
    description:
      'A welcoming school community helps students learn, build friendships and grow with confidence. School-specific support information and photographs will be added when confirmed.',
    action: 'Contact the school',
    to: '/contact',
    imageLabel: 'Student support',
  },
]

const fallbackMoments = [
  { id: 'students', image: SCHOOL_PHOTOS.groundsStudents, alt: 'Students at Saranath', caption: 'Students at Saranath' },
  { id: 'main-hall', image: SCHOOL_PHOTOS.mainHall, alt: 'The school main hall', caption: 'The school main hall' },
  { id: 'sports-ground', image: SCHOOL_PHOTOS.sportsGroundCollege, alt: 'Saranath College sports ground', caption: 'Sports ground' },
  { id: 'courtyard', image: SCHOOL_PHOTOS.groundsTreeCourtyard, alt: 'The Saranath College courtyard', caption: 'College courtyard' },
  { id: 'murals', image: SCHOOL_PHOTOS.muralWorldMap, alt: 'A school learning mural', caption: 'Learning at Saranath' },
  { id: 'music', image: SCHOOL_PHOTOS.musicSociety, alt: 'A student music performance', caption: 'Student activities' },
  { id: 'drama', image: SCHOOL_PHOTOS.dramaSociety, alt: 'A student drama performance', caption: 'Student activities' },
]

function PhotoPlaceholder({ label }: { label: string }) {
  return <Img alt={`${label} photo placeholder`} className="h-full w-full rounded-xl p-4" />
}

function PhotoCollage({ label }: { label: string }) {
  return (
    <div className="relative mx-auto aspect-4/3 w-full max-w-105">
      <div className="absolute inset-y-5 left-5 w-3/5 -rotate-3 rounded-2xl border-4 border-white bg-white shadow-xl">
        <PhotoPlaceholder label={`${label} one`} />
      </div>
      <div className="absolute inset-y-5 right-5 w-3/5 rotate-3 rounded-2xl border-4 border-white bg-white shadow-xl">
        <PhotoPlaceholder label={`${label} two`} />
      </div>
    </div>
  )
}

export default function StudentLife() {
  const { data: gallery } = useGallery()
  const moments = gallery?.length
    ? gallery.slice(0, 7).map(({ id, image, alt, caption }) => ({ id, image, alt, caption }))
    : fallbackMoments

  return (
    <PageSurface>
      <>
      <PageHero
        eyebrow="Beyond the classroom"
        title="Student Life"
        lead="Discover the people, experiences and opportunities that help make life at Saranath meaningful."
        image={SCHOOL_PHOTOS.muralWorldMap}
      />

      <section className="bg-paper py-16 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading
            center
            eyebrow="Life at Saranath"
            title="Learn, contribute and belong"
            lead="Explore student leadership, achievements and the support of a school community. Photos and more school-approved details can be added over time."
          />

          <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
            {topics.map((topic, index) => {
              const imageFirst = index % 2 === 0
              return (
                <Reveal key={topic.eyebrow} className="grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20">
                  <div className={imageFirst ? 'md:order-1' : 'md:order-2'}>
                    <PhotoCollage label={topic.imageLabel} />
                  </div>
                  <article className={`mx-auto max-w-lg text-center ${imageFirst ? 'md:order-2' : 'md:order-1'}`}>
                    <div className="mx-auto mb-4 h-9 w-px bg-gold-500" />
                    <div className="eyebrow">{topic.eyebrow}</div>
                    <h2 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:text-4xl">{topic.title}</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted sm:text-base">{topic.description}</p>
                    <Link to={topic.to} className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-gold-500 px-2 text-sm font-semibold text-navy-900 transition hover:gap-3 hover:text-navy-700">
                      {topic.action}
                      <ArrowRight className="h-4 w-4 text-gold-600" />
                    </Link>
                    <div className="mx-auto mt-4 h-8 w-px bg-gold-500/70" />
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-paper py-16 sm:py-24">
        <div className="wrap">
          <div className="mb-8 grid gap-5 border-b border-line pb-6 sm:mb-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-800 dark:text-neutral-200">A glimpse of school life</p>
              <h2 className="mt-2 font-sans text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">Moments at Saranath.</h2>
              <p className="mt-3 text-base leading-7 text-muted">Memories of the places, people and activities that make up life at Saranath.</p>
            </div>
            <Link to="/gallery" className="inline-flex min-h-11 items-center gap-2 border-b border-navy-900 pb-1 text-sm font-semibold text-navy-900 transition hover:gap-3 dark:border-neutral-300 dark:text-neutral-100">
              Explore all photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {moments[0] && (
            <div className="grid gap-3 lg:grid-cols-[1.1fr_.9fr]">
              <figure className="group relative aspect-[4/3] min-w-0 overflow-hidden bg-neutral-900 lg:aspect-auto">
                <Img src={moments[0].image} alt={moments[0].alt || moments[0].caption} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">Featured moment</span>
                  <p className="mt-1 font-sans text-2xl font-semibold leading-tight sm:text-3xl">{moments[0].caption}</p>
                </figcaption>
              </figure>
              <div className="grid grid-cols-2 gap-3">
                {moments.slice(1).map((photo) => (
                  <figure key={photo.id} className="group relative aspect-[4/3] min-w-0 overflow-hidden bg-neutral-900">
                    <Img src={photo.image} alt={photo.alt || photo.caption} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-2.5 text-xs font-medium leading-snug text-white sm:p-3 sm:text-sm">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      </>
    </PageSurface>
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero'
import Img from '../../components/Img'
import { Reveal, SectionHeading } from '../../components/Reveal'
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
    <>
      <PageHero
        eyebrow="Beyond the classroom"
        title="Student Life"
        lead="Discover the people, experiences and opportunities that help make life at Saranath meaningful."
        image={SCHOOL_PHOTOS.muralWorldMap}
      />

      <section className="bg-white py-16 sm:py-24 lg:py-28">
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
          <SectionHeading
            center
            eyebrow="A glimpse of school life"
            title="Moments at Saranath"
            lead="Memories of the places, people and activities that make up life at Saranath."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {moments.map((photo) => (
              <div key={photo.id} className="aspect-3/4 min-w-0 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_18px_36px_-20px_rgba(6,23,61,.22)]">
                <Img src={photo.image} alt={photo.alt || photo.caption} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
          
         
        </div>
      </section>
    </>
  )
}

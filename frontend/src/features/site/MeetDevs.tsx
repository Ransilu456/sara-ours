import { ArrowRight, Code2, HeartHandshake, Lightbulb, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero'
import { Reveal, SectionHeading } from '../../components/Reveal'

const contributions = [
  {
    icon: Lightbulb,
    title: 'Thoughtful design',
    description: 'A clear, welcoming experience that gives the College’s identity and stories room to shine.',
  },
  {
    icon: Code2,
    title: 'Careful engineering',
    description: 'Responsive pages and useful features, built to work smoothly across devices.',
  },
  {
    icon: HeartHandshake,
    title: 'A shared effort',
    description: 'A digital home made more meaningful by the history, updates and moments shared by the school community.',
  },
]

const profiles = [
  { role: 'Design & experience', variation: 0 },
  { role: 'Frontend engineering', variation: 1 },
  { role: 'Content & community', variation: 2 },
]

function DeveloperIllustration({ variation }: { variation: number }) {
  const looks = [
    { background: '#e9c79e', skin: '#bd805e', hair: '#263447', shirt: '#264c59' },
    { background: '#d8e6e3', skin: '#e0aa81', hair: '#382a31', shirt: '#7b4651' },
    { background: '#eadde9', skin: '#8f5d48', hair: '#201b24', shirt: '#425c4d' },
  ]
  const look = looks[variation]

  return (
    <svg viewBox="0 0 320 400" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="400" fill={look.background} />
      <circle cx="160" cy="170" r="118" fill="white" fillOpacity=".2" />
      <path d="M34 400c7-85 53-131 126-131s119 46 126 131H34Z" fill={look.shirt} />
      <path d="M101 143c0-55 23-86 61-86 40 0 64 32 64 87v31c0 49-27 79-66 79-37 0-59-32-59-80v-31Z" fill={look.hair} />
      <path d="M116 132c0-34 18-56 46-56 29 0 48 22 48 56v46c0 37-18 59-47 59-29 0-47-22-47-59v-46Z" fill={look.skin} />
      <path d="M112 132c2-51 26-75 56-75 34 0 57 25 60 75-15-6-27-20-35-39-15 17-44 27-81 29Z" fill={look.hair} />
      <path d="M133 158h10m34 0h10" stroke="#382a31" strokeLinecap="round" strokeWidth="4" />
      <path d="M149 188c7 5 15 5 22 0" fill="none" stroke="#8c514a" strokeLinecap="round" strokeWidth="3" />
      <path d="m140 231 20 24 20-24" fill="#f3e7d8" />
      <path d="M104 309c17 25 36 38 56 38s39-13 56-38" fill="none" stroke="white" strokeOpacity=".35" strokeWidth="2" />
      <circle cx="45" cy="66" r="4" fill="white" fillOpacity=".75" />
      <circle cx="269" cy="94" r="6" fill="white" fillOpacity=".55" />
      <path d="M38 118h43M239 304h42" stroke="white" strokeOpacity=".45" strokeWidth="2" />
    </svg>
  )
}

export default function MeetDevs() {
  return (
    <>
      <PageHero
        eyebrow="The people behind the experience"
        title="Meet the Devs"
        lead="A closer look at the design, engineering and collaboration that bring Saranath College online."
        crumbs={[{ to: '/about', label: 'About' }]}
      />
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading
            center
            eyebrow="Built with care"
            title="A digital home for Saranath"
            lead="From the College’s rich history to everyday student life, this website brings the community’s stories together in one place."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {contributions.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-line bg-paper/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:bg-white hover:shadow-xl sm:p-8">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-gold-600 shadow-sm ring-1 ring-line">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-sans text-2xl font-semibold text-navy-900">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-20 sm:mt-28">
            <SectionHeading
              center
              eyebrow="The team"
              title="Meet the people behind the pixels"
              lead="Illustrated portrait placeholders are shown until the developers’ names and real photos are added."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profiles.map(({ role, variation }, index) => (
                <Reveal key={role} delay={index * 0.08}>
                  <article className="group overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative aspect-[4/4.2] overflow-hidden">
                      <DeveloperIllustration variation={variation} />
                      <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900 backdrop-blur">
                        Illustrated profile
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="eyebrow">{String(index + 1).padStart(2, '0')} · Contributor</div>
                      <h3 className="mt-2 font-sans text-2xl font-semibold text-navy-900">{role}</h3>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="mt-12 rounded-3xl bg-navy-950 px-6 py-9 text-white sm:mt-16 sm:px-10 sm:py-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <div className="eyebrow text-gold-300">Have an idea?</div>
                <h2 className="mt-3 font-sans text-3xl font-semibold sm:text-4xl">Help make the site even better.</h2>
                <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">
                  Share feedback, suggest a story, or get in touch with the College team.
                </p>
              </div>
              <Link to="/contact" className="btn-gold shrink-0">
                <Mail className="h-4 w-4" />
                Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

import PageSurface from '../../components/layout/PageSurface'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageHero from '../../components/layout/PageHero'
import { Reveal, SectionHeading } from '../../components/ui/Reveal'
import Timeline from '../../components/school/Timeline'
import VisionMissionSection from '../../components/school/VisionMissionSection'
import Img from '../../components/ui/Img'
import { Skeletons } from '../../components/content/Cards'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'
import { useSettings, useTimeline } from '../../lib/hooks'
import { paragraphs } from '../../lib/format'

export default function About() {
  const { data: site } = useSettings()
  const { data: timeline } = useTimeline()
  const { hash } = useLocation()
  const s = site?.school
  const p = site?.principal
  useEffect(() => {
    if (hash && site) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 300)
  }, [hash, site])

  return (
    <PageSurface>
      <>
      <PageHero eyebrow={`Since ${s?.founded ?? 1882}`} title="About Saranath" lead={s?.intro_statement} image={SCHOOL_PHOTOS.mainHall} />

      <VisionMissionSection showCta={false} bg="bg-paper" />

      <section className="bg-paper py-16 sm:py-24">
        <div className="wrap">
          <SectionHeading center eyebrow="Our History" title="A Journey Through Time" />
          {timeline ? <Timeline items={timeline} /> : <div className="mx-auto grid max-w-3xl gap-4"><Skeletons n={5} className="h-24" /></div>}
        </div>
      </section>

      {p?.message && (
        <section id="principal" className="scroll-mt-20 bg-white py-16 sm:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
            <Reveal className="mx-auto w-full max-w-70 sm:max-w-xs lg:sticky lg:top-28 lg:max-w-none lg:self-start">
              <div className="overflow-hidden rounded-3xl bg-navy-900">
                {p.photo ? <Img src={p.photo} alt={p.name} className="aspect-4/5 w-full object-cover object-top" /> : <div className="grid aspect-4/5 place-items-center"><img src={s?.logo} alt="" className="h-32 sm:h-36" /></div>}
              </div>
              <div className="mt-4 font-sans text-2xl font-semibold text-navy-900 sm:mt-5">{p.name}</div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{p.title}</div>
            </Reveal>
            <article>
              <Reveal><div className="eyebrow">From the Principal</div><h2 className="mt-2 font-sans text-3xl font-semibold text-navy-900 sm:mt-3 sm:text-5xl">Principal's Message</h2></Reveal>
              {p.quote && (
                <Reveal delay={0.1}>
                  <blockquote className="my-7 border-y border-line py-5 font-sans text-2xl italic leading-snug text-navy-800 sm:my-10 sm:py-6 sm:text-3xl">
                    “{p.quote}”
                  </blockquote>
                </Reveal>
              )}
              <Reveal delay={0.15} className="prose-school">{paragraphs(p.message).map((t, i) => <p key={i}>{t}</p>)}</Reveal>
              <Reveal delay={0.2}><div className="mt-8 font-sans text-2xl italic text-navy-900 sm:text-3xl">{p.name}</div><div className="text-xs uppercase tracking-[0.2em] text-muted">{p.title}</div></Reveal>
            </article>
          </div>
        </section>
      )}

      <section className="bg-paper py-12 text-center text-navy-900 sm:py-16">
        <div className="wrap">
          <Reveal><img src={s?.logo} alt="Saranath College crest" className="mx-auto h-14 sm:h-16" /></Reveal>
          <Reveal delay={0.06}><div className="eyebrow mt-3">Our Motto</div></Reveal>
          <Reveal delay={0.1}><div className="mt-2 font-sinhala text-2xl font-bold text-navy-900 sm:text-4xl">{s?.motto_si}</div></Reveal>
          <Reveal delay={0.14}><div className="mt-2 font-sans text-lg italic text-muted sm:text-xl">“{s?.motto_en}”</div></Reveal>
        </div>
      </section>
      </>
    </PageSurface>
  )
}

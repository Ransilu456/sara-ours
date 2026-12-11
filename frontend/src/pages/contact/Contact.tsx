import PageSurface from '../../components/layout/PageSurface'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Check, CheckCircle2, ChevronDown, ChevronRight, Clock, GraduationCap, MapPin, MessageCircle, Phone, Send, UserPlus, Users } from 'lucide-react'
import { Reveal } from '../../components/ui/Reveal'
import HeaderWave from '../../components/layout/HeaderWave'
import { useSettings } from '../../lib/hooks'
import { api, ApiError } from '../../lib/api'
import { SCHOOL_PHOTOS } from '../../lib/schoolMedia'

const SECTIONS = [
  { value: 'junior', label: 'Junior Section', description: 'Junior secondary classes', icon: BookOpen },
  { value: 'senior', label: 'Senior Section', description: 'Senior secondary classes', icon: Users },
  { value: 'a-l', label: 'A/L Section', description: 'Advanced Level classes', icon: GraduationCap },
  { value: 'clubs', label: 'Clubs & Societies', description: 'Joining a club or society', icon: UserPlus },
] as const
type FeedbackSection = (typeof SECTIONS)[number]['value']

export default function Contact() {
  const { data } = useSettings()
  const s = data?.school
  const mapQuery = s?.map_embed_query?.trim() || `${s?.name || 'Saranath College'}, ${s?.location || 'Kuliyapitiya'}`
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
  const { hash } = useLocation()
  const [searchParams] = useSearchParams()
  const clubName = searchParams.get('club')?.trim().slice(0, 120) ?? ''
  const [section, setSection] = useState<FeedbackSection>(() => searchParams.get('section') === 'clubs' ? 'clubs' : 'junior')
  const [sectionOpen, setSectionOpen] = useState(false)
  const sectionMenuRef = useRef<HTMLDivElement>(null)
  const sectionTriggerRef = useRef<HTMLButtonElement>(null)
  const [form, setForm] = useState(() => ({
    name: '',
    subject: clubName ? `Joining ${clubName}` : '',
    message: clubName ? `I am interested in joining ${clubName}. Please share the next steps.` : '',
    website: '',
  }))
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({})

  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 300) }, [hash])
  useEffect(() => {
    if (sectionOpen) sectionMenuRef.current?.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]')?.focus()
  }, [sectionOpen])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value })
  const selectedSection = SECTIONS.find((item) => item.value === section) ?? SECTIONS[0]
  const SelectedSectionIcon = selectedSection.icon

  function moveSectionOption(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      setSectionOpen(false)
      sectionTriggerRef.current?.focus()
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    if (!sectionOpen) {
      setSectionOpen(true)
      return
    }
    const options = Array.from(sectionMenuRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [])
    const currentIndex = options.indexOf(document.activeElement as HTMLButtonElement)
    const nextIndex = (currentIndex + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length
    options[nextIndex]?.focus()
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setErr(''); setFieldErr({})
    const errors: Record<string, string> = {}
    if (!form.name.trim()) errors.name = 'Please enter your name.'
    if (!form.subject.trim()) errors.subject = 'Please enter a subject.'
    if (form.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
    if (Object.keys(errors).length) { setFieldErr(errors); return }
    setBusy(true)
    try {
      await api('/api/public/feedback', { method: 'POST', body: { section, ...form } })
      setDone(true)
      setForm({ name: '', subject: '', message: '', website: '' })
    } catch (ex) {
      if (ex instanceof ApiError) { setErr(ex.message); setFieldErr(ex.fields) } else setErr('Could not send. Please check your connection.')
    } finally { setBusy(false) }
  }

  return (
    <PageSurface>
      <>
      <section className="relative isolate overflow-hidden bg-paper pb-10 pt-32 text-navy-900 sm:pb-14 sm:pt-40 lg:pb-16 lg:pt-44 dark:text-white">
        <img src={SCHOOL_PHOTOS.groundsStudents} alt="" loading="eager" decoding="async" className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-85" />
        <div className="absolute inset-0 z-10 bg-linear-to-r from-paper/90 via-paper/78 to-paper/50 dark:bg-linear-to-r dark:from-black/85 dark:via-black/65 dark:to-black/40" />
        <div className="wrap relative z-20">
          <nav aria-label="Breadcrumb" className="mb-6 inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-black/15 bg-white/75 px-4 py-2 text-xs text-navy-700 backdrop-blur-md dark:border-white/25 dark:bg-black/35 dark:text-white/80 sm:mb-8">
            <Link to="/" className="py-1 transition hover:text-navy-900 dark:hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-navy-900 dark:text-white">Contact & Feedback</span>
          </nav>
          <div className="max-w-3xl">
            <div className="eyebrow text-navy-900 dark:text-white">Get in touch</div>
            <h1 className="mt-2.5 max-w-4xl font-sans text-4xl font-semibold leading-[1.04] text-navy-900 sm:mt-3 sm:text-6xl lg:text-7xl dark:text-white">Contact & Feedback</h1>
            <p className="hero-subtitle mt-4 max-w-2xl text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8">Send the school a private message. Your feedback will reach the right section of Saranath.</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-navy-900/20 bg-white/75 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-navy-900 backdrop-blur-sm dark:border-white/20 dark:bg-[#07152b]/75 dark:text-white sm:mt-7 sm:text-xs">
              <MapPin className="h-3.5 w-3.5 text-navy-900 dark:text-white" />
              <span>{(s?.location || 'Kuliyapitiya').toUpperCase()}</span>
              <span aria-hidden="true" className="h-3 w-px bg-navy-900/30 dark:bg-white/30" />
              <span>SINCE {s?.founded ?? 1882}</span>
            </div>
          </div>
        </div>
        <HeaderWave />
      </section>

      <section className="bg-paper py-10 sm:py-14">
        <div className="wrap">
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
            <Reveal className="relative isolate overflow-hidden rounded-2xl border border-white/15 bg-linear-to-br from-[#111b2b] via-[#0d1421] to-[#080b12] p-5 text-white shadow-[0_20px_45px_-28px_rgba(0,0,0,.7)] sm:rounded-3xl sm:p-7">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-48 w-48 rounded-full border border-white/15" />
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">Visit · Call · Write</div>
              <h2 className="mt-2 font-sans text-3xl font-semibold leading-tight text-white sm:text-4xl">A direct line to Saranath.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/75">For school enquiries, feedback or a visit, our office is ready to help.</p>
              {s?.phone && (
                <a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`} className="mt-6 flex w-full items-center gap-3 rounded-xl border border-white/20 bg-[#0a1730] px-4 py-2.5 font-semibold text-white transition hover:bg-[#10264a] sm:px-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10"><Phone className="h-5 w-5 text-white" /></span>
                  <span className="flex-1 text-left">Call the office</span>
                  <span className="text-xs text-white/85 sm:text-sm">{s.phone}</span>
                </a>
              )}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {s?.address && (
                  <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75"><MapPin className="h-4 w-4" /> Address</div>
                    <p className="mt-2 text-sm leading-6 text-white/90">{s.address}</p>
                  </div>
                )}
                {s?.office_hours && (
                  <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75"><Clock className="h-4 w-4" /> Office hours</div>
                    <p className="mt-2 text-sm leading-6 text-white/90">{s.office_hours}</p>
                  </div>
                )}
              </div>
              <div className="mt-5 border-t border-white/15 pt-4 text-sm leading-6 text-white/75">
                For private feedback, use the form and choose the school section your message is about.
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl border border-white/20 bg-white/5">
                <iframe
                  title={`Map showing ${s?.name || 'Saranath College'} in ${s?.location || 'Kuliyapitiya'}`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full border-0 sm:h-64"
                />
              </div>
              <a href={mapLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-4 text-sm font-medium text-white/85 transition hover:bg-white/10">
                Open map <ChevronRight className="h-4 w-4 text-white/75" />
              </a>
            </Reveal>

          <Reveal delay={0.08} id="feedback" className="card scroll-mt-24 overflow-visible border border-line p-5 sm:p-8 lg:p-10">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/20 bg-[#0a1730] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,.15),0_8px_18px_-12px_rgba(0,0,0,.5)]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="eyebrow">Comments & Feedback</div>
                <h2 className="mt-1 font-sans text-2xl font-semibold leading-tight text-navy-900 sm:text-3xl">What would you like us to know?</h2>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 rounded-2xl bg-[#edf1f6] p-6 text-center ring-1 ring-[#c9d1de] dark:bg-[#0b1b38] dark:ring-[#243c64] sm:mt-10 sm:p-8">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-navy-900 dark:text-white" />
                  <h3 className="mt-4 font-sans text-3xl font-semibold text-navy-900">Thank you</h3>
                  <p className="mt-2 text-muted">Your message has reached the school administration for review.</p>
                  <button className="mt-6 min-h-11 rounded-md bg-[#0a1730] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10264a]" onClick={() => setDone(false)}>Send another message</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="mt-6 space-y-5 sm:mt-7" noValidate>
                  <div><label className="label" htmlFor="f-name">Name</label><input id="f-name" className="field focus:border-[#0a1730] focus:ring-[#0a1730]/20 dark:focus:border-white/50" maxLength={120} placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" required />{fieldErr.name && <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErr.name}</p>}</div>
                  <div><label className="label" htmlFor="f-subject">Subject</label><input id="f-subject" className="field focus:border-[#0a1730] focus:ring-[#0a1730]/20 dark:focus:border-white/50" maxLength={160} placeholder="e.g. Question about A/L subject selection" value={form.subject} onChange={set('subject')} required />{fieldErr.subject && <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErr.subject}</p>}</div>
                  <div>
                    <label className="label" id="f-section-label" htmlFor="f-section">School section</label>
                    <div
                      ref={sectionMenuRef}
                      className="relative"
                      onKeyDown={moveSectionOption}
                      onBlur={(e) => {
                        if (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) setSectionOpen(false)
                      }}
                    >
                      <button
                        ref={sectionTriggerRef}
                        id="f-section"
                        type="button"
                        className="field flex items-center justify-between text-left focus:border-[#0a1730] focus:ring-[#0a1730]/20 dark:focus:border-white/50"
                        aria-labelledby="f-section-label"
                        aria-haspopup="listbox"
                        aria-expanded={sectionOpen}
                        aria-controls="feedback-sections"
                        onClick={() => setSectionOpen((open) => !open)}
                      >
                        <span className="flex items-center gap-3">
                          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0a1730] text-white"><SelectedSectionIcon className="h-4 w-4" /></span>
                          {selectedSection.label}
                        </span>
                        <ChevronDown className={`h-4 w-4 text-navy-900 transition-transform dark:text-white ${sectionOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {sectionOpen && (
                        <div id="feedback-sections" role="listbox" aria-labelledby="f-section-label" className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-line bg-white p-1 shadow-xl dark:bg-[#0b1b38] dark:ring-1 dark:ring-white/10">
                          {SECTIONS.map((item) => {
                            const Icon = item.icon
                            return (
                              <button
                                key={item.value}
                                type="button"
                                role="option"
                                aria-selected={section === item.value}
                                className={`flex min-h-14.5 w-full items-center gap-3 rounded-lg px-3 text-left transition ${section === item.value ? 'bg-[#e8edf5] text-navy-900 dark:bg-white/10 dark:text-white' : 'text-muted hover:bg-[#f1f3f7] hover:text-navy-900 dark:hover:bg-white/10'}`}
                                onClick={() => {
                                  setSection(item.value)
                                  setSectionOpen(false)
                                  sectionTriggerRef.current?.focus()
                                }}
                              >
                                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${section === item.value ? 'bg-[#0a1730] text-white' : 'bg-[#e8edf5] text-[#1b2c47] dark:bg-white/10 dark:text-white'}`}><Icon className="h-4 w-4" /></span>
                                <span className="flex-1">
                                  <span className="block text-sm font-semibold">{item.label}</span>
                                  <span className="mt-0.5 block text-xs text-muted">{item.description}</span>
                                </span>
                                {section === item.value && <Check className="h-4 w-4 text-navy-900 dark:text-white" />}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                    {fieldErr.section && <p className="mt-1 text-xs text-red-700 dark:text-red-300">{fieldErr.section}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="f-message">Message</label>
                    <textarea id="f-message" rows={5} className="field resize-y focus:border-[#0a1730] focus:ring-[#0a1730]/20 dark:focus:border-white/50" maxLength={4000} placeholder="Share your feedback, question or suggestion..." value={form.message} onChange={set('message')} required />
                    <div className="mt-1 flex justify-between text-xs"><span className="text-red-700 dark:text-red-300">{fieldErr.message}</span><span className="text-muted tabular-nums">{form.message.length}/4000</span></div>
                  </div>

                  {/* hidden, bots fills */}
                  <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
                  {err && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200 dark:bg-red-950/30 dark:text-red-100 dark:ring-red-900">{err}</p>}
                  <button type="submit" disabled={busy} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0a1730] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10264a] disabled:pointer-events-none disabled:opacity-50 sm:w-auto">{busy ? 'Sending…' : <>Send privately <Send className="h-4 w-4 text-white/80" /></>}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
        </div>
      </section>
      </>
    </PageSurface>
  )
}

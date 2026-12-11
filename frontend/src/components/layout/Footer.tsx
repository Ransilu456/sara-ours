import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { Facebook, Youtube } from '../ui/BrandIcons'
import { useSettings } from '../../lib/hooks'
import SchoolCrest from '../ui/SchoolCrest'

const FACEBOOK_URL = 'https://www.facebook.com/p/Saranath-College-61556442792437/'
const YOUTUBE_URL = 'https://www.youtube.com/@SaranathCollegeKuliyapitiya'

export default function Footer() {
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('public-site-theme') === 'light' ? 'light' : 'dark',
  )
  const { data } = useSettings()
  const s = data?.school
  const year = new Date().getFullYear()
  const lightPreview = previewTheme === 'light'

  useEffect(() => {
    const handlePreviewTheme = (event: Event) => {
      const theme = (event as CustomEvent<'dark' | 'light'>).detail
      if (theme === 'dark' || theme === 'light') setPreviewTheme(theme)
    }
    window.addEventListener('home-preview-theme-change', handlePreviewTheme)
    return () => window.removeEventListener('home-preview-theme-change', handlePreviewTheme)
  }, [])

  return (
    <footer className={`relative overflow-hidden border-t ${lightPreview ? 'border-line bg-paper text-ink' : 'border-white/10 bg-[#111111] text-white'}`}>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-px ${lightPreview ? 'bg-black/20' : 'bg-white/20'}`} />
      <div className="wrap relative grid gap-x-10 gap-y-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.1fr] lg:gap-12">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex items-center gap-3">
            <SchoolCrest src={s?.logo || '/assets/branding/saranath-crest-transparent.webp'} className="h-12 w-12 sm:h-14 sm:w-14" imageClassName="h-12 w-12 sm:h-14 sm:w-14" />
            <span>
              <span className={`block font-sans text-2xl font-semibold sm:text-3xl ${lightPreview ? 'text-ink' : 'text-white'}`}>{s?.name || 'Saranath College'}</span>
              <span className={`text-sm uppercase tracking-[0.2em] ${lightPreview ? 'text-muted' : 'text-white/60'}`}>{s?.location || 'Kuliyapitiya'}</span>
            </span>
          </Link>
          {s?.tagline && <p className={`mt-4 text-sm leading-7 ${lightPreview ? 'text-muted' : 'text-white/70'}`}>{s.tagline}</p>}
          {s?.motto_si && <p className={`mt-3 font-sinhala text-base font-semibold sm:text-lg ${lightPreview ? 'text-ink' : 'text-white'}`}>{s.motto_si}</p>}
          <div className="mt-5 flex gap-2.5">
            <a href={s?.facebook || FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={`grid h-10 w-10 place-items-center rounded-sm border transition hover:border-current hover:bg-current/5 ${lightPreview ? 'border-line text-ink' : 'border-white/25 text-white'}`}><Facebook className="h-4 w-4" /></a>
            <a href={s?.youtube || YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={`grid h-10 w-10 place-items-center rounded-sm border transition hover:border-current hover:bg-current/5 ${lightPreview ? 'border-line text-ink' : 'border-white/25 text-white'}`}><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className={`eyebrow mb-3 ${lightPreview ? 'text-ink' : 'text-white/70'}`}>Explore</h4>
          <ul className="space-y-1 text-sm">
            {[['/about', 'Our History'], ['/academics', 'Academics'], ['/student-life', 'Student Life'], ['/clubs', 'Clubs & Sports'], ['/houses', 'Houses']].map(([to, l]) => (
              <li key={to}><Link to={to} className={`inline-flex min-h-9 items-center transition hover:opacity-100 ${lightPreview ? 'text-muted' : 'text-white/70'}`}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={`eyebrow mb-3 ${lightPreview ? 'text-ink' : 'text-white/70'}`}>Stay updated</h4>
          <ul className="space-y-1 text-sm">
            {[['/news', 'School News'], ['/events', 'Events'], ['/gallery', 'Gallery'], ['/contact', 'Comments & Feedback']].map(([to, l]) => (
              <li key={to}><Link to={to} className={`inline-flex min-h-9 items-center transition ${lightPreview ? 'text-muted hover:text-ink' : 'text-white/70 hover:text-white'}`}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={`eyebrow mb-3 ${lightPreview ? 'text-ink' : 'text-white/70'}`}>Contact</h4>
          <ul className={`space-y-2 text-sm ${lightPreview ? 'text-muted' : 'text-white/70'}`}>
            {s?.address && <li className="flex gap-3 py-1 leading-6"><MapPin className={`mt-1 h-4 w-4 shrink-0 ${lightPreview ? 'text-muted' : 'text-white/60'}`} />{s.address}</li>}
            {s?.phone && <li><a href={`tel:${s.phone.replace(/\s/g, '')}`} className={`inline-flex min-h-9 items-center gap-3 transition ${lightPreview ? 'hover:text-ink' : 'hover:text-white'}`}><Phone className={`h-4 w-4 shrink-0 ${lightPreview ? 'text-muted' : 'text-white/60'}`} />{s.phone}</a></li>}
            {s?.email && <li><a href={`mailto:${s.email}`} className={`inline-flex min-h-9 items-center gap-3 transition ${lightPreview ? 'hover:text-ink' : 'hover:text-white'}`}><Mail className={`h-4 w-4 shrink-0 ${lightPreview ? 'text-muted' : 'text-white/60'}`} />{s.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className={`border-t ${lightPreview ? 'border-line bg-white/70' : 'border-white/15 bg-[#111111]'}`}>
        <div className={`wrap flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between ${lightPreview ? 'text-muted' : 'text-white/60'}`}>
          <span>© {year} {s?.name || 'Saranath College'}, {s?.location || 'Kuliyapitiya'}. All rights reserved.</span>
          <span className={`font-medium ${lightPreview ? 'text-ink' : 'text-white/75'}`}>Proud to be Saranathian</span>
        </div>
      </div>
    </footer>
  )
}

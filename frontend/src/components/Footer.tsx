import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { Facebook, Youtube } from './BrandIcons'
import { useSettings } from '../lib/hooks'
import SchoolCrest from './SchoolCrest'

const FACEBOOK_URL = 'https://www.facebook.com/p/Saranath-College-61556442792437/'
const YOUTUBE_URL = 'https://www.youtube.com/@SaranathCollegeKuliyapitiya'

export default function Footer() {
  const { data } = useSettings()
  const s = data?.school
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper text-navy-900">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-500/70 to-transparent" />
      <div className="wrap relative grid gap-x-10 gap-y-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.1fr] lg:gap-12">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex items-center gap-3">
            <SchoolCrest src={s?.logo || '/assets/branding/saranath-crest-transparent.webp'} className="h-12 w-12 sm:h-14 sm:w-14" imageClassName="h-12 w-12 sm:h-14 sm:w-14" />
            <span>
              <span className="block font-sans text-xl font-semibold text-navy-900 sm:text-2xl">{s?.name || 'Saranath College'}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-gold-600">{s?.location || 'Kuliyapitiya'}</span>
            </span>
          </Link>
          {s?.tagline && <p className="mt-4 text-sm leading-7 text-muted">{s.tagline}</p>}
          {s?.motto_si && <p className="mt-3 font-sinhala text-base font-semibold text-navy-900 sm:text-lg">{s.motto_si}</p>}
          <div className="mt-5 flex gap-2.5">
            <a href={s?.facebook || FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy-800 transition hover:border-gold-500 hover:bg-gold-500 hover:text-navy-900"><Facebook className="h-4 w-4" /></a>
            <a href={s?.youtube || YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy-800 transition hover:border-gold-500 hover:bg-gold-500 hover:text-navy-900"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Explore</h4>
          <ul className="space-y-1 text-sm">
            {[['/about', 'Our History'], ['/academics', 'Academics'], ['/student-life', 'Student Life'], ['/clubs', 'Clubs & Sports'], ['/houses', 'Houses']].map(([to, l]) => (
              <li key={to}><Link to={to} className="inline-flex min-h-9 items-center text-muted transition hover:text-navy-900">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Stay updated</h4>
          <ul className="space-y-1 text-sm">
            {[['/news', 'School News'], ['/events', 'Events'], ['/gallery', 'Gallery'], ['/contact', 'Comments & Feedback'], ['/meet-the-devs', 'Meet the Devs']].map(([to, l]) => (
              <li key={to}><Link to={to} className="inline-flex min-h-9 items-center text-muted transition hover:text-navy-900">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted">
            {s?.address && <li className="flex gap-3 py-1 leading-6"><MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-600" />{s.address}</li>}
            {s?.phone && <li><a href={`tel:${s.phone.replace(/\s/g, '')}`} className="inline-flex min-h-9 items-center gap-3 transition hover:text-navy-900"><Phone className="h-4 w-4 shrink-0 text-gold-600" />{s.phone}</a></li>}
            {s?.email && <li><a href={`mailto:${s.email}`} className="inline-flex min-h-9 items-center gap-3 transition hover:text-navy-900"><Mail className="h-4 w-4 shrink-0 text-gold-600" />{s.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-line bg-white/70">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {s?.name || 'Saranath College'}, {s?.location || 'Kuliyapitiya'}. All rights reserved.</span>
          <span className="font-medium text-navy-800">Proud to be Saranathian</span>
        </div>
      </div>
    </footer>
  )
}

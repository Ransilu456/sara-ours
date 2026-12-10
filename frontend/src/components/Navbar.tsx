import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { useSettings } from '../lib/hooks'
import SchoolCrest from './SchoolCrest'

type Item = { to: string; label: string; children?: { to: string; label: string; note: string }[] }
export const NAV: Item[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  {
    to: '/student-life', label: 'Student Life', children: [
      { to: '/student-life', label: 'Student Life', note: 'Beyond the classroom' },
      { to: '/clubs', label: 'Clubs, Societies & Sports', note: 'Find your community' },
      { to: '/houses', label: 'Houses & Sports Meet', note: 'Live house standings' },
      { to: '/gallery', label: 'Gallery', note: 'Moments from school life' },
    ],
  },
  {
    to: '/news', label: 'News & Events', children: [
      { to: '/news', label: 'Latest School News', note: 'Stories and announcements' },
      { to: '/events', label: 'Upcoming & Past Events', note: 'The school calendar' },
    ],
  },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null)
  const { data } = useSettings()
  const logo = data?.school.logo || '/assets/branding/saranath-crest-transparent.webp'

  useEffect(() => {
    setOpen(false)
    setDesktopDropdown(null)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const linkCls = (active: boolean) =>
    `relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[0.84rem] font-semibold tracking-wide transition ${active ? 'bg-paper text-navy-900' : 'text-navy-900/70 hover:bg-paper/80 hover:text-navy-900'}`

  const mobileSections = [
    {
      heading: 'College',
      links: [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About & History' },
        { to: '/academics', label: 'Academics & Streams' },
      ],
    },
    {
      heading: 'Student Life',
      links: [
        { to: '/student-life', label: 'Student Life' },
        { to: '/clubs', label: 'Clubs, Societies & Sports' },
        { to: '/houses', label: 'Houses & Sports Meet' },
        { to: '/gallery', label: 'Photo Gallery' },
      ],
    },
    {
      heading: 'Updates & Contact',
      links: [
        { to: '/news', label: 'School News' },
        { to: '/events', label: 'Events Calendar' },
        { to: '/contact', label: 'Contact & Feedback' },
      ],
    },
  ]

  const isNavActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-5">
        <div className="wrap flex h-14 items-center justify-between gap-4 rounded-full border border-navy-900/5 bg-white/85 px-3 shadow-[0_12px_36px_-18px_rgba(6,23,61,.28)] backdrop-blur-xl transition-all duration-300 sm:h-18 sm:px-5">
          <Link to="/" className="flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="Saranath College home">
            <SchoolCrest src={logo} className="h-9 w-9 sm:h-11 sm:w-11" imageClassName="h-9 w-9 drop-shadow sm:h-11 sm:w-11" />
            <span className="font-sans text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
              Saranath College
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-line/70 bg-paper/70 p-1 backdrop-blur-sm lg:flex" aria-label="Main">
            {NAV.slice(0, 5).map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="group relative"
                  onMouseEnter={() => setDesktopDropdown(item.label)}
                  onMouseLeave={() => setDesktopDropdown(null)}
                  onFocusCapture={() => setDesktopDropdown(item.label)}
                  onBlur={(event) => {
                    if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                      setDesktopDropdown(null)
                    }
                  }}
                >
                  <button
                    className={`${linkCls(item.children.some((c) => pathname.startsWith(c.to)))} inline-flex items-center gap-1`}
                    aria-haspopup="true"
                    aria-expanded={desktopDropdown === item.label}
                    aria-controls={`nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => setDesktopDropdown((current) => current === item.label ? null : item.label)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setDesktopDropdown(null)
                      if (event.key === 'ArrowDown') setDesktopDropdown(item.label)
                    }}
                  >
                    {item.label}<ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                  </button>
                  <div
                    id={`nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2 transition-all duration-200 ${
                      desktopDropdown === item.label ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="card overflow-hidden p-2">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={() => setDesktopDropdown(null)}
                          aria-current={pathname === c.to ? 'page' : undefined}
                          className={`block rounded-xl px-4 py-3 transition ${pathname === c.to ? 'bg-paper' : 'hover:bg-paper'}`}
                        >
                          <div className="text-sm font-semibold text-navy-900">{c.label}</div>
                          <div className="text-xs text-muted">{c.note}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end className={({ isActive }) => linkCls(isActive)}>
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500" />}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/contact"
              className="hidden min-h-10 items-center rounded-full border border-line bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-navy-900 shadow-sm transition hover:border-navy-900/20 hover:bg-white lg:inline-flex"
            >
              Contact Us
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line bg-white/80 px-3 text-xs font-semibold tracking-wider text-navy-900 shadow-sm transition hover:bg-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Action Sheet / Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-80 flex flex-col justify-end bg-navy-950/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="flex max-h-[86vh] flex-col rounded-t-3xl bg-white text-navy-900 shadow-2xl pb-safe"
            >
              <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-line" />
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <SchoolCrest src={logo} className="h-8 w-8" imageClassName="h-8 w-8" />
                  <div>
                    <div className="font-sans text-lg font-bold leading-none text-navy-900">Saranath College</div>
                    <div className="mt-0.5 text-[11px] text-muted">Kuliyapitiya · Since 1882</div>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full bg-paper text-navy-900 hover:bg-line"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-5 overflow-y-auto px-5 py-5" aria-label="Mobile">
                {mobileSections.map((sec) => (
                  <div key={sec.heading}>
                    <div className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {sec.heading}
                    </div>
                    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper/50">
                      {sec.links.map((l) => {
                        const active = isNavActive(l.to)
                        return (
                          <Link
                            key={l.to}
                            to={l.to}
                            className={`flex min-h-13 items-center justify-between px-4 py-3 text-[15px] font-medium transition active:bg-line/50 ${
                              active ? 'bg-white font-semibold text-navy-900' : 'text-ink'
                            }`}
                          >
                            <span>{l.label}</span>
                            <ChevronRight className={`h-4 w-4 ${active ? 'text-gold-600' : 'text-muted/60'}`} />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </nav>
              <div className="border-t border-line bg-paper px-5 py-4 text-center font-sinhala text-sm font-medium text-navy-900">
                පඤ්ඤා නරානං රතනං
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

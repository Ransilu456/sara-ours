import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, ChevronRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useSettings } from '../../lib/hooks'
import SchoolCrest from '../ui/SchoolCrest'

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
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('public-site-theme') === 'light' ? 'light' : 'dark',
  )
  const darkHome = previewTheme === 'dark'
  const [open, setOpen] = useState(false)
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null)
  const { data } = useSettings()
  const logo = data?.school.logo || '/assets/branding/saranath-crest-transparent.webp'

  useEffect(() => {
    setOpen(false)
    setDesktopDropdown(null)
  }, [pathname])
  useEffect(() => {
    const handlePreviewTheme = (event: Event) => {
      const theme = (event as CustomEvent<'dark' | 'light'>).detail
      if (theme === 'dark' || theme === 'light') setPreviewTheme(theme)
    }
    window.addEventListener('home-preview-theme-change', handlePreviewTheme)
    return () => window.removeEventListener('home-preview-theme-change', handlePreviewTheme)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const linkCls = (active: boolean) =>
    `relative shrink-0 whitespace-nowrap px-2.5 py-2 text-sm font-semibold uppercase tracking-[0.12em] transition ${
      darkHome
        ? active ? 'text-white' : 'text-white/65 hover:text-white'
        : active ? 'text-black' : 'text-black/60 hover:text-black'
    }`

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
      <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur ${darkHome ? 'border-white/10 bg-black/85' : 'border-line bg-white/95'}`}>
        <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-[76px]">
          <Link to="/" className="flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="Saranath College home">
            <SchoolCrest src={logo} className="h-9 w-9 sm:h-10 sm:w-10" imageClassName="h-9 w-9 sm:h-10 sm:w-10" />
            <span className={`font-sans text-xl font-semibold tracking-tight sm:text-2xl ${darkHome ? 'text-white' : 'text-[#171717]'}`}>
              Saranath College
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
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
                    <div className={`overflow-hidden border ${darkHome ? 'border-white/15 bg-[#111111]' : 'border-black/10 bg-white'}`}>
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={() => setDesktopDropdown(null)}
                          aria-current={pathname === c.to ? 'page' : undefined}
                          className={`block border-b px-4 py-3 last:border-0 transition ${
                            darkHome
                              ? `border-white/10 ${pathname === c.to ? 'bg-white/10' : 'hover:bg-white/5'}`
                              : `border-black/10 ${pathname === c.to ? 'bg-black/5' : 'hover:bg-black/5'}`
                          }`}
                        >
                          <div className={`text-sm font-semibold ${darkHome ? 'text-white' : 'text-[#171717]'}`}>{c.label}</div>
                          <div className={`text-sm ${darkHome ? 'text-white/60' : 'text-black/60'}`}>{c.note}</div>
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
                      {isActive && <motion.span layoutId="nav-underline" className={`absolute inset-x-3 -bottom-0.5 h-0.5 ${darkHome ? 'bg-white' : 'bg-black'}`} />}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('home-preview-theme-toggle'))}
              aria-label={`Switch to ${previewTheme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={previewTheme === 'light'}
              title={`Switch to ${previewTheme === 'dark' ? 'light' : 'dark'} mode`}
              className={`grid h-11 w-11 shrink-0 place-items-center border transition ${
                darkHome ? 'border-amber-300/45 text-white hover:bg-amber-300/10' : 'border-amber-700/35 text-black hover:bg-amber-50'
              }`}
            >
              {darkHome ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-amber-700" />}
            </button>
            <Link
              to="/contact"
              className={`hidden min-h-10 items-center rounded-sm border px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition lg:inline-flex ${
                darkHome
                  ? 'border-white/40 text-white hover:border-white hover:bg-white hover:text-black'
                  : 'border-black/30 text-black hover:border-black hover:bg-black hover:text-white'
              }`}
            >
              Contact Us
            </Link>
            <button
              onClick={() => setOpen(true)}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 border px-3 text-sm font-semibold uppercase tracking-wider transition lg:hidden ${
                darkHome ? 'border-white/30 text-white hover:bg-white/10' : 'border-black/15 text-black hover:bg-black/5'
              }`}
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
            className={`fixed inset-0 z-80 flex flex-col justify-end backdrop-blur-sm lg:hidden ${darkHome ? 'bg-black/80' : 'bg-black/55'}`}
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
              className={`flex max-h-[92vh] flex-col border-t pb-safe ${
                darkHome ? 'border-white/15 bg-black text-white' : 'border-black/10 bg-white text-[#171717]'
              }`}
            >
              <div className={`flex items-center justify-between border-b px-5 py-3.5 ${darkHome ? 'border-white/15' : 'border-line'}`}>
                <div className="flex items-center gap-2.5">
                  <SchoolCrest src={logo} className="h-8 w-8" imageClassName="h-8 w-8" />
                  <div>
                    <div className={`font-sans text-xl font-semibold leading-none ${darkHome ? 'text-white' : 'text-[#171717]'}`}>Saranath College</div>
                    <div className={`mt-1 text-sm ${darkHome ? 'text-white/60' : 'text-muted'}`}>Kuliyapitiya · Since 1882</div>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className={`grid h-11 w-11 place-items-center border ${
                    darkHome ? 'border-white/20 text-white hover:bg-white/10' : 'border-black/15 text-black hover:bg-black/5'
                  }`}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-5 overflow-y-auto px-5 py-5" aria-label="Mobile">
                {mobileSections.map((sec) => (
                  <div key={sec.heading}>
                    <div className={`mb-2 px-1 text-sm font-semibold uppercase tracking-[0.18em] ${darkHome ? 'text-white/55' : 'text-black/55'}`}>
                      {sec.heading}
                    </div>
                    <div className={`divide-y border-t ${darkHome ? 'divide-white/10 border-white/15' : 'divide-black/10 border-black/10'}`}>
                      {sec.links.map((l) => {
                        const active = isNavActive(l.to)
                        return (
                          <Link
                            key={l.to}
                            to={l.to}
                            className={`flex min-h-13 items-center justify-between px-1 py-3 text-[15px] font-medium transition ${
                              darkHome
                                ? `${active ? 'font-semibold text-white' : 'text-white/80'} active:bg-white/10`
                                : `${active ? 'bg-black/5 font-semibold text-black' : 'text-black/75'} active:bg-black/5`
                            }`}
                          >
                            <span>{l.label}</span>
                            <ChevronRight className={`h-4 w-4 ${active ? (darkHome ? 'text-white' : 'text-black') : 'text-muted/60'}`} />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </nav>
              <div className={`border-t px-5 py-4 text-center font-sinhala text-sm font-medium ${
                darkHome ? 'border-white/15 bg-[#101010] text-white' : 'border-black/10 bg-[#f3f2ef] text-black'
              }`}>
                පඤ්ඤා නරානං රතනං
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

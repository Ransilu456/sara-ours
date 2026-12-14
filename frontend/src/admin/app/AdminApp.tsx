import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, ClipboardList, ExternalLink, Image, Inbox, LayoutDashboard, LogOut, Menu, Moon, Newspaper, Shield, Sun, Trophy, UserCog } from 'lucide-react'
import { AuthProvider } from '../auth/AuthProvider'
import { useAuth } from '../auth/auth'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import HousePoints from '../pages/HousePoints'
import FeedbackInbox from '../pages/FeedbackInbox'
import UsersPage from '../pages/Users'
import AuditPage from '../pages/Audit'
import Account, { ForceChangePassword } from '../pages/Account'
import ResourceManager from '../components/ResourceManager'
import { RESOURCES } from '../config/resources'
import { Toaster } from '../components/Toaster'
import { api } from '../../lib/api'
import PageSurface from '../../components/layout/PageSurface'

export default function AdminApp() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('public-site-theme') === 'light' ? 'light' : 'dark',
  )

  useEffect(() => {
    window.localStorage.setItem('public-site-theme', theme)
    document.documentElement.dataset.adminTheme = theme
    return () => {
      delete document.documentElement.dataset.adminTheme
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')

  return (
    <div data-admin-panel data-theme={theme}>
      <PageSurface>
        <AuthProvider>
          <Gate theme={theme} toggleTheme={toggleTheme} />
          <Toaster />
        </AuthProvider>
      </PageSurface>
    </div>
  )
}

function Gate({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const { me, loading } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center bg-paper text-muted">Checking your session…</div>
  if (!me) return <Login theme={theme} toggleTheme={toggleTheme} />
  if (me.must_change_password) return <ForceChangePassword />
  return <Shell theme={theme} toggleTheme={toggleTheme} />
}

const NAV = [
  { group: 'Overview', items: [{ to: '', label: 'Dashboard', icon: LayoutDashboard }] },
  { group: 'Publish', items: [
    { to: 'news', label: 'News', icon: Newspaper },
    { to: 'events', label: 'Events', icon: CalendarDays },
    { to: 'gallery', label: 'Gallery', icon: Image },
  ] },
  { group: 'Community', items: [{ to: 'feedback', label: 'Feedback inbox', icon: Inbox }] },
  { group: 'Sports', items: [{ to: 'points', label: 'Meet points', icon: Trophy }] },
]
const SUPER = { group: 'Security', items: [{ to: 'users', label: 'Admin Users', icon: UserCog }, { to: 'audit', label: 'Activity Log', icon: ClipboardList }] }

function Shell({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const { me, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { data: dash } = useQuery<{ feedback_new: number }>({ queryKey: ['admin', 'dashboard'], queryFn: () => api('/api/admin/dashboard'), refetchInterval: 60_000 })
  const groups = me?.role === 'superadmin' ? [...NAV, SUPER] : NAV

  const sidebar = (
    <div className="flex h-full flex-col border-r border-line bg-white text-neutral-700 dark:border-white/10 dark:bg-[#090909] dark:text-neutral-300">
      <Link to="/admin" className="flex items-center gap-3 border-b border-line px-5 py-5 dark:border-white/10">
        <img src="/assets/branding/saranath-crest-transparent.webp" alt="" className="h-10 w-10 object-contain" />
        <div>
          <div className="font-sans text-base font-semibold text-neutral-950 dark:text-white">Saranath College</div>
          <div className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted">Admin workspace</div>
        </div>
      </Link>
      <nav className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {groups.map((g) => (
          <div key={g.group}>
            <div className="px-3 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted">{g.group}</div>
            {g.items.map((it) => (
              <NavLink key={it.to} to={`/admin/${it.to}`} end={it.to === ''} onClick={() => setOpen(false)}
                className={({ isActive }) => `flex min-h-11 items-center gap-3 border-l-2 px-3 text-sm font-medium transition ${isActive ? 'border-neutral-950 bg-neutral-100 text-neutral-950 dark:border-white dark:bg-white/10 dark:text-white' : 'border-transparent hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-white/5 dark:hover:text-white'}`}>
                <it.icon className="h-4 w-4" />{it.label}
                {it.to === 'feedback' && !!dash?.feedback_new && <span className="ml-auto min-w-6 bg-neutral-950 px-1.5 py-0.5 text-center text-xs font-semibold text-white dark:bg-white dark:text-black">{dash.feedback_new}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="border-t border-line p-3 dark:border-white/10">
        <a href="/" target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 px-3 text-sm font-medium transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-white/5 dark:hover:text-white"><ExternalLink className="h-4 w-4" />View website</a>
      </div>
    </div>
  )

  return (
    <div className="h-dvh overflow-hidden bg-paper dark:bg-black lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen lg:block">{sidebar}</aside>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-black/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div className="h-full w-72" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', stiffness: 320, damping: 34 }} onClick={(e) => e.stopPropagation()}>{sidebar}</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="h-dvh min-w-0 overflow-hidden">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur dark:border-white/10 dark:bg-[#090909]/95 sm:h-16 sm:px-8">
          <div className="flex items-center gap-3">
            <button className="grid h-11 w-11 place-items-center border border-line transition hover:bg-paper dark:border-white/10 dark:hover:bg-white/5 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu className="h-5 w-5" /></button>
            <div className="hidden items-center gap-2 text-xs text-muted lg:flex"><Shield className="h-4 w-4" />Secure session · signs out after 30 minutes idle</div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={toggleTheme} className="grid h-11 w-11 place-items-center border border-line text-navy-800 transition hover:bg-paper dark:text-neutral-200 dark:hover:bg-neutral-800" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'light'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/admin/account" className="flex min-h-11 items-center gap-2 border-l border-line pl-3 pr-1 dark:border-white/10 sm:pl-4 sm:pr-2">
              <span className="grid h-8 w-8 place-items-center bg-neutral-950 text-xs font-semibold text-white dark:bg-white dark:text-black">{(me?.full_name || me?.username || '?').slice(0, 1).toUpperCase()}</span>
              <span className="hidden text-sm font-medium text-neutral-900 dark:text-neutral-100 sm:block">{me?.full_name || me?.username}</span>
            </Link>
            <button onClick={logout} className="grid h-11 w-11 place-items-center text-muted transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-white/5 dark:hover:text-white" aria-label="Sign out" title="Sign out"><LogOut className="h-4 w-4" /></button>
          </div>
        </header>
        <main className="h-[calc(100dvh-56px)] overflow-y-auto px-4 py-6 sm:h-[calc(100dvh-64px)] sm:px-8 sm:py-9">
          <AnimatePresence mode="wait">
            <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="points" element={<HousePoints />} />
                {Object.values(RESOURCES).map((r) => <Route key={r.key} path={r.key} element={<ResourceManager key={r.key} cfg={r} />} />)}
                <Route path="feedback" element={<FeedbackInbox />} />
                <Route path="account" element={<Account />} />
                {me?.role === 'superadmin' && <Route path="users" element={<UsersPage />} />}
                {me?.role === 'superadmin' && <Route path="audit" element={<AuditPage />} />}
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

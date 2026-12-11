import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, CalendarDays, Image, Inbox, Newspaper, Trophy } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../auth/AuthProvider'

interface DashboardData {
  news: number
  upcoming_events: number
  gallery: number
  feedback_new: number
  recent_activity: { id: number; username: string; action: string; detail: string; created_at: string }[]
}

const managementLinks = [
  { to: 'news', title: 'News', description: 'Publish stories and announcements.', icon: Newspaper },
  { to: 'events', title: 'Events', description: 'Share upcoming school dates and results.', icon: CalendarDays },
  { to: 'gallery', title: 'Gallery', description: 'Add photos from current school activities.', icon: Image },
  { to: 'points', title: 'Sports meet points', description: 'Record points as the competition progresses.', icon: Trophy },
]

export default function Dashboard() {
  const { me } = useAuth()
  const { data, isLoading, isError } = useQuery<DashboardData>({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => api('/api/admin/dashboard'),
  })

  const metrics = [
    { label: 'News stories', value: data?.news, icon: Newspaper },
    { label: 'Upcoming events', value: data?.upcoming_events, icon: CalendarDays },
    { label: 'Gallery photos', value: data?.gallery, icon: Image },
    { label: 'New feedback', value: data?.feedback_new, icon: Inbox },
  ]

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Admin workspace / Overview</p>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">Dashboard</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">Publish stories and events, add photos, review feedback, and record sports results.</p>
        </div>
          <Link to="/admin/news" className="inline-flex min-h-11 items-center justify-center gap-2 self-start border border-line px-4 text-sm font-semibold text-navy-900 transition hover:bg-white dark:text-white dark:hover:bg-white/5 sm:self-auto">
            <Newspaper className="h-4 w-4" />
            Manage news
        </Link>
      </header>

      {isError && (
        <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
          Dashboard data could not be loaded. Refresh the page to try again.
        </p>
      )}

      <section aria-label="Content totals" className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div key={label} className="min-h-32 border-b border-r border-line p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">{label}</span>
              <Icon className="h-4 w-4 shrink-0 text-muted" />
            </div>
            <p className="mt-4 font-sans text-3xl font-semibold tabular-nums text-navy-900 sm:text-4xl">
              {isLoading ? '—' : value ?? '—'}
            </p>
          </div>
        ))}
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <section aria-labelledby="manage-heading">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Publishing</p>
            <h2 id="manage-heading" className="mt-1 font-sans text-2xl font-semibold text-navy-900">Manage current content</h2>
          </div>
          <div className="border-y border-line">
            {managementLinks.map(({ to, title, description, icon: Icon }) => (
              <Link key={to} to={`/admin/${to}`} className="group flex min-h-20 items-center gap-4 border-b border-line px-3 py-4 transition last:border-b-0 hover:bg-white dark:hover:bg-white/[0.04] sm:px-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-neutral-700 dark:text-neutral-200">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-navy-900">{title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted">{description}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <section aria-labelledby="inbox-heading" className="border border-line p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Private messages</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <div>
                <h2 id="inbox-heading" className="font-sans text-2xl font-semibold text-navy-900">Feedback inbox</h2>
                <p className="mt-1 text-sm text-muted">{isLoading ? 'Checking for new messages…' : data?.feedback_new ? `${data.feedback_new} new message${data.feedback_new === 1 ? '' : 's'} to review` : 'No new messages to review'}</p>
              </div>
              <span className="font-sans text-3xl font-semibold tabular-nums text-navy-900">{isLoading ? '—' : data?.feedback_new ?? 0}</span>
            </div>
            <Link to="/admin/feedback" className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-navy-900 hover:underline">
              Open inbox <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          {me?.role === 'superadmin' && (
            <section aria-labelledby="activity-heading" className="border border-line p-5 sm:p-6">
              <h2 id="activity-heading" className="font-sans text-lg font-semibold text-navy-900">Recent admin activity</h2>
              {data?.recent_activity.length ? (
                <ul className="mt-4 divide-y divide-line">
                  {data.recent_activity.slice(0, 5).map((activity) => (
                    <li key={activity.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm font-medium text-navy-900">{activity.username || 'Admin'} <span className="font-normal text-muted">{activity.action.split('.').join(' ')}</span></p>
                      {activity.detail && <p className="mt-1 text-xs leading-5 text-muted">{activity.detail}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted">No admin activity yet.</p>
              )}
            </section>
          )}
        </aside>
      </div>
    </div>
  )
}

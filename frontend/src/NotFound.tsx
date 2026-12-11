import { ArrowRight, BookOpen, CalendarDays, Home, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageSurface from './components/layout/PageSurface'
import { SCHOOL_PHOTOS } from './lib/schoolMedia'

const destinations = [
  { to: '/academics', label: 'Academics', Icon: BookOpen },
  { to: '/news', label: 'School news', Icon: Newspaper },
  { to: '/events', label: 'Events', Icon: CalendarDays },
]

export default function NotFound() {
  return (
    <PageSurface>
      <section className="flex min-h-[calc(100svh-4rem)] items-center bg-paper py-12 pt-28 sm:py-16 sm:pt-32">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="font-sans text-2xl font-semibold tracking-normal text-crimson-600 dark:text-neutral-200">404</span>
              <span aria-hidden="true" className="h-px w-8 bg-line" />
              Page not found
            </p>
            <h1 className="mt-5 text-balance font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">
              We can’t find that page.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              The address may have changed, or the page may no longer be here. Choose a place to continue exploring Saranath.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/" className="inline-flex min-h-11 items-center gap-2 bg-[#111111] px-5 text-sm font-semibold text-white transition hover:bg-[#303030] dark:bg-white dark:text-black dark:hover:bg-neutral-200">
                <Home className="h-4 w-4" />
                Back home
              </Link>
              <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 border border-line px-5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 dark:text-neutral-100 dark:hover:border-white">
                Contact the college
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <nav className="mt-10 border-t border-line pt-5" aria-label="Explore other pages">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Explore Saranath</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                {destinations.map(({ to, label, Icon }) => (
                  <Link key={to} to={to} className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-navy-900 transition hover:underline dark:text-neutral-100">
                    <Icon className="h-4 w-4 text-crimson-600 dark:text-neutral-300" />
                    {label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <figure className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
            <img
              src={SCHOOL_PHOTOS.groundsStudents}
              alt="Students walking across the Saranath College grounds"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 text-white sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Saranath College · Kuliyapitiya</p>
                <p className="mt-2 font-sans text-xl font-medium sm:text-2xl">A proud tradition since 1882.</p>
              </div>
              <span aria-hidden="true" className="shrink-0 font-sans text-4xl font-semibold tracking-tight text-white/80 sm:text-5xl">404</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </PageSurface>
  )
}

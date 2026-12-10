import { ArrowRight, Home, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-paper px-5 pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-20 -z-10 h-80 w-80 rounded-full border border-gold-500/20 sm:h-120 sm:w-120" />
      <div className="wrap grid min-h-[62svh] max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
            <span className="rounded-full bg-gold-300/40 px-3 py-1.5 text-navy-900">404</span>
            Page not found
          </div>
          <h1 className="mt-5 font-sans text-4xl font-semibold leading-tight text-navy-900 sm:text-6xl">
            Looks like this page took a different path
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            The address may be outdated, or the page may have moved. Choose a place to continue exploring Saranath.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/" className="btn-navy inline-flex min-h-11 items-center gap-2 rounded-full px-5">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link to="/news" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy-900 transition hover:border-gold-500 hover:bg-paper">
              <Newspaper className="h-4 w-4" />
              School news
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="hidden h-64 w-64 place-items-center rounded-full border border-gold-500/25 bg-white/70 shadow-[0_24px_70px_-44px_rgba(6,23,61,.35)] md:grid lg:h-80 lg:w-80">
          <span className="font-sans text-8xl font-semibold tracking-tight text-navy-900/10 lg:text-9xl">404</span>
        </div>
      </div>
    </section>
  )
}

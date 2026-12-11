import { AlertTriangle, Home, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageSurface from './components/layout/PageSurface'

export default function ErrorPage({ onRetry }: { onRetry?: () => void }) {
  return (
    <PageSurface>
      <section className="grid min-h-[80svh] place-items-center bg-paper px-5 pb-16 pt-28 text-center">
        <div role="alert" className="max-w-xl">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-400">
            <AlertTriangle className="h-6 w-6" />
          </span>
          <p className="eyebrow mt-6">A temporary problem</p>
          <h1 className="mt-2 font-sans text-4xl font-semibold text-navy-900 sm:text-5xl">This page could not load</h1>
          <p className="mx-auto mt-4 max-w-md leading-7 text-muted">
            Something went wrong while loading this page. Please try again or return to the home page.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {onRetry && (
              <button type="button" onClick={onRetry} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy-900 transition hover:border-gold-500 hover:bg-paper">
                <RotateCw className="h-4 w-4" />
                Try again
              </button>
            )}
            <Link to="/" onClick={onRetry} className="btn-navy inline-flex min-h-11 items-center gap-2 rounded-full px-5">
              <Home className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </PageSurface>
  )
}

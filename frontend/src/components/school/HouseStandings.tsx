import { Crown } from 'lucide-react'
import type { House } from '../../lib/types'

export default function HouseStandings({ houses, compact = false }: { houses: House[]; compact?: boolean }) {
  const ranked = [...houses].sort((a, b) => b.points - a.points)
  const max = Math.max(1, ...ranked.map((h) => h.points))
  const anyPoints = ranked.some((h) => h.points > 0)

  return (
    <div className="border-t border-line">
      {ranked.map((h, i) => (
        <article
          key={h.id}
          className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-line px-2 py-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-4 sm:py-5"
        >
          <div className="grid h-10 w-10 place-items-center border-l-2 text-sm font-semibold tabular-nums text-ink dark:text-neutral-100 sm:h-12 sm:w-12 sm:text-base" style={{ borderColor: h.color_hex }}>
            {i === 0 && anyPoints ? <Crown className="h-5 w-5" /> : String(i + 1).padStart(2, '0')}
          </div>
          <div className="min-w-0">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{h.colour_name} house</div>
              <h3 className="mt-0.5 truncate font-sans text-2xl font-semibold text-navy-900 sm:text-3xl">{h.name}</h3>
              {h.name_si && <div className="truncate font-sinhala text-sm text-muted">{h.name_si}</div>}
            </div>
          </div>
          <div className="text-right">
            <span className="block text-sm font-semibold uppercase tracking-[0.12em] text-muted">Points</span>
            <span className="font-sans text-2xl font-bold tabular-nums text-navy-900 sm:text-3xl">{h.points.toLocaleString()}</span>
          </div>
          <div className="col-start-2 col-end-4 mt-2 h-1 overflow-hidden bg-paper sm:mt-3">
            <div
              className="h-full"
              style={{ width: `${(h.points / max) * 100}%`, background: h.color_hex }}
            />
          </div>
          {!compact && (
            <div className="col-start-2 col-end-4 mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                {h.symbol && <span><span className="font-semibold text-ink dark:text-neutral-100">Symbol:</span> {h.symbol}</span>}
              {h.motto && <span className="italic">“{h.motto}”</span>}
                {h.captain && <span><span className="font-semibold text-ink dark:text-neutral-100">Captain:</span> {h.captain}</span>}
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

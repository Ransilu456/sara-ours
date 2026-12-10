import { motion } from 'motion/react'
import { Crown } from 'lucide-react'
import type { House } from '../lib/types'

export default function HouseStandings({ houses, compact = false }: { houses: House[]; compact?: boolean }) {
  const ranked = [...houses].sort((a, b) => b.points - a.points)
  const max = Math.max(1, ...ranked.map((h) => h.points))
  const anyPoints = ranked.some((h) => h.points > 0)

  return (
    <div className="border-t border-line">
      {ranked.map((h, i) => (
        <motion.article
          key={h.id}
          layout
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-line bg-white px-2 py-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-4 sm:py-5"
        >
          <div className="grid h-10 w-10 place-items-center border-l-2 text-sm font-semibold tabular-nums sm:h-12 sm:w-12 sm:text-base" style={{ borderColor: h.color_hex, color: h.color_hex }}>
            {i === 0 && anyPoints ? <Crown className="h-5 w-5" /> : String(i + 1).padStart(2, '0')}
          </div>
          <div className="min-w-0">
            <div>
              <div className="text-[0.62rem] font-bold uppercase tracking-[0.18em] sm:text-[0.68rem]" style={{ color: h.color_hex }}>{h.colour_name}</div>
              <h3 className="mt-0.5 truncate font-sans text-xl font-bold text-navy-900 sm:text-2xl">{h.name}</h3>
              {h.name_si && <div className="truncate font-sinhala text-xs text-muted sm:text-sm">{h.name_si}</div>}
            </div>
          </div>
          <div className="text-right">
            <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted sm:text-[0.65rem]">Points</span>
            <span className="font-sans text-2xl font-bold tabular-nums text-navy-900 sm:text-3xl">{h.points.toLocaleString()}</span>
          </div>
          <div className="col-start-2 col-end-4 mt-2 h-1 overflow-hidden bg-paper sm:mt-3">
            <motion.div
              className="h-full"
              style={{ background: h.color_hex }}
              initial={{ width: 0 }} whileInView={{ width: `${(h.points / max) * 100}%` }} viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          {!compact && (
            <div className="col-start-2 col-end-4 mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted sm:text-sm">
              {h.symbol && <span><span className="font-semibold text-navy-900">Symbol:</span> {h.symbol}</span>}
              {h.motto && <span className="italic">“{h.motto}”</span>}
              {h.captain && <span><span className="font-semibold text-navy-900">Captain:</span> {h.captain}</span>}
            </div>
          )}
        </motion.article>
      ))}
    </div>
  )
}

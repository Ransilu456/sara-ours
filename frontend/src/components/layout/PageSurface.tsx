import type { PropsWithChildren } from 'react'

export default function PageSurface({ children }: PropsWithChildren) {
  return (
    <div
      className="min-h-screen bg-paper font-sans text-ink
        [--color-paper:#f5f5f5] [--color-ink:#171717] [--color-muted:#737373] [--color-line:#e5e5e5]
        [--color-navy-950:#090909] [--color-navy-900:#171717] [--color-navy-800:#262626] [--color-navy-700:#404040] [--color-navy-600:#525252]
        [--color-gold-300:#d4d4d4] [--color-gold-400:#a3a3a3] [--color-gold-500:#737373] [--color-gold-600:#525252] [--color-crimson-600:#525252]
        dark:bg-neutral-950 dark:text-neutral-100
        dark:[--color-paper:#090909] dark:[--color-ink:#f5f5f5] dark:[--color-muted:#a3a3a3] dark:[--color-line:#262626]
        dark:[--color-navy-950:#f5f5f5] dark:[--color-navy-900:#f5f5f5] dark:[--color-navy-800:#e5e5e5] dark:[--color-navy-700:#d4d4d4] dark:[--color-navy-600:#a3a3a3]
        dark:[--color-gold-300:#d4d4d4] dark:[--color-gold-400:#a3a3a3] dark:[--color-gold-500:#737373] dark:[--color-gold-600:#d4d4d4] dark:[--color-crimson-600:#d4d4d4]
        dark:[&_.bg-white]:bg-neutral-950 dark:[&_.card]:bg-neutral-950 dark:[&_.field]:bg-neutral-900
        dark:[&_.skeleton]:bg-none dark:[&_.skeleton]:bg-neutral-900
        dark:[&_.btn-navy]:bg-neutral-800 dark:[&_.btn-navy]:text-neutral-100
        dark:[&_.btn-blue]:from-neutral-700 dark:[&_.btn-blue]:via-neutral-800 dark:[&_.btn-blue]:to-neutral-900
        dark:[&_[class*='bg-navy-950']]:bg-neutral-950 dark:[&_[class*='bg-navy-900']]:bg-neutral-900 dark:[&_[class*='bg-navy-800']]:bg-neutral-800 dark:[&_[class*='bg-navy-700']]:bg-neutral-700 dark:[&_[class*='bg-navy-600']]:bg-neutral-600
        dark:[&_[class*='from-navy-']]:from-neutral-950 dark:[&_[class*='via-navy-']]:via-neutral-900 dark:[&_[class*='to-navy-']]:to-neutral-950"
    >
      {children}
    </div>
  )
}

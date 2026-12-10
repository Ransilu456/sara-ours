import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

let seenInSession = false

interface IntroMottoProps {
  motto: string
  logo: string
  onReveal?: () => void
}

export default function IntroMotto({ motto, logo, onReveal }: IntroMottoProps) {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => !seenInSession)
  const [loadedLogo, setLoadedLogo] = useState<string | null>(null)
  const [visibleWords, setVisibleWords] = useState(0)
  const [phase, setPhase] = useState<'enter' | 'clearing'>('enter')
  const hasPlayedRef = useRef(false)
  const revealedRef = useRef(false)
  const onRevealRef = useRef(onReveal)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  onRevealRef.current = onReveal

  const logoLoaded = loadedLogo === logo
  const words = useMemo(() => motto.trim().split(/\s+/).filter(Boolean), [motto])

  const reveal = useCallback(() => {
    if (revealedRef.current) return
    revealedRef.current = true
    onRevealRef.current?.()
  }, [])

  useEffect(() => {
    setVisibleWords(0)
    setPhase('enter')
  }, [logo, motto])

  useLayoutEffect(() => {
    if (!visible) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [visible])

  useEffect(() => {
    if (!visible) {
      if (!hasPlayedRef.current) reveal()
      return
    }

    hasPlayedRef.current = true
    seenInSession = true

    const finish = () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
      setVisible(false)
    }

    if (logoLoaded) {
      const wordInterval = reduce ? 0 : 420
      words.forEach((_, index) => {
        timersRef.current.push(setTimeout(() => setVisibleWords(index + 1), index * wordInterval))
      })
      const wordsDuration = words.length ? (words.length - 1) * wordInterval + (reduce ? 0 : 350) : 0
      timersRef.current.push(setTimeout(() => setPhase('clearing'), wordsDuration + 1000))
      timersRef.current.push(setTimeout(finish, wordsDuration + 1550))
    }

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [logoLoaded, reduce, reveal, visible, words])

  return (
    <AnimatePresence onExitComplete={reveal}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-200 grid place-items-center overflow-hidden bg-[#f3f4f6] px-5 text-center text-[#111315]"
          initial={false}
          animate={{ y: phase === 'clearing' ? '-100%' : '0%' }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.12 : phase === 'clearing' ? 0.55 : 0.65, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label="College motto"
        >
          <div className="relative flex max-w-2xl flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: logoLoaded ? 1 : 0, scale: logoLoaded ? 1 : 0.94 }}
              transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="grid h-24 w-24 place-items-center sm:h-28 sm:w-28"
            >
              <img
                src={logo}
                alt=""
                loading="eager"
                decoding="async"
                className="max-h-full max-w-full object-contain"
                onLoad={() => setLoadedLogo(logo)}
                onError={() => setLoadedLogo(logo)}
              />
            </motion.div>

            <p aria-label={motto} className="mt-8 max-w-full font-sinhala text-3xl font-semibold leading-[1.7] text-navy-900 sm:mt-10 sm:text-5xl">
              <span className="sr-only">{motto}</span>
              <span aria-hidden="true">
                {words.map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    className={index < words.length - 1 ? 'mr-[0.24em] inline-block' : 'inline-block'}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: visibleWords > index ? 1 : 0, y: visibleWords > index ? 0 : 12 }}
                    transition={{ duration: reduce ? 0.01 : 0.34, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

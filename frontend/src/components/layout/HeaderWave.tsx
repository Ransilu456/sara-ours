export default function HeaderWave({ fill = 'paper' }: { fill?: 'paper' | 'white' }) {
  const color = fill === 'white' ? '#fff' : 'var(--color-paper)'
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-12 w-full sm:h-20"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path
        fill={color}
        d="M0 82c142 28 257 15 390-4 146-21 262-10 390 14 163 31 304 26 660-18v46H0Z"
      />
    </svg>
  )
}

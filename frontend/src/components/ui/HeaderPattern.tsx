type PatternKind =
  | 'arc'
  | 'lattice'
  | 'sunburst'
  | 'dots'
  | 'diagonal'
  | 'wave'
  | 'diamonds'
  | 'columns'
  | 'checks'
  | 'track'
  | 'tiles'
  | 'steps'

export default function HeaderPattern({
  pattern,
  className = '',
}: {
  pattern: PatternKind
  className?: string
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 96" preserveAspectRatio="none" className={className} fill="none">
      {pattern === 'arc' && (
        <g stroke="currentColor">
          <circle cx="160" cy="96" r="24" />
          <circle cx="160" cy="96" r="44" />
          <circle cx="160" cy="96" r="64" />
          <circle cx="160" cy="96" r="84" />
          <circle cx="160" cy="96" r="104" />
        </g>
      )}
      {pattern === 'lattice' && (
        <g stroke="currentColor">
          <path d="M0 0h160M0 24h160M0 48h160M0 72h160M0 96h160" />
          <path d="M0 0v96M32 0v96M64 0v96M96 0v96M128 0v96M160 0v96" />
        </g>
      )}
      {pattern === 'sunburst' && (
        <g stroke="currentColor">
          <path d="M160 96 24 0M160 96 48 0M160 96 72 0M160 96 96 0M160 96 120 0M160 96 144 0" />
          <path d="M160 96 24 96M160 96 48 96M160 96 72 96M160 96 96 96M160 96 120 96M160 96 144 96" />
        </g>
      )}
      {pattern === 'dots' && (
        <g fill="currentColor">
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 7 }, (_, col) => (
              <circle key={`${row}-${col}`} cx={16 + col * 24} cy={12 + row * 20} r="1.7" />
            )),
          )}
        </g>
      )}
      {pattern === 'diagonal' && (
        <g stroke="currentColor">
          <path d="m-24 96 96-96M0 96 96 0M24 96 120 0M48 96 144 0M72 96 168 0" />
          <path d="m-24 72 72-72M0 72 72 0M24 72 96 0M48 72 120 0M72 72 144 0" />
        </g>
      )}
      {pattern === 'wave' && (
        <g stroke="currentColor">
          <path d="M0 16c20 0 20 16 40 16s20-16 40-16 20 16 40 16 20-16 40-16" />
          <path d="M0 40c20 0 20 16 40 16s20-16 40-16 20 16 40 16 20-16 40-16" />
          <path d="M0 64c20 0 20 16 40 16s20-16 40-16 20 16 40 16 20-16 40-16" />
          <path d="M0 88c20 0 20 8 40 8s20-8 40-8 20 8 40 8 20-8 40-8" />
        </g>
      )}
      {pattern === 'diamonds' && (
        <g stroke="currentColor">
          <path d="m16 0 16 16-16 16L0 16 16 0Zm48 0 16 16-16 16-16-16L64 0Zm48 0 16 16-16 16-16-16 16-16Zm48 0 16 16-16 16-16-16 16-16Z" />
          <path d="m16 48 16 16-16 16L0 64l16-16Zm48 0 16 16-16 16-16-16 16-16Zm48 0 16 16-16 16-16-16 16-16Zm48 0 16 16-16 16-16-16 16-16Z" />
        </g>
      )}
      {pattern === 'columns' && (
        <g stroke="currentColor">
          <path d="M12 0v96M36 0v96M60 0v96M84 0v96M108 0v96M132 0v96M156 0v96" />
          <path d="M0 24h160M0 72h160" strokeDasharray="2 7" />
        </g>
      )}
      {pattern === 'checks' && (
        <g stroke="currentColor">
          <path d="m0 0 24 24M24 0 0 24m24 0 24 24m0-24L24 48m24-24 24 24m0-24L48 48m24-24 24 24m0-24L72 48m24-24 24 24m0-24L96 48m24-24 24 24m0-24-24 24m24-24 24 24m0-24-24 24" />
          <path d="m0 48 24 24M24 48 0 72m24 0 24 24m0-24L24 96m24-24 24 24m0-24L48 96m24-24 24 24m0-24L72 96m24-24 24 24m0-24L96 96m24-24 24 24m0-24-24 24m24-24 16 16m0-16-16 16" />
        </g>
      )}
      {pattern === 'track' && (
        <g stroke="currentColor">
          <ellipse cx="160" cy="48" rx="22" ry="12" />
          <ellipse cx="160" cy="48" rx="42" ry="24" />
          <ellipse cx="160" cy="48" rx="62" ry="36" />
          <ellipse cx="160" cy="48" rx="82" ry="48" />
          <path d="M78 48h82M98 48h62M118 48h42" />
        </g>
      )}
      {pattern === 'tiles' && (
        <g stroke="currentColor">
          <path d="M0 0h40v24H0zM40 24h40v24H40zM80 0h40v24H80zM120 24h40v24h-40zM0 48h40v24H0zM40 72h40v24H40zM80 48h40v24H80zM120 72h40v24h-40z" />
          <path d="m0 0 40 24M40 24l40 24M80 0l40 24m0 0 40 24M0 48l40 24m0 0 40 24M80 48l40 24m0 0 40 24" />
        </g>
      )}
      {pattern === 'steps' && (
        <g stroke="currentColor">
          <path d="M0 80h24V64h24V48h24V32h24V16h24V0" />
          <path d="M24 96h24V80h24V64h24V48h24V32h24V16" />
          <path d="M72 96h24V80h24V64h24V48h16" />
        </g>
      )}
    </svg>
  )
}

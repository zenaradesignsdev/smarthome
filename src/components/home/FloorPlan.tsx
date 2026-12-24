export type PlanLayer = 'video' | 'access' | 'locks' | 'alarm' | 'wifi' | 'audio'

const INK = 'hsl(var(--ink))'

/** Each entry is a corner camera: position plus the quarter-circle it watches. */
const cameras = [
  { x: 130, y: 120, d: 'M130 120 L20 120 A110 110 0 0 1 130 10 Z' },
  { x: 510, y: 120, d: 'M510 120 L510 10 A110 110 0 0 1 620 120 Z' },
  { x: 510, y: 400, d: 'M510 400 L620 400 A110 110 0 0 1 510 510 Z' },
  { x: 130, y: 400, d: 'M130 400 L130 510 A110 110 0 0 1 20 400 Z' },
]
/** Exterior door openings, as line segments along the wall. */
const doors = [
  { x1: 290, y1: 400, x2: 340, y2: 400 },
  { x1: 200, y1: 120, x2: 250, y2: 120 },
  { x1: 510, y1: 300, x2: 510, y2: 350 },
]
const windows = [
  'M160 120H185', 'M330 120H450', 'M130 170V230', 'M130 300V360',
  'M170 400H250', 'M400 400H470', 'M510 170V230',
]
const speakers = [[190, 190], [390, 180], [210, 330], [450, 330]] as const

/**
 * House plan that shows what the selected service covers.
 * Decorative: the service list beside it carries the same information as text.
 */
export function FloorPlan({ active }: { active: PlanLayer }) {
  const layer = (name: PlanLayer) => ({ className: 'plan-layer', 'data-on': active === name })

  return (
    <svg viewBox="0 0 640 520" className="h-full w-full" fill="none" aria-hidden="true">
      {/* Lot boundary */}
      <rect x="8" y="4" width="624" height="512" stroke={INK} strokeOpacity="0.35" strokeDasharray="10 7" strokeWidth="1.5" />

      {/* Coverage that sits under the walls */}
      <g {...layer('video')}>
        {cameras.map(({ x, y, d }) => (
          <path key={d} d={d} fill="#fff" className="plan-spread" style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
      </g>
      <g {...layer('alarm')}>
        <rect x="112" y="102" width="416" height="316" fill="#fff" />
      </g>
      <g {...layer('wifi')}>
        {[230, 165, 100].map((r, i) => (
          <circle
            key={r}
            cx="320" cy="260" r={r} fill="#fff"
            fillOpacity={[0.4, 0.55, 1][i]}
            className="plan-spread"
            style={{ transformOrigin: '320px 260px', transitionDelay: `${(2 - i) * 70}ms` }}
          />
        ))}
      </g>
      <g {...layer('audio')}>
        {speakers.map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="56" fill="#fff" className="plan-spread" style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
      </g>
      <g {...layer('access')}>
        <path d="M130 270H300V120H510V400H130Z" fill="#fff" fillOpacity="0.45" />
        <circle cx="315" cy="400" r="62" fill="#fff" className="plan-spread" style={{ transformOrigin: '315px 400px' }} />
      </g>
      <g {...layer('locks')}>
        {doors.map(({ x1, y1, x2, y2 }) => {
          const [cx, cy] = [(x1 + x2) / 2, (y1 + y2) / 2]
          return <circle key={cx} cx={cx} cy={cy} r="46" fill="#fff" className="plan-spread" style={{ transformOrigin: `${cx}px ${cy}px` }} />
        })}
      </g>

      {/* Walls: exterior, then interior partitions */}
      <path
        stroke={INK} strokeWidth="9" strokeLinecap="square"
        d="M200 120H130V400H290 M340 400H510V350 M510 300V120H250"
      />
      <path
        stroke={INK} strokeWidth="5"
        d="M300 120V200 M300 245V270 M130 270H185 M230 270H300 M380 270H510 M380 270V310 M380 355V400"
      />
      {/* Windows */}
      <path stroke="hsl(var(--primary))" strokeWidth="3" d={windows.join(' ')} />
      {/* Door swings and stairs */}
      <path
        stroke={INK} strokeWidth="1.5"
        d="M290 400V350A50 50 0 0 1 340 400 M250 120V170A50 50 0 0 1 200 120 M510 300H460A50 50 0 0 0 510 350 M300 200H255A45 45 0 0 0 300 245"
      />
      <path stroke={INK} strokeWidth="1.5" strokeOpacity="0.6" d="M315 135V175 M327 135V175 M339 135V175 M351 135V175 M363 135V175 M309 135H369V175H309Z" />

      {/* Devices for the active service */}
      <g {...layer('video')}>
        {cameras.map(({ x, y }) => (
          <g key={`${x}${y}`}>
            <circle cx={x} cy={y} r="13" fill={INK} />
            <circle cx={x} cy={y} r="5" fill="#fff" />
          </g>
        ))}
      </g>
      <g {...layer('access')}>
        <rect x="350" y="376" width="22" height="34" rx="4" fill={INK} />
        <path stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 6" d="M357 385V402 M365 385V402" />
        <path stroke={INK} strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" d="M315 500V330" />
      </g>
      <g {...layer('locks')}>
        {doors.map((d) => (
          <g key={`${d.x1}${d.y1}`}>
            <line {...d} stroke={INK} strokeWidth="9" />
            <circle cx={(d.x1 + d.x2) / 2} cy={(d.y1 + d.y2) / 2} r="13" fill={INK} />
            <circle cx={(d.x1 + d.x2) / 2} cy={(d.y1 + d.y2) / 2} r="4.5" fill="#fff" />
          </g>
        ))}
      </g>
      <g {...layer('alarm')}>
        {[[390, 120], [130, 200], [130, 330], [210, 400], [435, 400], [510, 200], [225, 120], [510, 325], [315, 400]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 9} y={y - 9} width="18" height="18" rx="3" fill={INK} stroke="#fff" strokeWidth="3" />
        ))}
      </g>
      <g {...layer('wifi')}>
        {[[320, 260, 13], [190, 190, 8], [450, 340, 8], [450, 180, 8]].map(([x, y, r]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={INK} />
        ))}
        <path stroke={INK} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" d="M320 260L190 190 M320 260L450 340 M320 260L450 180" />
      </g>
      <g {...layer('audio')}>
        {speakers.map(([x, y]) => (
          <g key={`${x}${y}`} stroke={INK}>
            <circle cx={x} cy={y} r="10" fill={INK} />
            <circle cx={x} cy={y} r="22" strokeWidth="2" />
            <circle cx={x} cy={y} r="36" strokeWidth="1.5" strokeOpacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

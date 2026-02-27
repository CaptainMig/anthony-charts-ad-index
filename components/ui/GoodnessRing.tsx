'use client'

interface GoodnessRingProps {
  score: number | null
  size?: number
  strokeWidth?: number
}

export default function GoodnessRing({ score, size = 64, strokeWidth = 4 }: GoodnessRingProps) {
  if (score === null) {
    return (
      <div
        className="score-ring flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={(size - strokeWidth * 2) / 2}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
            strokeDasharray="4 4"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center" style={{ position: 'absolute' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--mist)', fontSize: size * 0.14 }}>
            REVIEW
          </span>
        </div>
      </div>
    )
  }

  const radius = (size - strokeWidth * 2) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (score / 100) * circumference

  // Goodness has a different color grammar: green-focused, not gold
  const color = score >= 80 ? '#4ADE80' : score >= 60 ? '#7EC8A4' : score >= 40 ? '#E8A96A' : '#E87070'

  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease, stroke 0.3s ease' }}
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ position: 'absolute' }}
      >
        <span
          className="font-mono font-bold"
          style={{
            fontSize: size * 0.22,
            color: color,
            lineHeight: 1,
          }}
        >
          {Math.round(score)}
        </span>
      </div>
    </div>
  )
}

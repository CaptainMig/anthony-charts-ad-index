'use client'

import type { Ad } from '@/lib/types'

interface QuadrantMapProps {
  ads: Ad[]
  onSelect: (ad: Ad) => void
}

export default function QuadrantMap({ ads, onSelect }: QuadrantMapProps) {
  const W = 600
  const H = 500
  const PAD = 60

  // Map scores to SVG coordinates
  const toX = (perf: number) => PAD + (perf / 100) * (W - PAD * 2)
  const toY = (good: number) => H - PAD - (good / 100) * (H - PAD * 2)

  return (
    <div>
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        {[
          { q: 'gold-standard', label: 'Gold Standard', color: '#C9A84C' },
          { q: 'hidden-gem', label: 'Hidden Gem', color: '#7EC8A4' },
          { q: 'effective-but', label: 'Effective But…', color: '#E8A96A' },
          { q: 'the-gutter', label: 'The Gutter', color: '#8899AA' },
        ].map(item => (
          <div key={item.q} className="flex items-center gap-2">
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
            <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>{item.label}</span>
          </div>
        ))}
      </div>

      <div
        className="rounded-lg overflow-hidden"
        style={{ background: 'var(--surface-2)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          {/* Background quadrants */}
          <rect x={W / 2} y={PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2}
            fill="rgba(201,168,76,0.04)" />
          <rect x={PAD} y={PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2}
            fill="rgba(74,124,89,0.04)" />
          <rect x={W / 2} y={H / 2} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2}
            fill="rgba(232,169,106,0.04)" />
          <rect x={PAD} y={H / 2} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2}
            fill="rgba(136,153,170,0.02)" />

          {/* Axis lines */}
          <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD}
            stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
          <line x1={PAD} y1={H / 2} x2={W - PAD} y2={H / 2}
            stroke="rgba(255,255,255,0.08)" strokeWidth={1} />

          {/* Axis labels */}
          <text x={PAD + 4} y={H / 2 - 8} fill="rgba(136,153,170,0.6)" fontSize={11} fontFamily="monospace">LOW PERFORMANCE</text>
          <text x={W - PAD - 4} y={H / 2 - 8} fill="rgba(136,153,170,0.6)" fontSize={11} fontFamily="monospace" textAnchor="end">HIGH PERFORMANCE</text>
          <text x={W / 2 + 4} y={PAD + 14} fill="rgba(136,153,170,0.6)" fontSize={11} fontFamily="monospace">HIGH GOODNESS</text>
          <text x={W / 2 + 4} y={H - PAD - 4} fill="rgba(136,153,170,0.6)" fontSize={11} fontFamily="monospace">LOW GOODNESS</text>

          {/* Quadrant labels */}
          <text x={PAD + 8} y={PAD + 22} fill="rgba(126,200,164,0.4)" fontSize={12} fontFamily="serif" fontStyle="italic">Hidden Gem</text>
          <text x={W - PAD - 8} y={PAD + 22} fill="rgba(201,168,76,0.4)" fontSize={12} fontFamily="serif" fontStyle="italic" textAnchor="end">Gold Standard</text>
          <text x={PAD + 8} y={H - PAD - 8} fill="rgba(136,153,170,0.3)" fontSize={12} fontFamily="serif" fontStyle="italic">The Gutter</text>
          <text x={W - PAD - 8} y={H - PAD - 8} fill="rgba(232,169,106,0.4)" fontSize={12} fontFamily="serif" fontStyle="italic" textAnchor="end">Effective But…</text>

          {/* Ad dots */}
          {ads.filter(ad => ad.scores.goodnessScore !== null).map(ad => {
            const x = toX(ad.scores.compositeScore)
            const y = toY(ad.scores.goodnessScore!)
            const color = ad.quadrant === 'gold-standard' ? '#C9A84C'
              : ad.quadrant === 'hidden-gem' ? '#7EC8A4'
              : ad.quadrant === 'effective-but' ? '#E8A96A'
              : '#8899AA'
            const r = ad.rank === 1 ? 10 : ad.rank <= 3 ? 8 : 6

            return (
              <g key={ad.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(ad)}>
                {/* Glow for top 3 */}
                {ad.rank <= 3 && (
                  <circle cx={x} cy={y} r={r + 6} fill={color} opacity={0.12} />
                )}
                <circle
                  cx={x} cy={y} r={r}
                  fill={color}
                  opacity={0.85}
                  style={{ transition: 'r 0.2s ease' }}
                />
                {/* Brand label for top 5 */}
                {ad.rank <= 5 && (
                  <text
                    x={x + r + 4}
                    y={y + 4}
                    fill={color}
                    fontSize={10}
                    fontFamily="monospace"
                    opacity={0.8}
                  >
                    {ad.brand}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <p className="font-mono text-xs mt-4 text-center" style={{ color: 'var(--mist)' }}>
        X axis = Performance Score · Y axis = Goodness Index · Click any dot to view detail
      </p>
    </div>
  )
}

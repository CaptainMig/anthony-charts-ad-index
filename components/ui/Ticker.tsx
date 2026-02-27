'use client'

import type { Ad } from '@/lib/types'

interface TickerProps {
  ads: Ad[]
}

export default function Ticker({ ads }: TickerProps) {
  if (!ads.length) return null

  const items = [...ads, ...ads] // duplicate for seamless loop

  return (
    <div
      className="ticker-wrap py-2"
      style={{
        background: 'rgba(201,168,76,0.05)',
        borderBottom: '1px solid rgba(201,168,76,0.08)',
      }}
    >
      <div className="ticker-inner">
        {items.map((ad, i) => (
          <span key={`${ad.id}-${i}`} className="inline-flex items-center gap-4 mx-8">
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--gold)' }}>
              #{ad.rank}
            </span>
            <span className="font-body text-xs" style={{ color: 'var(--paper)' }}>
              {ad.brand}
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
              {Math.round(ad.scores.compositeScore)} PERF
            </span>
            <span className="font-mono text-xs" style={{ color: '#7EC8A4' }}>
              {ad.scores.goodnessScore !== null ? `${Math.round(ad.scores.goodnessScore)} GOOD` : 'REVIEWING'}
            </span>
            {ad.rankDelta24h > 0 && (
              <span className="font-mono text-xs delta-up">↑{ad.rankDelta24h}</span>
            )}
            {ad.rankDelta24h < 0 && (
              <span className="font-mono text-xs delta-down">↓{Math.abs(ad.rankDelta24h)}</span>
            )}
            <span style={{ color: 'rgba(201,168,76,0.2)' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

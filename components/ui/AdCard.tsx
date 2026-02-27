'use client'

import type { Ad } from '@/lib/types'
import ScoreRing from './ScoreRing'
import GoodnessRing from './GoodnessRing'

interface AdCardProps {
  ad: Ad
  rank: number
  onClick: () => void
}

const CHANNEL_LABELS: Record<string, string> = {
  tv_ctv: 'TV/CTV',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  instagram: 'Instagram',
  meta_fb: 'Meta',
  x_twitter: 'X',
  spotify_audio: 'Spotify',
  podcast: 'Podcast',
  display: 'Display',
  ooh: 'OOH',
  print: 'Print',
  native: 'Native',
  streaming: 'Streaming',
}

const QUADRANT_CONFIG = {
  'gold-standard': { label: 'Gold Standard', color: '#C9A84C' },
  'hidden-gem': { label: 'Hidden Gem', color: '#7EC8A4' },
  'effective-but': { label: 'Effective But…', color: '#E8A96A' },
  'the-gutter': { label: 'The Gutter', color: '#8899AA' },
}

export default function AdCard({ ad, rank, onClick }: AdCardProps) {
  const quadrant = QUADRANT_CONFIG[ad.quadrant]

  return (
    <div
      className="ad-card rounded-lg px-6 py-4"
      style={{
        background: 'var(--surface-2)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        {/* Rank */}
        <div
          className="font-display font-black w-10 text-center shrink-0"
          style={{
            fontSize: rank <= 3 ? '1.5rem' : '1.1rem',
            color: rank === 1 ? 'var(--gold)' : rank <= 3 ? 'var(--gold-light)' : 'var(--mist)',
            opacity: rank > 10 ? 0.6 : 1,
          }}
        >
          {rank}
        </div>

        {/* Score rings */}
        <div className="flex gap-3 shrink-0">
          <div className="flex flex-col items-center gap-1">
            <ScoreRing score={ad.scores.compositeScore} size={52} strokeWidth={3} />
            <span className="font-mono" style={{ fontSize: 9, color: 'var(--mist)' }}>PERF</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <GoodnessRing score={ad.scores.goodnessScore} size={52} strokeWidth={3} />
            <span className="font-mono" style={{ fontSize: 9, color: 'var(--mist)' }}>GOOD</span>
          </div>
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span
              className="font-mono text-xs px-2 py-0.5 rounded uppercase"
              style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--mist)' }}
            >
              {CHANNEL_LABELS[ad.channel] || ad.channel}
            </span>
            <span
              className="font-mono text-xs px-2 py-0.5 rounded uppercase"
              style={{
                background: `${quadrant.color}15`,
                color: quadrant.color,
                border: `1px solid ${quadrant.color}25`,
              }}
            >
              {quadrant.label}
            </span>
            {ad.rankDelta24h > 0 && (
              <span className="font-mono text-xs delta-up">↑{ad.rankDelta24h}</span>
            )}
            {ad.rankDelta24h < 0 && (
              <span className="font-mono text-xs delta-down">↓{Math.abs(ad.rankDelta24h)}</span>
            )}
          </div>

          <div className="flex items-baseline gap-2 truncate">
            <span className="font-body font-semibold truncate" style={{ color: 'var(--paper)' }}>
              {ad.adTitle}
            </span>
            <span className="font-body text-sm shrink-0" style={{ color: 'var(--mist)' }}>
              {ad.brand}
            </span>
          </div>
        </div>

        {/* Mini pillar bars — desktop only */}
        <div className="hidden md:grid grid-cols-4 gap-2 w-40 shrink-0">
          {[
            { v: ad.scores.outcomesScore },
            { v: ad.scores.creativeScore },
            { v: ad.scores.culturalEnergyScore },
            { v: ad.scores.receptionScore },
          ].map((p, i) => (
            <div key={i}>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <div
                  style={{
                    width: `${p.v}%`,
                    height: '100%',
                    borderRadius: 2,
                    background: 'rgba(201,168,76,0.6)',
                  }}
                />
              </div>
            </div>
          ))}
          <div className="col-span-4">
            <p className="font-mono text-right" style={{ fontSize: 9, color: 'var(--mist)' }}>
              O · C · CE · R
            </p>
          </div>
        </div>

        {/* Coverage */}
        <div className="hidden lg:block w-16 shrink-0 text-right">
          <p
            className="font-mono text-xs"
            style={{ color: ad.scores.dataCoverageScore >= 0.8 ? '#4ADE80' : ad.scores.dataCoverageScore >= 0.5 ? 'var(--gold)' : 'var(--mist)' }}
          >
            {Math.round(ad.scores.dataCoverageScore * 100)}%
          </p>
          <p className="font-mono" style={{ fontSize: 9, color: 'var(--mist)' }}>coverage</p>
        </div>

        <span className="font-mono text-sm" style={{ color: 'var(--mist)' }}>→</span>
      </div>
    </div>
  )
}

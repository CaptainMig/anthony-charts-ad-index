'use client'

import { useEffect } from 'react'
import type { Ad } from '@/lib/types'
import ScoreRing from './ScoreRing'
import GoodnessRing from './GoodnessRing'

interface AdDetailPanelProps {
  ad: Ad
  onClose: () => void
}

const PILLAR_DESCRIPTIONS = {
  outcomes: 'Conversions, brand lift, search lift, and attributable actions — spend-normalized.',
  creative: 'Predictive effectiveness score, attention, completion rate, and skip rate.',
  culturalEnergy: 'Mention velocity, earned vs. paid reach ratio, remix counts, and news pickup.',
  reception: 'Net sentiment, emotion quality profile, and brand safety signals.',
}

const GOODNESS_DESCRIPTIONS = {
  truthfulness: 'Are claims verifiable? Any FTC flags or community fact-checks?',
  productImpact: 'Is the underlying product net-positive for people and society?',
  emotionalIntegrity: 'Does the ad use emotion to inform — or to manipulate?',
  brandAccountability: 'ESG signals, labor practices, litigation history, carbon disclosures.',
}

export default function AdDetailPanel({ ad, onClose }: AdDetailPanelProps) {
  // Close on Escape
  useEffect(() => {
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose])

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed right-0 top-0 bottom-0 z-50 overflow-y-auto"
        style={{
          width: 'min(100vw, 560px)',
          background: '#111118',
          borderLeft: '1px solid rgba(201,168,76,0.15)',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Panel header */}
        <div
          className="sticky top-0 flex items-center justify-between px-6 py-4"
          style={{
            background: 'rgba(17,17,24,0.97)',
            backdropFilter: 'blur(8px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            zIndex: 10,
          }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--mist)' }}>
              Ad Detail
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--gold)' }}>
              #{ad.rank}
            </span>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-lg"
            style={{ color: 'var(--mist)', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        <div className="px-6 py-6 space-y-8">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="font-mono text-xs px-2 py-0.5 rounded uppercase"
                style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--mist)' }}
              >
                {ad.channel.replace('_', ' ')}
              </span>
              <span
                className="font-mono text-xs px-2 py-0.5 rounded uppercase"
                style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--mist)' }}
              >
                {ad.category.replace('_', ' ')}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold mb-1" style={{ color: 'var(--paper)' }}>
              {ad.adTitle}
            </h2>
            <p className="font-body" style={{ color: 'var(--mist)' }}>{ad.brand}</p>
          </div>

          {/* Dual score hero */}
          <div
            className="rounded-lg p-6"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <ScoreRing score={ad.scores.compositeScore} size={96} strokeWidth={5} />
                <p className="font-display font-bold mt-3 mb-1" style={{ color: 'var(--paper)' }}>
                  Performance Score
                </p>
                <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                  How well it works
                </p>
              </div>
              <div className="text-center">
                <GoodnessRing score={ad.scores.goodnessScore} size={96} strokeWidth={5} />
                <p className="font-display font-bold mt-3 mb-1" style={{ color: 'var(--paper)' }}>
                  Goodness Index
                </p>
                <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                  Whether it should
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>Quadrant</span>
                <span
                  className="font-mono text-xs font-bold uppercase"
                  style={{
                    color: ad.quadrant === 'gold-standard' ? 'var(--gold)'
                      : ad.quadrant === 'hidden-gem' ? '#7EC8A4'
                      : ad.quadrant === 'effective-but' ? '#E8A96A'
                      : 'var(--mist)',
                  }}
                >
                  {ad.quadrant.replace('-', ' ')}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>Data Coverage</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{
                    color: ad.scores.dataCoverageScore >= 0.8 ? '#4ADE80'
                      : ad.scores.dataCoverageScore >= 0.5 ? 'var(--gold)'
                      : '#E87070',
                  }}
                >
                  {Math.round(ad.scores.dataCoverageScore * 100)}% confidence
                </span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>Data Tier</span>
                <span className="font-mono text-xs" style={{ color: 'var(--paper)' }}>
                  Tier {ad.outcomes.dataTier} — {ad.outcomes.dataTier === 1 ? 'Attributed outcomes' : ad.outcomes.dataTier === 2 ? 'Proxy outcomes' : 'Engagement only'}
                </span>
              </div>
            </div>
          </div>

          {/* Score Drivers */}
          <div>
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--paper)' }}>
              Why this ranking
            </h3>

            {ad.topDrivers.gains.length > 0 && (
              <div className="space-y-2 mb-4">
                <p className="font-mono text-xs uppercase tracking-wider mb-2" style={{ color: '#4ADE80' }}>
                  Top Gains
                </p>
                {ad.topDrivers.gains.map((driver, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-4 py-3 rounded"
                    style={{ background: 'rgba(74,222,128,0.05)', border: '1px solid rgba(74,222,128,0.1)' }}
                  >
                    <span className="font-mono text-sm font-bold" style={{ color: '#4ADE80', minWidth: 32 }}>
                      {Math.round(driver.value)}
                    </span>
                    <div>
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--paper)' }}>
                        {driver.metric}
                      </p>
                      <p className="font-body text-xs mt-0.5" style={{ color: 'var(--mist)' }}>
                        {driver.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {ad.topDrivers.risks.length > 0 && (
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider mb-2" style={{ color: '#E87070' }}>
                  Risk Factors
                </p>
                {ad.topDrivers.risks.map((risk, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-4 py-3 rounded"
                    style={{ background: 'rgba(192,57,43,0.05)', border: '1px solid rgba(192,57,43,0.12)' }}
                  >
                    <span className="font-mono text-sm font-bold" style={{ color: '#E87070', minWidth: 32 }}>
                      {Math.round(risk.value)}
                    </span>
                    <div>
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--paper)' }}>
                        {risk.metric}
                      </p>
                      <p className="font-body text-xs mt-0.5" style={{ color: 'var(--mist)' }}>
                        {risk.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Performance Pillars */}
          <div>
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--paper)' }}>
              Performance Breakdown
            </h3>
            <div className="space-y-4">
              {[
                { key: 'outcomes', label: 'Outcomes', value: ad.scores.outcomesScore, desc: PILLAR_DESCRIPTIONS.outcomes },
                { key: 'creative', label: 'Creative Quality', value: ad.scores.creativeScore, desc: PILLAR_DESCRIPTIONS.creative },
                { key: 'culturalEnergy', label: 'Cultural Energy', value: ad.scores.culturalEnergyScore, desc: PILLAR_DESCRIPTIONS.culturalEnergy },
                { key: 'reception', label: 'Reception', value: ad.scores.receptionScore, desc: PILLAR_DESCRIPTIONS.reception },
              ].map(pillar => (
                <div key={pillar.key}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--paper)' }}>
                        {pillar.label}
                      </p>
                      <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                        {pillar.desc}
                      </p>
                    </div>
                    <span
                      className="font-mono font-bold text-lg ml-4"
                      style={{ color: pillar.value >= 70 ? 'var(--gold)' : pillar.value >= 50 ? 'var(--paper)' : 'var(--mist)' }}
                    >
                      {Math.round(pillar.value)}
                    </span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                    <div
                      style={{
                        width: `${pillar.value}%`,
                        height: '100%',
                        borderRadius: 2,
                        background: `linear-gradient(90deg, var(--gold), var(--gold-light))`,
                        transition: 'width 1s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Goodness Breakdown */}
          {ad.scores.goodnessScore !== null && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="font-display font-bold" style={{ color: 'var(--paper)' }}>
                  Goodness Index
                </h3>
                <span
                  className="font-mono text-xs px-2 py-0.5 rounded"
                  style={{ background: 'rgba(74,222,128,0.08)', color: '#4ADE80', border: '1px solid rgba(74,222,128,0.15)' }}
                >
                  Editorial
                </span>
              </div>

              <div
                className="px-4 py-3 rounded mb-4"
                style={{ background: 'rgba(74,222,128,0.04)', border: '1px solid rgba(74,222,128,0.1)' }}
              >
                <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                  Goodness scores are maintained editorially. Brands cannot pay to improve this score.
                  The criteria are published and versioned in our methodology.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { key: 'truthfulness', label: 'Truthfulness', value: ad.goodness.truthfulnessClaims, desc: GOODNESS_DESCRIPTIONS.truthfulness },
                  { key: 'productImpact', label: 'Product Impact', value: ad.goodness.productImpactScore, desc: GOODNESS_DESCRIPTIONS.productImpact },
                  { key: 'emotionalIntegrity', label: 'Emotional Integrity', value: ad.goodness.emotionalIntegrityScore, desc: GOODNESS_DESCRIPTIONS.emotionalIntegrity },
                  { key: 'brandAccountability', label: 'Brand Accountability', value: ad.goodness.brandAccountabilityScore, desc: GOODNESS_DESCRIPTIONS.brandAccountability },
                ].map(pillar => (
                  <div key={pillar.key}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-body text-sm font-semibold" style={{ color: 'var(--paper)' }}>
                          {pillar.label}
                        </p>
                        <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                          {pillar.desc}
                        </p>
                      </div>
                      <span
                        className="font-mono font-bold text-lg ml-4"
                        style={{
                          color: pillar.value >= 80 ? '#4ADE80' : pillar.value >= 60 ? '#7EC8A4' : pillar.value >= 40 ? '#E8A96A' : '#E87070',
                        }}
                      >
                        {Math.round(pillar.value)}
                      </span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <div
                        style={{
                          width: `${pillar.value}%`,
                          height: '100%',
                          borderRadius: 2,
                          background: pillar.value >= 60 ? 'linear-gradient(90deg, #4ADE80, #7EC8A4)' : 'linear-gradient(90deg, #E87070, #E8A96A)',
                          transition: 'width 1s ease',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Spend info */}
          <div
            className="rounded-lg px-4 py-4"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-xs mb-1" style={{ color: 'var(--mist)' }}>Est. Spend</p>
                <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>
                  ${(ad.spendEstimate / 1000000).toFixed(1)}M
                </p>
                <p className="font-mono" style={{ fontSize: 10, color: 'var(--mist)' }}>
                  {ad.spendConfidence} confidence
                </p>
              </div>
              <div>
                <p className="font-mono text-xs mb-1" style={{ color: 'var(--mist)' }}>Earned / Paid Ratio</p>
                <p className="font-mono text-sm" style={{ color: ad.culturalEnergy.earnedReach > ad.culturalEnergy.paidReachEstimate ? '#4ADE80' : 'var(--paper)' }}>
                  {ad.culturalEnergy.paidReachEstimate > 0
                    ? `${(ad.culturalEnergy.earnedReach / ad.culturalEnergy.paidReachEstimate).toFixed(1)}x`
                    : '—'}
                </p>
                <p className="font-mono" style={{ fontSize: 10, color: 'var(--mist)' }}>earned / paid</p>
              </div>
              <div>
                <p className="font-mono text-xs mb-1" style={{ color: 'var(--mist)' }}>Views</p>
                <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>
                  {(ad.outcomes.viewCount / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="font-mono text-xs mb-1" style={{ color: 'var(--mist)' }}>TikTok Remixes</p>
                <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>
                  {ad.culturalEnergy.remixCount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Launched */}
          <p className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
            Launched {new Date(ad.launchDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            {' · '}
            Updated {new Date(ad.updatedAt).toLocaleTimeString()}
          </p>
        </div>
      </div>
    </>
  )
}

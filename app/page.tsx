'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Ad, Channel, Category } from '@/lib/types'
import ScoreRing from '@/components/ui/ScoreRing'
import GoodnessRing from '@/components/ui/GoodnessRing'
import AdCard from '@/components/ui/AdCard'
import FilterBar from '@/components/ui/FilterBar'
import QuadrantMap from '@/components/charts/QuadrantMap'
import Header from '@/components/ui/Header'
import Ticker from '@/components/ui/Ticker'
import AdDetailPanel from '@/components/ui/AdDetailPanel'

export default function Dashboard() {
  const [ads, setAds] = useState<Ad[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null)
  const [view, setView] = useState<'leaderboard' | 'quadrant'>('leaderboard')
  const [noSpendMode, setNoSpendMode] = useState(false)
  const [minGoodness, setMinGoodness] = useState(0)
  const [selectedChannels, setSelectedChannels] = useState<Channel[]>([])
  const [total, setTotal] = useState(0)
  const [lastUpdated, setLastUpdated] = useState('')

  const fetchAds = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (noSpendMode) params.set('noSpendMode', 'true')
      if (minGoodness > 0) params.set('minGoodness', String(minGoodness))
      if (selectedChannels.length > 0) params.set('channels', selectedChannels.join(','))

      const res = await fetch(`/api/ads?${params}`)
      const data = await res.json()
      setAds(data.ads)
      setTotal(data.total)
      setLastUpdated(new Date(data.metadata.lastUpdated).toLocaleTimeString())
    } catch (err) {
      console.error('Failed to fetch ads', err)
    } finally {
      setLoading(false)
    }
  }, [noSpendMode, minGoodness, selectedChannels])

  useEffect(() => {
    fetchAds()
    const interval = setInterval(fetchAds, 60000) // refresh every 60s
    return () => clearInterval(interval)
  }, [fetchAds])

  const topAd = ads[0]

  return (
    <div className="min-h-screen" style={{ background: 'var(--ink)' }}>
      <Header lastUpdated={lastUpdated} total={total} />
      <Ticker ads={ads} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Hero: #1 Ad */}
        {topAd && !loading && (
          <section className="py-12 animate-in">
            <div className="flex items-start gap-2 mb-6">
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>
                #1 Right Now
              </span>
              <div className="live-dot mt-1.5 ml-1" />
            </div>

            <div
              className="rounded-lg p-8 border cursor-pointer transition-all duration-300 hover:border-yellow-500/40"
              style={{
                background: 'linear-gradient(135deg, #1C1C28 0%, #141420 100%)',
                border: '1px solid rgba(201, 168, 76, 0.2)',
              }}
              onClick={() => setSelectedAd(topAd)}
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Rank + Scores */}
                <div className="flex flex-col items-center gap-4 min-w-[140px]">
                  <div
                    className="font-display font-black leading-none"
                    style={{ fontSize: '5rem', color: 'var(--gold)', opacity: 0.15 }}
                  >
                    1
                  </div>
                  <div className="flex gap-6">
                    <div className="text-center">
                      <ScoreRing score={topAd.scores.compositeScore} size={80} />
                      <p className="font-mono text-xs mt-2" style={{ color: 'var(--mist)' }}>PERFORMANCE</p>
                    </div>
                    <div className="text-center">
                      <GoodnessRing score={topAd.scores.goodnessScore} size={80} />
                      <p className="font-mono text-xs mt-2" style={{ color: 'var(--mist)' }}>GOODNESS</p>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded uppercase tracking-wider"
                      style={{ background: 'rgba(201,168,76,0.1)', color: 'var(--gold)' }}
                    >
                      {topAd.channel.replace('_', ' ')}
                    </span>
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded uppercase tracking-wider"
                      style={{ background: 'rgba(74,124,89,0.15)', color: '#7EC8A4' }}
                    >
                      {topAd.quadrant.replace('-', ' ')}
                    </span>
                    {topAd.rankDelta24h > 0 && (
                      <span className="font-mono text-xs delta-up">↑ {topAd.rankDelta24h} today</span>
                    )}
                  </div>

                  <h2 className="font-display text-3xl font-bold mb-1" style={{ color: 'var(--paper)' }}>
                    {topAd.adTitle}
                  </h2>
                  <p className="font-body text-lg mb-6" style={{ color: 'var(--mist)' }}>
                    {topAd.brand} · {topAd.category.replace('_', ' ')}
                  </p>

                  {/* Pillar scores */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: 'Outcomes', value: topAd.scores.outcomesScore },
                      { label: 'Creative', value: topAd.scores.creativeScore },
                      { label: 'Cultural Energy', value: topAd.scores.culturalEnergyScore },
                      { label: 'Reception', value: topAd.scores.receptionScore },
                    ].map(pillar => (
                      <div key={pillar.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>{pillar.label}</span>
                          <span className="font-mono text-xs font-bold" style={{ color: 'var(--paper)' }}>
                            {Math.round(pillar.value)}
                          </span>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', height: 4, borderRadius: 2 }}>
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

                  {/* Top drivers */}
                  <div className="flex flex-wrap gap-2">
                    {topAd.topDrivers.gains.slice(0, 2).map((driver, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs px-3 py-1 rounded-full"
                        style={{ background: 'rgba(74,222,128,0.08)', color: '#4ADE80', border: '1px solid rgba(74,222,128,0.15)' }}
                      >
                        ↑ {driver.metric}
                      </span>
                    ))}
                    {topAd.topDrivers.risks.slice(0, 1).map((risk, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs px-3 py-1 rounded-full"
                        style={{ background: 'rgba(192,57,43,0.08)', color: '#E87070', border: '1px solid rgba(192,57,43,0.15)' }}
                      >
                        ↓ {risk.metric}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Data coverage */}
                <div className="flex flex-col items-end gap-2 min-w-[120px]">
                  <div className="text-right">
                    <p className="font-mono text-xs mb-1" style={{ color: 'var(--mist)' }}>Data Coverage</p>
                    <p className="font-mono text-lg font-bold" style={{ color: 'var(--paper)' }}>
                      {Math.round(topAd.scores.dataCoverageScore * 100)}%
                    </p>
                  </div>
                  <p className="font-mono text-xs text-right" style={{ color: 'var(--mist)' }}>
                    Data Tier {topAd.outcomes.dataTier}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <hr className="rule-gold my-2" />

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-4">
            {/* View toggle */}
            <div
              className="flex rounded font-mono text-xs overflow-hidden"
              style={{ border: '1px solid rgba(201,168,76,0.2)' }}
            >
              {(['leaderboard', 'quadrant'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="px-4 py-2 uppercase tracking-wider transition-colors"
                  style={{
                    background: view === v ? 'rgba(201,168,76,0.15)' : 'transparent',
                    color: view === v ? 'var(--gold)' : 'var(--mist)',
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* No-spend mode */}
            <button
              onClick={() => setNoSpendMode(!noSpendMode)}
              className="font-mono text-xs px-4 py-2 rounded uppercase tracking-wider transition-all"
              style={{
                border: `1px solid ${noSpendMode ? 'var(--sage)' : 'rgba(255,255,255,0.1)'}`,
                color: noSpendMode ? '#7EC8A4' : 'var(--mist)',
                background: noSpendMode ? 'rgba(74,124,89,0.1)' : 'transparent',
              }}
            >
              {noSpendMode ? '◉' : '○'} No-Spend Mode
            </button>

            {/* Goodness filter */}
            <button
              onClick={() => setMinGoodness(minGoodness > 0 ? 0 : 60)}
              className="font-mono text-xs px-4 py-2 rounded uppercase tracking-wider transition-all"
              style={{
                border: `1px solid ${minGoodness > 0 ? 'var(--gold)' : 'rgba(255,255,255,0.1)'}`,
                color: minGoodness > 0 ? 'var(--gold)' : 'var(--mist)',
                background: minGoodness > 0 ? 'rgba(201,168,76,0.08)' : 'transparent',
              }}
            >
              {minGoodness > 0 ? '◉' : '○'} Good Only
            </button>
          </div>
        </div>

        {/* Main content */}
        {view === 'leaderboard' ? (
          <section>
            <div className="space-y-3">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-lg h-24"
                    style={{
                      background: 'var(--surface-2)',
                      animation: `pulseSoft 1.5s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))
              ) : (
                ads.map((ad, i) => (
                  <div key={ad.id} className={`animate-in stagger-${Math.min(i + 1, 10)}`}>
                    <AdCard
                      ad={ad}
                      rank={i + 1}
                      onClick={() => setSelectedAd(ad)}
                    />
                  </div>
                ))
              )}
            </div>
          </section>
        ) : (
          <section className="animate-in">
            <QuadrantMap ads={ads} onSelect={setSelectedAd} />
          </section>
        )}

        {/* Methodology note */}
        <footer className="mt-16 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div>
              <p className="font-display text-lg font-bold mb-2" style={{ color: 'var(--gold)' }}>
                Anthony Charts Ad Index
              </p>
              <p className="font-body text-sm" style={{ color: 'var(--mist)', maxWidth: 480 }}>
                A composite ranking of U.S. advertising across all channels. Performance Score measures effectiveness.
                Goodness Index measures whether an ad should succeed. Brands cannot pay to improve their Goodness Score.
              </p>
            </div>
            <div className="font-mono text-xs text-right" style={{ color: 'var(--mist)' }}>
              <p>Methodology v1.0.0</p>
              <p className="mt-1">Updated: {lastUpdated || '—'}</p>
              <a
                href="/methodology"
                className="mt-2 block underline"
                style={{ color: 'var(--gold)' }}
              >
                Read the full methodology →
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Detail panel */}
      {selectedAd && (
        <AdDetailPanel ad={selectedAd} onClose={() => setSelectedAd(null)} />
      )}
    </div>
  )
}

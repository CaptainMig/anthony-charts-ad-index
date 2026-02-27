// app/api/ads/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { MOCK_ADS, INDEX_METADATA } from '@/lib/mockData'
import type { FilterState } from '@/lib/types'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Parse filters
  const channels = searchParams.get('channels')?.split(',') || []
  const categories = searchParams.get('categories')?.split(',') || []
  const noSpendMode = searchParams.get('noSpendMode') === 'true'
  const minGoodness = parseFloat(searchParams.get('minGoodness') || '0')
  const minSentiment = parseFloat(searchParams.get('minSentiment') || '0')
  const quadrant = searchParams.get('quadrant') || 'all'
  const limit = parseInt(searchParams.get('limit') || '25')

  let ads = [...MOCK_ADS]

  // Apply filters
  if (channels.length > 0) {
    ads = ads.filter(ad => channels.includes(ad.channel))
  }

  if (categories.length > 0) {
    ads = ads.filter(ad => categories.includes(ad.category))
  }

  if (minGoodness > 0) {
    ads = ads.filter(ad => (ad.scores.goodnessScore ?? 0) >= minGoodness)
  }

  if (minSentiment > 0) {
    ads = ads.filter(ad => ad.reception.sentimentNet >= (minSentiment / 100))
  }

  if (quadrant !== 'all') {
    ads = ads.filter(ad => ad.quadrant === quadrant)
  }

  // Apply time decay to all ads
  ads = ads.map(ad => {
    const now = new Date()
    const launch = new Date(ad.launchDate)
    const daysOld = Math.max(0, (now.getTime() - launch.getTime()) / (1000 * 60 * 60 * 24))

    if (daysOld <= 3) return ad

    // Decay factors: cultural energy fades fastest, creative never decays
    const decayCE = Math.max(0.25, Math.exp((-Math.LN2 / 7) * daysOld))
    const decayRec = Math.max(0.25, Math.exp((-Math.LN2 / 14) * daysOld))
    const decayOut = Math.max(0.25, Math.exp((-Math.LN2 / 30) * daysOld))

    const decayedOutcomes = Math.round(ad.scores.outcomesScore * decayOut)
    const decayedCE = Math.round(ad.scores.culturalEnergyScore * decayCE)
    const decayedRec = Math.round(ad.scores.receptionScore * decayRec)
    const decayedComposite = Math.round(
      decayedOutcomes * 0.30 +
      ad.scores.creativeScore * 0.25 +
      decayedCE * 0.25 +
      decayedRec * 0.20
    )

    return {
      ...ad,
      scores: {
        ...ad.scores,
        outcomesScore: decayedOutcomes,
        culturalEnergyScore: decayedCE,
        receptionScore: decayedRec,
        compositeScore: decayedComposite,
      },
    }
  })

  // No-spend mode: re-sort by cultural energy + reception only
  if (noSpendMode) {
    ads = ads.sort((a, b) => {
      const scoreA = a.scores.culturalEnergyScore * 0.6 + a.scores.receptionScore * 0.4
      const scoreB = b.scores.culturalEnergyScore * 0.6 + b.scores.receptionScore * 0.4
      return scoreB - scoreA
    })
  } else {
    ads = ads.sort((a, b) => b.scores.compositeScore - a.scores.compositeScore)
  }

  // Re-rank after decay + sort
  ads = ads.map((ad, i) => ({ ...ad, rank: i + 1 }))

  return NextResponse.json({
    ads: ads.slice(0, limit),
    total: ads.length,
    metadata: INDEX_METADATA,
    filters: { channels, categories, noSpendMode, minGoodness, quadrant },
  })
}

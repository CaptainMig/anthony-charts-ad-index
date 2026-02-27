// lib/scoring.ts
// Anthony Charts Ad Index — Scoring Engine v1.0
// All weights are adjustable. This is the single source of truth.

export interface OutcomesData {
  attributedConversions: number | null   // Tier 1
  brandLiftPct: number | null            // Tier 1
  searchLiftPct: number | null           // Tier 2
  siteTrafficDelta: number | null        // Tier 2
  completionRate: number                 // Tier 3 (0–1)
  viewCount: number                      // Tier 3
  dataTier: 1 | 2 | 3
}

export interface CreativeData {
  predictiveEffectiveness: number | null // 0–100, from creative testing
  completionRate: number                 // 0–1
  skipRate: number                       // 0–1
  attentionScore: number | null          // 0–100
}

export interface CulturalEnergyData {
  mentionVelocity6h: number
  mentionVelocity24h: number
  mentionVelocity72h: number
  earnedReach: number
  paidReachEstimate: number
  remixCount: number                     // TikTok duets, YouTube reactions
  newsPickupCount: number
  searchVolumeSpike: number              // 0–100, relative to baseline
}

export interface ReceptionData {
  sentimentNet: number                   // -1 to 1
  emotionVector: {
    joy: number
    surprise: number
    anger: number
    disgust: number
    fear: number
    sadness: number
  }
  brandSafetyFlag: boolean
  controversyMultiplier: number          // 0.5–1.0
}

export interface GoodnessData {
  truthfulnessClaims: number             // 0–100: verified claims, FTC flags
  productImpactScore: number             // 0–100: pre-classified by category
  emotionalIntegrityScore: number        // 0–100: absence of manipulation
  brandAccountabilityScore: number       // 0–100: ESG, litigation, labor signals
  humanReviewFlag: boolean               // Flagged for manual review
  humanReviewNotes: string | null
}

export interface AdScoreWeights {
  outcomes: number        // default 0.30
  creative: number        // default 0.25
  culturalEnergy: number  // default 0.25
  reception: number       // default 0.20
}

export interface GoodnessWeights {
  truthfulness: number      // default 0.30
  productImpact: number     // default 0.25
  emotionalIntegrity: number // default 0.25
  brandAccountability: number // default 0.20
}

export const DEFAULT_SCORE_WEIGHTS: AdScoreWeights = {
  outcomes: 0.30,
  creative: 0.25,
  culturalEnergy: 0.25,
  reception: 0.20,
}

export const DEFAULT_GOODNESS_WEIGHTS: GoodnessWeights = {
  truthfulness: 0.30,
  productImpact: 0.25,
  emotionalIntegrity: 0.25,
  brandAccountability: 0.20,
}

// ─── PILLAR SCORERS ──────────────────────────────────────────────────────────

/**
 * Outcomes Score: spend-normalized, tiered by data confidence
 * Log scaling prevents pure budget dominance
 */
export function scoreOutcomes(data: OutcomesData, spendEstimate: number): number {
  let raw = 0

  if (data.dataTier === 1) {
    const convScore = data.attributedConversions
      ? Math.min(100, Math.log10(data.attributedConversions + 1) * 20)
      : 0
    const liftScore = data.brandLiftPct ? Math.min(100, data.brandLiftPct * 5) : 0
    raw = convScore * 0.5 + liftScore * 0.5
  } else if (data.dataTier === 2) {
    const searchScore = data.searchLiftPct ? Math.min(100, data.searchLiftPct * 4) : 0
    const trafficScore = data.siteTrafficDelta ? Math.min(100, data.siteTrafficDelta * 3) : 0
    raw = (searchScore * 0.5 + trafficScore * 0.5) * 0.75 // confidence penalty
  } else {
    raw = Math.min(100, data.completionRate * 80 + Math.log10(data.viewCount + 1) * 5) * 0.5
  }

  // Spend normalization: log scale prevents big budgets dominating
  const spendFactor = spendEstimate > 0
    ? Math.max(0.5, 1 - (Math.log10(spendEstimate) - 4) * 0.08)
    : 1

  return Math.min(100, Math.max(0, raw * spendFactor))
}

/**
 * Creative Score: predictive + observed signals
 */
export function scoreCreative(data: CreativeData): number {
  const predictive = data.predictiveEffectiveness ?? 50
  const attention = data.attentionScore ?? 50
  const completion = data.completionRate * 100
  const skipPenalty = data.skipRate * 30

  return Math.min(100, Math.max(0,
    predictive * 0.45 +
    attention * 0.25 +
    completion * 0.20 -
    skipPenalty * 0.10
  ))
}

/**
 * Cultural Energy Score: velocity, earned amplification, cultural penetration
 */
export function scoreCulturalEnergy(data: CulturalEnergyData): number {
  // Velocity: recent momentum weighted heavier
  const velocityScore = Math.min(100,
    Math.log10(data.mentionVelocity6h + 1) * 15 +
    Math.log10(data.mentionVelocity24h + 1) * 8 +
    Math.log10(data.mentionVelocity72h + 1) * 4
  )

  // Organic dominance bonus: earned > paid is rare and valuable
  const earnedRatio = data.paidReachEstimate > 0
    ? data.earnedReach / data.paidReachEstimate
    : 1
  const organicBonus = earnedRatio > 2 ? 15 : earnedRatio > 1 ? 8 : 0

  // Cultural penetration
  const remixScore = Math.min(20, Math.log10(data.remixCount + 1) * 8)
  const newsScore = Math.min(15, Math.log10(data.newsPickupCount + 1) * 6)
  const searchSpike = data.searchVolumeSpike * 0.15

  return Math.min(100, Math.max(0,
    velocityScore * 0.50 +
    organicBonus +
    remixScore +
    newsScore +
    searchSpike
  ))
}

/**
 * Reception Score: sentiment + emotion quality + safety
 */
export function scoreReception(data: ReceptionData): number {
  // Net sentiment: scale from -1/1 to 0/100
  const sentimentScore = (data.sentimentNet + 1) * 50

  // Emotion quality: positive emotions add, negative subtract
  const emotionScore =
    data.emotionVector.joy * 25 +
    data.emotionVector.surprise * 10 -
    data.emotionVector.anger * 20 -
    data.emotionVector.disgust * 25 -
    data.emotionVector.fear * 10 -
    data.emotionVector.sadness * 5

  const emotionNormalized = Math.min(100, Math.max(0, emotionScore + 50))

  const base = sentimentScore * 0.6 + emotionNormalized * 0.4

  // Controversy multiplier: brand safety issues apply a real penalty
  const withSafety = data.brandSafetyFlag
    ? base * data.controversyMultiplier
    : base

  return Math.min(100, Math.max(0, withSafety))
}

/**
 * Goodness Score: the index no one else has
 * Runs parallel to Performance — never inside it
 * Brands CANNOT pay to improve this score
 */
export function scoreGoodness(
  data: GoodnessData,
  weights: GoodnessWeights = DEFAULT_GOODNESS_WEIGHTS
): number {
  const raw =
    data.truthfulnessClaims * weights.truthfulness +
    data.productImpactScore * weights.productImpact +
    data.emotionalIntegrityScore * weights.emotionalIntegrity +
    data.brandAccountabilityScore * weights.brandAccountability

  // Human review flag: hold score at provisional until reviewed
  if (data.humanReviewFlag) {
    return null as unknown as number // flagged — shown as "Under Review" in UI
  }

  return Math.min(100, Math.max(0, raw))
}

/**
 * Composite Performance Score
 */
export function scoreComposite(
  outcomes: number,
  creative: number,
  culturalEnergy: number,
  reception: number,
  weights: AdScoreWeights = DEFAULT_SCORE_WEIGHTS
): number {
  return Math.min(100, Math.max(0,
    outcomes * weights.outcomes +
    creative * weights.creative +
    culturalEnergy * weights.culturalEnergy +
    reception * weights.reception
  ))
}

/**
 * Data Coverage Score: how confident are we in this ad's ranking?
 * Shown in UI so users know how much to trust the number
 */
export function scoreDataCoverage(
  outcomesData: OutcomesData,
  hasCreativeScore: boolean,
  hasSocialData: boolean,
  hasSentimentData: boolean
): number {
  let coverage = 0
  coverage += outcomesData.dataTier === 1 ? 0.35 : outcomesData.dataTier === 2 ? 0.20 : 0.10
  coverage += hasCreativeScore ? 0.25 : 0.05
  coverage += hasSocialData ? 0.25 : 0.05
  coverage += hasSentimentData ? 0.15 : 0.03
  return Math.min(1, coverage)
}

// ─── TIME DECAY ──────────────────────────────────────────────────────────────

/**
 * Time Decay Multiplier
 * Scores decay naturally after launch — cultural energy fades fastest,
 * outcomes and creative quality decay slowest (they're more durable signals).
 *
 * Half-life model:
 * - Cultural Energy: 7-day half-life (buzz fades fast)
 * - Reception: 14-day half-life (sentiment lingers longer)
 * - Outcomes: 30-day half-life (performance data is durable)
 * - Creative: no decay (quality doesn't change)
 *
 * Overall composite decay is a blended curve.
 */
export function timeDecayMultiplier(launchDate: string): {
  overall: number
  culturalEnergy: number
  reception: number
  outcomes: number
  daysOld: number
} {
  const now = new Date()
  const launch = new Date(launchDate)
  const daysOld = Math.max(0, (now.getTime() - launch.getTime()) / (1000 * 60 * 60 * 24))

  // Exponential decay: score(t) = e^(-λt) where λ = ln(2) / half_life
  const decayCulturalEnergy = Math.exp((-Math.LN2 / 7) * daysOld)
  const decayReception = Math.exp((-Math.LN2 / 14) * daysOld)
  const decayOutcomes = Math.exp((-Math.LN2 / 30) * daysOld)

  // Floor at 0.25 — an ad never fully disappears from the index
  const floor = 0.25
  const clamp = (v: number) => Math.max(floor, Math.min(1, v))

  // Blended overall: weighted average matching pillar weights
  const overall = clamp(
    decayOutcomes * 0.30 +
    1.0 * 0.25 +               // creative doesn't decay
    decayCulturalEnergy * 0.25 +
    decayReception * 0.20
  )

  return {
    overall: clamp(overall),
    culturalEnergy: clamp(decayCulturalEnergy),
    reception: clamp(decayReception),
    outcomes: clamp(decayOutcomes),
    daysOld: Math.round(daysOld),
  }
}

/**
 * Apply time decay to a fully computed score set
 */
export function applyTimeDecay(
  scores: {
    outcomesScore: number
    creativeScore: number
    culturalEnergyScore: number
    receptionScore: number
    compositeScore: number
  },
  launchDate: string
): typeof scores & { daysOld: number; decayApplied: boolean } {
  const decay = timeDecayMultiplier(launchDate)

  // Only apply decay if ad is more than 3 days old
  if (decay.daysOld <= 3) {
    return { ...scores, daysOld: decay.daysOld, decayApplied: false }
  }

  const decayed = {
    outcomesScore: Math.round(scores.outcomesScore * decay.outcomes),
    creativeScore: scores.creativeScore, // no decay
    culturalEnergyScore: Math.round(scores.culturalEnergyScore * decay.culturalEnergy),
    receptionScore: Math.round(scores.receptionScore * decay.reception),
    compositeScore: 0,
    daysOld: decay.daysOld,
    decayApplied: true,
  }

  // Recompute composite from decayed pillars
  decayed.compositeScore = Math.round(
    decayed.outcomesScore * 0.30 +
    decayed.creativeScore * 0.25 +
    decayed.culturalEnergyScore * 0.25 +
    decayed.receptionScore * 0.20
  )

  return decayed
}

// ─── QUADRANT CLASSIFIER ─────────────────────────────────────────────────────

export type AdQuadrant =
  | 'gold-standard'       // High Performance + High Goodness
  | 'hidden-gem'          // Low Performance + High Goodness
  | 'effective-but'       // High Performance + Low Goodness
  | 'the-gutter'          // Low Performance + Low Goodness

export function classifyQuadrant(
  performanceScore: number,
  goodnessScore: number,
  threshold = 50
): AdQuadrant {
  const highPerf = performanceScore >= threshold
  const highGood = goodnessScore >= threshold

  if (highPerf && highGood) return 'gold-standard'
  if (!highPerf && highGood) return 'hidden-gem'
  if (highPerf && !highGood) return 'effective-but'
  return 'the-gutter'
}

// ─── SCORE DRIVERS ───────────────────────────────────────────────────────────

export interface ScoreDriver {
  metric: string
  value: number
  impact: 'positive' | 'negative' | 'neutral'
  description: string
}

export function getTopDrivers(
  outcomes: number,
  creative: number,
  culturalEnergy: number,
  reception: number,
  goodnessScore: number
): { topGains: ScoreDriver[]; topRisks: ScoreDriver[] } {
  const pillars = [
    { metric: 'Outcomes', value: outcomes, description: 'Conversions, lift, attributable actions' },
    { metric: 'Creative Quality', value: creative, description: 'Effectiveness + attention scores' },
    { metric: 'Cultural Energy', value: culturalEnergy, description: 'Social velocity + earned amplification' },
    { metric: 'Reception', value: reception, description: 'Sentiment + emotion quality' },
    { metric: 'Goodness', value: goodnessScore, description: 'Truth, product impact, brand accountability' },
  ]

  const sorted = [...pillars].sort((a, b) => b.value - a.value)

  const topGains = sorted.slice(0, 3).map(p => ({
    ...p,
    impact: 'positive' as const,
  }))

  const topRisks = sorted.slice(-2).filter(p => p.value < 50).map(p => ({
    ...p,
    impact: 'negative' as const,
  }))

  return { topGains, topRisks }
}

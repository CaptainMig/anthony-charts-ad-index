// lib/types.ts
// Anthony Charts Ad Index — Master Data Schema

export type Channel =
  | 'tv_ctv'
  | 'tiktok'
  | 'youtube'
  | 'instagram'
  | 'meta_fb'
  | 'x_twitter'
  | 'spotify_audio'
  | 'podcast'
  | 'display'
  | 'ooh'
  | 'print'
  | 'native'
  | 'streaming'  // Hulu, Peacock, etc.

export type Category =
  | 'auto'
  | 'cpg_food'
  | 'cpg_beverage'
  | 'cpg_household'
  | 'tech_consumer'
  | 'tech_b2b'
  | 'finance'
  | 'insurance'
  | 'pharma_otc'
  | 'pharma_rx'
  | 'retail'
  | 'fashion'
  | 'entertainment'
  | 'qsr_restaurant'
  | 'travel'
  | 'telecom'
  | 'sports'
  | 'nonprofit'
  | 'government_psa'
  | 'other'

export type DataTier = 1 | 2 | 3

export type AdQuadrant =
  | 'gold-standard'
  | 'hidden-gem'
  | 'effective-but'
  | 'the-gutter'

// ─── CORE AD RECORD ──────────────────────────────────────────────────────────

export interface Ad {
  // Identity
  id: string                          // unique ad ID
  creativeId: string                  // unique per creative unit
  campaignId: string
  brand: string
  brandLogoUrl: string | null
  adTitle: string                     // human-readable name
  category: Category
  channel: Channel
  thumbnailUrl: string | null

  // Timing
  launchDate: string                  // ISO8601
  updatedAt: string                   // ISO8601

  // Spend
  spendEstimate: number               // USD
  spendConfidence: 'high' | 'medium' | 'low'
  spendEstimateSource: string | null

  // Raw data buckets
  outcomes: {
    attributedConversions: number | null
    brandLiftPct: number | null
    searchLiftPct: number | null
    siteTrafficDelta: number | null
    completionRate: number
    viewCount: number
    dataTier: DataTier
  }

  creative: {
    predictiveEffectiveness: number | null
    completionRate: number
    skipRate: number
    attentionScore: number | null
  }

  culturalEnergy: {
    mentionVelocity6h: number
    mentionVelocity24h: number
    mentionVelocity72h: number
    earnedReach: number
    paidReachEstimate: number
    remixCount: number
    newsPickupCount: number
    searchVolumeSpike: number
  }

  reception: {
    sentimentNet: number
    emotionVector: {
      joy: number
      surprise: number
      anger: number
      disgust: number
      fear: number
      sadness: number
    }
    brandSafetyFlag: boolean
    controversyMultiplier: number
  }

  goodness: {
    truthfulnessClaims: number
    productImpactScore: number
    emotionalIntegrityScore: number
    brandAccountabilityScore: number
    humanReviewFlag: boolean
    humanReviewNotes: string | null
  }

  // Computed scores
  scores: {
    outcomesScore: number
    creativeScore: number
    culturalEnergyScore: number
    receptionScore: number
    compositeScore: number           // Performance Score
    goodnessScore: number | null     // null = under review
    dataCoverageScore: number        // 0–1, honesty field
  }

  // Rankings
  rank: number
  rankDelta24h: number               // positive = rising, negative = falling
  quadrant: AdQuadrant

  // History (for sparklines)
  scoreHistory: Array<{
    timestamp: string
    compositeScore: number
    goodnessScore: number | null
    rank: number
  }>

  // Explainability
  topDrivers: {
    gains: Array<{ metric: string; description: string; value: number }>
    risks: Array<{ metric: string; description: string; value: number }>
  }
}

// ─── FILTER STATE ────────────────────────────────────────────────────────────

export interface FilterState {
  channels: Channel[]
  categories: Category[]
  noSpendMode: boolean               // rank by earned impact only
  minSentiment: number               // 0–100 positivity threshold
  minGoodness: number                // 0–100 goodness threshold
  minDataCoverage: number            // 0–1
  timeWindow: '6h' | '24h' | '7d' | '30d'
  quadrant: AdQuadrant | 'all'
}

// ─── INDEX METADATA ──────────────────────────────────────────────────────────

export interface IndexMetadata {
  lastUpdated: string
  totalAdsTracked: number
  channelsCovered: Channel[]
  dataPartnersActive: string[]
  methodologyVersion: string
  editorialNote: string | null
}

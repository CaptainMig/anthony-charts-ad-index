# Anthony Charts Ad Index

The only ad index that measures both **Performance** and **Goodness**.  
All media. All brands. All channels.

## What This Is

A composite ranking of U.S. advertising across every channel — TV/CTV, TikTok, YouTube, Instagram, Meta, Spotify, OOH, display, print, native, and streaming. Every ad gets two scores:

- **Performance Score** — How well the ad is working (outcomes + creative + cultural energy + reception)
- **Goodness Index** — Whether the ad *should* work (truthfulness + product impact + emotional integrity + brand accountability)

These scores are independent. That tension is the point.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npx vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments on push.

## Project Structure

```
anthony-charts-ad-index/
├── app/
│   ├── api/
│   │   └── ads/route.ts          # Leaderboard API endpoint
│   ├── methodology/page.tsx      # Published methodology page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main dashboard
├── components/
│   ├── charts/
│   │   └── QuadrantMap.tsx       # Performance vs Goodness quadrant
│   └── ui/
│       ├── AdCard.tsx            # Leaderboard row
│       ├── AdDetailPanel.tsx     # Slide-in detail drawer
│       ├── GoodnessRing.tsx      # Goodness score ring (green)
│       ├── Header.tsx            # Sticky header
│       ├── ScoreRing.tsx         # Performance score ring (gold)
│       └── Ticker.tsx            # Live ticker tape
├── lib/
│   ├── mockData.ts               # Seed data — replace with real pipeline
│   ├── scoring.ts                # Core scoring engine (all math lives here)
│   └── types.ts                  # Master data schema
└── styles/
    └── globals.css               # Design system + animations
```

## The Scoring Engine

All scoring logic lives in `lib/scoring.ts`. This is the single source of truth.

### Performance Score (default weights)
| Pillar | Weight | What it measures |
|--------|--------|-----------------|
| Outcomes | 30% | Conversions, brand lift, search lift — spend-normalized |
| Creative Quality | 25% | Predictive effectiveness + attention + completion |
| Cultural Energy | 25% | Mention velocity + earned/paid ratio + remixes |
| Reception | 20% | Sentiment + emotion profile + brand safety |

### Goodness Index (default weights)
| Pillar | Weight | What it measures |
|--------|--------|-----------------|
| Truthfulness | 30% | Verifiable claims, FTC flags |
| Product Impact | 25% | Net benefit of underlying product |
| Emotional Integrity | 25% | Informs vs. manipulates |
| Brand Accountability | 20% | ESG, labor, litigation signals |

**Brands cannot pay to improve their Goodness Score.** This is stated in the methodology and enforced editorially.

### The Quadrant System
| Quadrant | Performance | Goodness |
|----------|-------------|---------|
| Gold Standard | High | High |
| Hidden Gem | Low | High |
| Effective But… | High | Low |
| The Gutter | Low | Low |

## Phase 1 → Phase 2 → Phase 3

### Phase 1 (Current — Deployed)
- Mock data seeded with realistic sample ads
- Full scoring engine operational
- Leaderboard + quadrant view + detail panel
- Methodology page published
- No-Spend Mode + Goodness filter
- Deployable to Vercel immediately

### Phase 2 — Real Data Connections
Replace `lib/mockData.ts` with real data pipelines:

**Social signals (start here — free/low cost):**
- YouTube Data API v3 (views, completion, engagement)
- TikTok Research API (mentions, duets, remixes)
- Reddit API (brand mention volume + sentiment)
- News API (editorial pickup counts)

**Ad occurrence spine:**
- iSpot.tv API (TV/CTV occurrence + outcomes)
- Meta Ad Library (display + social creative tracking)
- YouTube Ads Transparency Center

**Sentiment + NLP:**
- Connect social listening pipeline → `culturalEnergy` and `reception` fields
- Emotion classification model → `emotionVector`

### Phase 3 — Full Scale
- Nielsen Brand Lift integration → `outcomes.brandLiftPct`
- Kantar LINK / creative effectiveness → `creative.predictiveEffectiveness`
- Cross-media identity resolution
- Multi-partner outcome attribution

## Data Schema

The master schema is in `lib/types.ts`. The `Ad` interface is the core record.
Every field has a defined type and purpose. `dataCoverageScore` is the honesty field — 
it shows users how much to trust the ranking.

## Goodness Index Governance

The Goodness Index is editorially maintained. A few principles:

1. Brands cannot pay to improve their Goodness Score
2. The criteria are published and versioned at `/methodology`
3. `humanReviewFlag: true` holds a score at "Under Review" until manual review
4. Scores are documented with notes (`humanReviewNotes`)
5. Category product impact scores follow a published rubric (to be versioned separately)

## Adjusting Weights

Default weights are in `lib/scoring.ts`:

```typescript
export const DEFAULT_SCORE_WEIGHTS: AdScoreWeights = {
  outcomes: 0.30,
  creative: 0.25,
  culturalEnergy: 0.25,
  reception: 0.20,
}
```

Future: expose weight sliders in the UI for reader customization.

## Built With

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Vercel (deployment)
- No Python required

---

*Anthony Charts Ad Index — Methodology v1.0.0*  
*Goodness scores are editorially maintained. Brands cannot pay to improve their Goodness Score.*
